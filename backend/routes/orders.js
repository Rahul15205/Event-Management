const express = require('express');
const { body, validationResult } = require('express-validator');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { authenticateToken, requireOwnershipOrAdmin } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/orders
// @desc    Create new order from cart
// @access  Private
router.post('/', authenticateToken, [
  body('shippingAddress.street').notEmpty().withMessage('Street address is required'),
  body('shippingAddress.city').notEmpty().withMessage('City is required'),
  body('shippingAddress.state').notEmpty().withMessage('State is required'),
  body('shippingAddress.zipCode').notEmpty().withMessage('Zip code is required'),
  body('shippingAddress.country').notEmpty().withMessage('Country is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { shippingAddress } = req.body;

    // Get user's cart
    const cart = await Cart.findOne({ userId: req.user._id })
      .populate('items.productId');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Validate all items are available
    for (const item of cart.items) {
      if (!item.productId) {
        return res.status(400).json({ message: 'Some products are no longer available' });
      }

      if (item.productId.status !== 'available') {
        return res.status(400).json({ 
          message: `Product "${item.productId.name}" is not available` 
        });
      }

      if (item.productId.stock < item.quantity) {
        return res.status(400).json({ 
          message: `Insufficient stock for "${item.productId.name}"` 
        });
      }
    }

    // Create orders for each vendor
    const vendorOrders = new Map();

    for (const item of cart.items) {
      const vendorId = item.productId.vendorId.toString();
      
      if (!vendorOrders.has(vendorId)) {
        vendorOrders.set(vendorId, {
          userId: req.user._id,
          vendorId: vendorId,
          products: [],
          totalAmount: 0,
          shippingAddress
        });
      }

      const order = vendorOrders.get(vendorId);
      order.products.push({
        productId: item.productId._id,
        quantity: item.quantity,
        price: item.productId.price
      });
      order.totalAmount += item.productId.price * item.quantity;
    }

    // Create orders in database
    const createdOrders = [];
    for (const [vendorId, orderData] of vendorOrders) {
      const order = new Order(orderData);
      await order.save();
      await order.populate('products.productId', 'name price image');
      await order.populate('vendorId', 'name email');
      createdOrders.push(order);
    }

    // Update product stock
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(
        item.productId._id,
        { $inc: { stock: -item.quantity } }
      );
    }

    // Clear cart
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    res.status(201).json({
      message: 'Order created successfully',
      orders: createdOrders
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/orders
// @desc    Get user's orders
// @access  Private
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const filter = { userId: req.user._id };
    
    if (status) filter.status = status;

    const orders = await Order.find(filter)
      .populate('products.productId', 'name price image')
      .populate('vendorId', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Order.countDocuments(filter);

    res.json({
      orders,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/orders/:id
// @desc    Get order by ID
// @access  Private
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      userId: req.user._id
    })
      .populate('products.productId', 'name price image')
      .populate('vendorId', 'name email');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status (Admin only)
// @access  Private/Admin
router.put('/:id/status', authenticateToken, requireOwnershipOrAdmin('userId'), [
  body('status').isIn(['pending', 'confirmed', 'shipped', 'delivered']).withMessage('Invalid status')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { status } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = status;
    await order.save();

    await order.populate('products.productId', 'name price image');
    await order.populate('vendorId', 'name email');

    res.json({
      message: 'Order status updated successfully',
      order
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/orders/admin/all
// @desc    Get all orders (Admin only)
// @access  Private/Admin
router.get('/admin/all', authenticateToken, requireOwnershipOrAdmin(), async (req, res) => {
  try {
    const { page = 1, limit = 10, status, vendorId, userId } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (vendorId) filter.vendorId = vendorId;
    if (userId) filter.userId = userId;

    const orders = await Order.find(filter)
      .populate('products.productId', 'name price image')
      .populate('vendorId', 'name email')
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Order.countDocuments(filter);

    res.json({
      orders,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
