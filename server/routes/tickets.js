const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// @desc    Get all tickets (Admin only)
// @route   GET /api/tickets
// @access  Private/Admin
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const tickets = await Ticket.find({})
      .populate('user', 'fullName email mobileNumber')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: tickets });
  } catch (error) {
    console.error('Fetch all tickets error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching tickets' });
  }
});

// @desc    Get logged in user tickets
// @route   GET /api/tickets/mytickets
// @access  Private
router.get('/mytickets', protect, async (req, res) => {
  try {
    const tickets = await Ticket.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json({ success: true, data: tickets });
  } catch (error) {
    console.error('Fetch user tickets error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching user tickets' });
  }
});

// @desc    Create a new support ticket
// @route   POST /api/tickets
// @access  Private
router.post('/', protect, async (req, res) => {
  const { subject, message } = req.body;

  try {
    if (!subject || !message) {
      return res.status(400).json({ success: false, message: 'Subject and message are required' });
    }

    const ticket = new Ticket({
      user: req.user._id,
      subject,
      message
    });

    const createdTicket = await ticket.save();
    res.status(201).json({ success: true, message: 'Ticket created successfully', data: createdTicket });
  } catch (error) {
    console.error('Create ticket error:', error);
    res.status(500).json({ success: false, message: 'Server error creating ticket' });
  }
});

// @desc    Resolve support ticket
// @route   PUT /api/tickets/:id/resolve
// @access  Private/Admin
router.put('/:id/resolve', protect, adminOnly, async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket not found' });
    }

    ticket.status = 'Resolved';
    const updatedTicket = await ticket.save();

    res.json({ success: true, message: 'Ticket resolved successfully', data: updatedTicket });
  } catch (error) {
    console.error('Resolve ticket error:', error);
    res.status(500).json({ success: false, message: 'Server error resolving ticket' });
  }
});

module.exports = router;
