const express = require('express');
const { body, validationResult } = require('express-validator');
const RequestItem = require('../models/RequestItem');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/request
// @desc    Create new item request
// @access  Private
router.post('/', authenticateToken, [
  body('itemName').trim().isLength({ min: 1, max: 100 }).withMessage('Item name is required (max 100 characters)'),
  body('description').trim().isLength({ min: 1, max: 500 }).withMessage('Description is required (max 500 characters)'),
  body('category').optional().trim().isLength({ max: 50 }).withMessage('Category max 50 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { itemName, description, category } = req.body;

    const requestItem = new RequestItem({
      userId: req.user._id,
      itemName,
      description,
      category
    });

    await requestItem.save();

    res.status(201).json({
      message: 'Item request submitted successfully',
      requestItem
    });
  } catch (error) {
    console.error('Create request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/request
// @desc    Get user's item requests
// @access  Private
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const filter = { userId: req.user._id };
    
    if (status) filter.status = status;

    const requests = await RequestItem.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await RequestItem.countDocuments(filter);

    res.json({
      requests,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get requests error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/request/:id
// @desc    Get request by ID
// @access  Private
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const requestItem = await RequestItem.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!requestItem) {
      return res.status(404).json({ message: 'Request not found' });
    }

    res.json(requestItem);
  } catch (error) {
    console.error('Get request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/request/:id
// @desc    Update request (User can only update if status is 'requested')
// @access  Private
router.put('/:id', authenticateToken, [
  body('itemName').optional().trim().isLength({ min: 1, max: 100 }).withMessage('Item name max 100 characters'),
  body('description').optional().trim().isLength({ min: 1, max: 500 }).withMessage('Description max 500 characters'),
  body('category').optional().trim().isLength({ max: 50 }).withMessage('Category max 50 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const requestItem = await RequestItem.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!requestItem) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (requestItem.status !== 'requested') {
      return res.status(400).json({ message: 'Can only update requests with "requested" status' });
    }

    const { itemName, description, category } = req.body;
    const updates = {};

    if (itemName) updates.itemName = itemName;
    if (description) updates.description = description;
    if (category) updates.category = category;

    const updatedRequest = await RequestItem.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    res.json({
      message: 'Request updated successfully',
      requestItem: updatedRequest
    });
  } catch (error) {
    console.error('Update request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/request/:id
// @desc    Delete request (User can only delete if status is 'requested')
// @access  Private
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const requestItem = await RequestItem.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!requestItem) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (requestItem.status !== 'requested') {
      return res.status(400).json({ message: 'Can only delete requests with "requested" status' });
    }

    await RequestItem.findByIdAndDelete(req.params.id);

    res.json({ message: 'Request deleted successfully' });
  } catch (error) {
    console.error('Delete request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin routes for managing requests

// @route   GET /api/request/admin/all
// @desc    Get all requests (Admin only)
// @access  Private/Admin
router.get('/admin/all', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 10, status, userId } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (userId) filter.userId = userId;

    const requests = await RequestItem.find(filter)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await RequestItem.countDocuments(filter);

    res.json({
      requests,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get all requests error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/request/admin/:id/status
// @desc    Update request status (Admin only)
// @access  Private/Admin
router.put('/admin/:id/status', authenticateToken, requireAdmin, [
  body('status').isIn(['requested', 'in-progress', 'fulfilled']).withMessage('Invalid status'),
  body('adminNotes').optional().trim().isLength({ max: 300 }).withMessage('Admin notes max 300 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { status, adminNotes } = req.body;

    const requestItem = await RequestItem.findById(req.params.id);
    if (!requestItem) {
      return res.status(404).json({ message: 'Request not found' });
    }

    requestItem.status = status;
    if (adminNotes) requestItem.adminNotes = adminNotes;

    await requestItem.save();
    await requestItem.populate('userId', 'name email');

    res.json({
      message: 'Request status updated successfully',
      requestItem
    });
  } catch (error) {
    console.error('Update request status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/request/admin/:id
// @desc    Delete request (Admin only)
// @access  Private/Admin
router.delete('/admin/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const requestItem = await RequestItem.findById(req.params.id);
    if (!requestItem) {
      return res.status(404).json({ message: 'Request not found' });
    }

    await RequestItem.findByIdAndDelete(req.params.id);

    res.json({ message: 'Request deleted successfully' });
  } catch (error) {
    console.error('Delete request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
