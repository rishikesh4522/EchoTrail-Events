const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Event name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  type: {
    type: String,
    enum: ['concert', 'exhibition', 'conference', 'workshop', 'sports', 'theater', 'festival', 'other'],
    required: [true, 'Event type is required']
  },
  pricePerTicket: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  totalTickets: {
    type: Number,
    required: [true, 'Total tickets is required'],
    min: [1, 'Must have at least 1 ticket']
  },
  ticketsLeft: {
    type: Number,
    required: true,
    min: [0, 'Tickets left cannot be negative']
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date
  },
  location: {
    type: String,
    required: [true, 'Location is required']
  },
  venue: {
    type: String
  },
  imageUrl: {
    type: String,
    default: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'
  },
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  featured: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['upcoming', 'ongoing', 'completed', 'cancelled'],
    default: 'upcoming'
  }
}, { 
  collection: 'Events',
  timestamps: true 
});

// Virtual for checking if event is sold out
EventSchema.virtual('isSoldOut').get(function() {
  return this.ticketsLeft === 0;
});

// Index for searching
EventSchema.index({ name: 'text', description: 'text', location: 'text' });

const Event = mongoose.model('Event', EventSchema);

module.exports = Event;
