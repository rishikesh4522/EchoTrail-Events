const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  userId: String,
  eventId: String,
  quantity: Number,
}, { collection: 'Tickets' });

const Ticket = mongoose.model('Ticket', ticketSchema);

module.exports = Ticket;
