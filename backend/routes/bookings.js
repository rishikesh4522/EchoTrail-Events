const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket.js');
const Event = require('../models/Event.js');
const { auth } = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  try {
    const { eventId, quantity } = req.body;
    const userId = req.user.userId;

    if (!quantity || quantity < 1 || quantity > 10) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be between 1 and 10'
      });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    if (event.ticketsLeft < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${event.ticketsLeft} tickets available`
      });
    }

    const totalPrice = event.pricePerTicket * quantity;

    const ticket = await Ticket.create({
      userId,
      eventId,
      quantity,
      totalPrice
    });

    event.ticketsLeft -= quantity;
    await event.save();

    await ticket.populate('eventId', 'name startDate location imageUrl');

    res.status(201).json({
      success: true,
      message: 'Booking confirmed!',
      data: { ticket }
    });
  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing booking',
      error: error.message
    });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const userId = req.user.userId;

    const tickets = await Ticket.find({ userId })
      .populate('eventId')
      .sort({ bookingDate: -1 });

    res.json({
      success: true,
      data: { 
        tickets,
        count: tickets.length
      }
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching bookings'
    });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate('eventId')
      .populate('userId', 'name email');

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    if (ticket.userId._id.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    res.json({
      success: true,
      data: { ticket }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching booking'
    });
  }
});

router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    if (ticket.userId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    if (ticket.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Booking already cancelled'
      });
    }

    ticket.status = 'cancelled';
    await ticket.save();

    await Event.findByIdAndUpdate(ticket.eventId, {
      $inc: { ticketsLeft: ticket.quantity }
    });

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: { ticket }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error cancelling booking'
    });
  }
});

module.exports = router;
