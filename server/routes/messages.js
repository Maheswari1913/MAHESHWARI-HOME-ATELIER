const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// @desc    Get all contact messages (Admin only)
// @route   GET /api/messages
// @access  Private/Admin
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const messages = await Message.find({}).sort({ createdAt: -1 });
    res.json({ success: true, data: messages });
  } catch (error) {
    console.error('Fetch messages error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching messages' });
  }
});

// @desc    Submit a contact message
// @route   POST /api/messages
// @access  Public
router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

  try {
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required' });
    }

    const newMessage = new Message({
      name,
      email,
      message
    });

    const savedMessage = await newMessage.save();
    res.status(201).json({ success: true, message: 'Message submitted successfully', data: savedMessage });
  } catch (error) {
    console.error('Submit message error:', error);
    res.status(500).json({ success: false, message: 'Server error submitting message' });
  }
});

module.exports = router;
