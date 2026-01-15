const express = require('express');
const router = express.Router();
const Event = require('../models/Event.js');

router.get('/', async (req, res) => {
  try {
    const { 
      type, 
      search, 
      featured,
      status = 'upcoming',
      page = 1, 
      limit = 12,
      sortBy = 'startDate',
      order = 'asc'
    } = req.query;

    const query = {};
    
    if (type && type !== 'all') {
      query.type = type;
    }
    
    if (status && status !== 'all') {
      query.status = status;
    }
    
    if (featured === 'true') {
      query.featured = true;
    }
    
    if (search) {
      query.$text = { $search: search };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const sortOrder = order === 'desc' ? -1 : 1;
    const sort = { [sortBy]: sortOrder };

    const [events, total] = await Promise.all([
      Event.find(query)
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit)),
      Event.countDocuments(query)
    ]);

    res.json({
      success: true,
      data: {
        events,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching events',
      error: error.message 
    });
  }
});

router.get('/featured', async (req, res) => {
  try {
    const events = await Event.find({ 
      featured: true, 
      status: 'upcoming',
      ticketsLeft: { $gt: 0 }
    })
    .sort({ startDate: 1 })
    .limit(6);

    res.json({
      success: true,
      data: { events }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching featured events' 
    });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizer', 'name email');
    
    if (!event) {
      return res.status(404).json({ 
        success: false, 
        message: 'Event not found' 
      });
    }

    res.json({
      success: true,
      data: { event }
    });
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching event',
      error: error.message 
    });
  }
});

router.get('/types/list', async (req, res) => {
  try {
    const types = ['concert', 'exhibition', 'conference', 'workshop', 'sports', 'theater', 'festival', 'other'];
    res.json({
      success: true,
      data: { types }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching types' });
  }
});

module.exports = router;
