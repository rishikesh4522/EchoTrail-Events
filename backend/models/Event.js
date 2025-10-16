const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  name: String,
  description: String,
  type: String,
  pricePerTicket: Number,
  totalTickets: Number,
  ticketsLeft: Number,
  startDate: Date,
  location: String,
  url: String,
}, { collection: 'Events' });

const Event = mongoose.model('Event', EventSchema);

module.exports = Event;
