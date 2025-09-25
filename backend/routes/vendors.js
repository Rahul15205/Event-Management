const express = require('express');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { authenticateToken, requireVendor } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/vendors/products
// @desc    Get vendor's products
// @access  Private/Vendor
router.get('/products', authenticateToken, requireVendor, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const filter = { vendorId: req.user._id };
    
    if (status) filter.status = status;

    const products = await Product.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Product.countDocuments(filter);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get vendor products error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/vendors/orders
// @desc    Get orders for vendor's products
// @access  Private/Vendor
router.get('/orders', authenticateToken, requireVendor, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const filter = { vendorId: req.user._id };
    
    if (status) filter.status = status;

    const orders = await Order.find(filter)
      .populate('userId', 'name email')
      .populate('products.productId', 'name price image')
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
    console.error('Get vendor orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/vendors/orders/:id/status
// @desc    Update order status
// @access  Private/Vendor
router.put('/orders/:id/status', authenticateToken, requireVendor, async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['pending', 'confirmed', 'shipped', 'delivered'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const order = await Order.findOne({ 
      _id: req.params.id, 
      vendorId: req.user._id 
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = status;
    await order.save();

    await order.populate('userId', 'name email');
    await order.populate('products.productId', 'name price image');

    res.json({
      message: 'Order status updated successfully',
      order
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/vendors/dashboard
// @desc    Get vendor dashboard stats
// @access  Private/Vendor
router.get('/dashboard', authenticateToken, requireVendor, async (req, res) => {
  try {
    const vendorId = req.user._id;

    // Get product counts
    const totalProducts = await Product.countDocuments({ vendorId });
    const availableProducts = await Product.countDocuments({ vendorId, status: 'available' });
    const outOfStockProducts = await Product.countDocuments({ vendorId, status: 'out of stock' });

    // Get order counts
    const totalOrders = await Order.countDocuments({ vendorId });
    const pendingOrders = await Order.countDocuments({ vendorId, status: 'pending' });
    const confirmedOrders = await Order.countDocuments({ vendorId, status: 'confirmed' });
    const shippedOrders = await Order.countDocuments({ vendorId, status: 'shipped' });
    const deliveredOrders = await Order.countDocuments({ vendorId, status: 'delivered' });

    // Get total revenue
    const revenueResult = await Order.aggregate([
      { $match: { vendorId: req.user._id, status: 'delivered' } },
      { $group: { _id: null, totalRevenue: { $sum: '$totalAmount' } } }
    ]);
    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

    // Get recent orders
    const recentOrders = await Order.find({ vendorId })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      stats: {
        products: {
          total: totalProducts,
          available: availableProducts,
          outOfStock: outOfStockProducts
        },
        orders: {
          total: totalOrders,
          pending: pendingOrders,
          confirmed: confirmedOrders,
          shipped: shippedOrders,
          delivered: deliveredOrders
        },
        revenue: totalRevenue
      },
      recentOrders
    });
  } catch (error) {
    console.error('Get vendor dashboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
