# EchoTrail Events

A modern, full-stack MERN (MongoDB, Express, React, Node.js) event management and ticket booking platform.

![EchoTrail Events](https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=400&fit=crop)

## Features

### Event Management
- Browse and search events with advanced filtering
- Filter by event type (concerts, conferences, festivals, etc.)
- Featured events showcase
- Real-time ticket availability

### User Authentication
- Secure JWT-based authentication
- Password hashing with bcrypt
- Protected routes and API endpoints
- User profile management

### Booking System
- Easy ticket booking flow
- Multiple ticket quantity selection
- Booking history and management
- Ticket cancellation support

### Modern UI/UX
- Sleek dark theme with gradient accents
- Fully responsive design
- Smooth animations and transitions
- Intuitive navigation

## Tech Stack

### Frontend
- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **CSS3** - Modern styling with CSS variables

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Helmet** - Security headers
- **express-rate-limit** - Rate limiting

## Project Structure

```
EchoTrail-Events/
├── backend/
│   ├── config/
│   │   └── db.js              # Database connection
│   ├── middleware/
│   │   ├── auth.js            # JWT authentication
│   │   └── validate.js        # Input validation
│   ├── models/
│   │   ├── Event.js           # Event schema
│   │   ├── Ticket.js          # Ticket schema
│   │   └── User.js            # User schema
│   ├── routes/
│   │   ├── auth.js            # Auth endpoints
│   │   ├── bookings.js        # Booking endpoints
│   │   └── events.js          # Event endpoints
│   ├── seed/
│   │   └── seed.js            # Database seeder
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── Server.js              # Express app entry
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   │   ├── Navbar/
│   │   │   ├── Footer/
│   │   │   ├── EventCard/
│   │   │   └── LoadingSpinner/
│   │   ├── context/
│   │   │   └── AuthContext.js # Auth state management
│   │   ├── pages/             # Page components
│   │   │   ├── Home/
│   │   │   ├── Auth/
│   │   │   ├── Events/
│   │   │   ├── EventDetail/
│   │   │   ├── MyBookings/
│   │   │   └── Profile/
│   │   ├── services/
│   │   │   └── api.js         # Axios instance
│   │   ├── config/
│   │   │   └── api.js         # API configuration
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── .env
│   └── package.json
│
└── package.json               # Root package.json
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/EchoTrail-Events.git
   cd EchoTrail-Events
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Configure environment variables**

   Backend (`backend/.env`):
   ```env
   MONGODB_URI=mongodb://localhost:27017/EchoTrail
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   PORT=5000
   NODE_ENV=development
   ```

   Frontend (`frontend/.env`):
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Seed the database** (optional)
   ```bash
   npm run seed
   ```

5. **Start the application**
   ```bash
   npm start
   ```

   This will start both the backend (port 5000) and frontend (port 3000).

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/profile` | Update profile |

### Events
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/events` | Get all events (with filters) |
| GET | `/api/events/featured` | Get featured events |
| GET | `/api/events/:id` | Get event by ID |
| GET | `/api/events/types/list` | Get all event types |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Book tickets |
| GET | `/api/bookings` | Get user's bookings |
| GET | `/api/bookings/:id` | Get booking details |
| PUT | `/api/bookings/:id/cancel` | Cancel booking |

## Security Features

- **Password Hashing**: All passwords are hashed using bcrypt with 12 salt rounds
- **JWT Authentication**: Secure token-based authentication with 7-day expiry
- **Rate Limiting**: API rate limiting (100 requests per 15 minutes)
- **Helmet**: HTTP security headers
- **Input Validation**: Server-side validation for all inputs
- **CORS**: Configured for secure cross-origin requests

## UI Design

The application features a modern dark theme with:
- **Primary Gradient**: `#667eea → #764ba2` (Purple-blue gradient)
- **Background**: `#0a0a0f` (Deep dark)
- **Cards**: Subtle glass-morphism effect
- **Typography**: Inter font family
- **Animations**: Smooth transitions and hover effects

## Responsive Design

- **Desktop**: Full layout with sidebar filters
- **Tablet**: Collapsible navigation
- **Mobile**: Stack layout with hamburger menu

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start both frontend and backend |
| `npm run install:all` | Install all dependencies |
| `npm run seed` | Seed database with sample events |
| `npm run server` | Start backend only |
| `npm run client` | Start frontend only |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Author

**Prajwal** - Full Stack Developer
