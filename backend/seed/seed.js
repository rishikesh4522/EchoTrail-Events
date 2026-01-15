require('dotenv').config();
const mongoose = require('mongoose');
const Event = require('../models/Event');

const events = [
  {
    name: "Coldplay: Music of the Spheres",
    description: "Experience the magic of Coldplay's world tour featuring stunning visuals, pyrotechnics, and their greatest hits. A night of unforgettable music under the stars with the legendary British rock band.",
    type: "concert",
    pricePerTicket: 150,
    totalTickets: 5000,
    ticketsLeft: 3420,
    startDate: new Date("2026-03-15T19:00:00"),
    endDate: new Date("2026-03-15T23:00:00"),
    location: "Mumbai, India",
    venue: "DY Patil Stadium",
    imageUrl: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800",
    featured: true,
    status: "upcoming"
  },
  {
    name: "Tech Summit 2026",
    description: "Join industry leaders and innovators at the largest technology conference in Asia. Featuring keynotes from top CEOs, hands-on workshops, and networking opportunities.",
    type: "conference",
    pricePerTicket: 299,
    totalTickets: 2000,
    ticketsLeft: 856,
    startDate: new Date("2026-02-20T09:00:00"),
    endDate: new Date("2026-02-22T18:00:00"),
    location: "Bangalore, India",
    venue: "Bangalore International Exhibition Centre",
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
    featured: true,
    status: "upcoming"
  },
  {
    name: "Modern Art Exhibition",
    description: "Explore contemporary masterpieces from artists around the world. This curated exhibition features over 200 works including paintings, sculptures, and digital art installations.",
    type: "exhibition",
    pricePerTicket: 25,
    totalTickets: 500,
    ticketsLeft: 234,
    startDate: new Date("2026-01-25T10:00:00"),
    endDate: new Date("2026-02-28T20:00:00"),
    location: "New Delhi, India",
    venue: "National Gallery of Modern Art",
    imageUrl: "https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=800",
    featured: true,
    status: "upcoming"
  },
  {
    name: "Sunburn Festival 2026",
    description: "Asia's biggest electronic dance music festival returns with an incredible lineup of international DJs. Three days of non-stop music, art, and unforgettable experiences.",
    type: "festival",
    pricePerTicket: 4500,
    totalTickets: 20000,
    ticketsLeft: 8500,
    startDate: new Date("2026-12-28T14:00:00"),
    endDate: new Date("2026-12-30T23:59:00"),
    location: "Goa, India",
    venue: "Vagator Beach",
    imageUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800",
    featured: true,
    status: "upcoming"
  },
  {
    name: "IPL 2026 Final",
    description: "Witness cricket history at the Indian Premier League Grand Finale. The culmination of two months of thrilling cricket action with the top two teams battling for glory.",
    type: "sports",
    pricePerTicket: 2500,
    totalTickets: 68000,
    ticketsLeft: 12000,
    startDate: new Date("2026-05-28T19:30:00"),
    location: "Chennai, India",
    venue: "MA Chidambaram Stadium",
    imageUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800",
    featured: true,
    status: "upcoming"
  },
  {
    name: "Hamilton: The Musical",
    description: "The revolutionary Broadway musical that took the world by storm. Experience the story of America's founding father Alexander Hamilton like never before.",
    type: "theater",
    pricePerTicket: 3500,
    totalTickets: 1200,
    ticketsLeft: 180,
    startDate: new Date("2026-04-10T18:30:00"),
    endDate: new Date("2026-04-10T21:30:00"),
    location: "Mumbai, India",
    venue: "Jio World Convention Centre",
    imageUrl: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=800",
    featured: false,
    status: "upcoming"
  },
  {
    name: "React India Conference",
    description: "The premier React.js conference in India. Learn from core team members, explore the latest features, and connect with the React community.",
    type: "conference",
    pricePerTicket: 199,
    totalTickets: 800,
    ticketsLeft: 445,
    startDate: new Date("2026-09-15T09:00:00"),
    endDate: new Date("2026-09-16T18:00:00"),
    location: "Goa, India",
    venue: "Grand Hyatt Goa",
    imageUrl: "https://images.unsplash.com/photo-1591115765373-5207764f72e4?w=800",
    featured: false,
    status: "upcoming"
  },
  {
    name: "Photography Masterclass",
    description: "An intensive workshop covering portrait, landscape, and street photography. Learn from award-winning photographers and take your skills to the next level.",
    type: "workshop",
    pricePerTicket: 75,
    totalTickets: 50,
    ticketsLeft: 12,
    startDate: new Date("2026-02-08T10:00:00"),
    endDate: new Date("2026-02-08T17:00:00"),
    location: "Pune, India",
    venue: "The Photography Academy",
    imageUrl: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=800",
    featured: false,
    status: "upcoming"
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Event.deleteMany({});
    console.log('Cleared existing events');

    await Event.insertMany(events);
    console.log('Seeded', events.length, 'events');

    console.log('Database seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
