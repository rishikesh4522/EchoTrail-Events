const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const Ticket = require('./models/Ticket');
const Event = require('./models/Event');
const User = require('./models/User');

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/Project', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Failed to connect to MongoDB:", err));

app.post('/Booking/:userId/:eventId', async (req, res) => {
  const { userId, eventId } = req.params;
  const { ticketQuantity } = req.body;
  
  try {
      const eventObjectId = new mongoose.Types.ObjectId(eventId);
      const event = await Event.findById(eventObjectId);
  
      if (!event)
      {
        return res.status(404).json({ message: 'Event not found' });
      }
  
      if (event.ticketsLeft < ticketQuantity) 
      {
        return res.status(400).json({ message: 'Not enough tickets available' });
      }
  
      const newTicket = new Ticket(
      {
        userId,
        eventId,
        quantity: ticketQuantity,
      });
      await newTicket.save();
  
      event.ticketsLeft -= ticketQuantity;
      await event.save();
  
      res.status(200).json({ message: 'Ticket booked successfully', ticket: newTicket });
    } 
    catch (error) 
    {
      console.error("Error while booking ticket:", error.message);
      res.status(500).json({ message: 'Error booking ticket', error: error.message });
    }
  });

app.get('/Booking/:userId/:eventId', async (req, res) => 
    {
    const { userId, eventId } = req.params;
  
    try 
    {
      const event = await Event.findById(eventId);
      if (!event) 
      {
        return res.status(404).json({ message: "Event not found" });
      }
      res.json({ event, userId });
    } 
    catch (error) 
    {
      console.error("Error retrieving event details:", error.message);
      res.status(500).json({ message: 'Error retrieving event details', error: error.message });
    }
  });

app.get('/dashboard/:userId', async (req, res) => 
  {
    const { userId } = req.params;
  
    try 
    {
      // Find tickets for the specified userId
      const tickets = await Ticket.find({ userId });
  
      // Extract eventIds from tickets
      const eventIds = tickets.map(ticket => ticket.eventId);
  
      // Fetch event details for the booked events
      const bookedEvents = await Event.find({ _id: { $in: eventIds } });
  
      res.json(bookedEvents); // Send event data including pic_url to the frontend
    } 
    catch (error) 
    {
      console.error("Error retrieving booked events:", error.message);
      res.status(500).json({ message: 'Error retrieving booked events', error: error.message });
    }
  });

  app.post("/Login", (req, res) => {
    const { email, password } = req.body;
    console.log(req);
    User.findOne({ email: email })
        .then(user => {
            if (user) {
                if (user.password === password) {
                    res.json("Success");
                } else {
                    res.json("The password is incorrect");
                }
            } else {
                res.json("No record exists");
            }
        })
        .catch(err => res.json(err));
});

app.post("/SignUp", (req, res) => {
    const { email } = req.body;
    User.findOne({ email: email })
        .then(existingUser => {
            if (existingUser) {
                res.json("Email already exists"); // Send "Email already exists" response with 409 status
            } else {
                User.create(req.body)
                    .then(newUser => res.json(newUser))
                    .catch(err => resjson("An error occurred"));
            }
        })
        .catch(err => res.json("An error occurred"));
});

app.get("/profile", (req, res) => {
    const email = req.query.email;
    if (!email) {
        return res.status(400).json({ error: "Email is required" });
    }

    User.findOne({ email })
        .then(user => {
            if (user) {
                res.json(user); // Send user details
            } else {
                res.status(404).json({ error: "User not found" });
            }
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ error: "An error occurred" });
        });
});

app.listen(5000, () => {
  console.log('Server is running on http://localhost:5000');
});
