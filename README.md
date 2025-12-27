# User API

Express.js API service for user authentication, meeting management, and business logic. Uses the shared backend npm package for database models and core functionality.

## Prerequisites

- Node.js (18 or higher)
- npm or yarn
- MongoDB database
- Redis server (for job queues)
- Backend npm package installed

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```bash
# Server Configuration
APP_PORT=3000
NODE_ENV=development

# Database Configuration
APP_MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname

# Authentication
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-refresh-token-secret  # Optional, defaults to JWT_SECRET

# Email Configuration (SMTP)
APP_MAILER_HOST=smtp.gmail.com
APP_MAILER_PORT=587
APP_MAILER_SERVICE=gmail
APP_MAILER_USER=your-email@gmail.com
APP_MAILER_PASS=your-app-specific-password

# Mobile App Configuration
APP_MOBILE_APP_URL=*  # or https://yourapp.com

# Database Seeder Configuration
SEEDER_USER_EMAIL=admin@example.com
SEEDER_USER_PASSWORD=SecurePass123!

# Redis Configuration (for job queues)
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=  # Leave empty if no password
```

### Sample Values

- **MongoDB URI**: `mongodb+srv://user:password@cluster.mongodb.net/meeting-nanaman`
- **JWT Secret**: Generate a secure random string (min 32 chars)
- **Gmail SMTP**: Use App Passwords (https://myaccount.google.com/apppasswords)
- **Redis**: Default local setup works with `localhost:6379`

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install backend package (if not already linked):
```bash
npm install ../backend
```

## Database Setup

The backend package includes database models and seeding. Run seeder to initialize:

```bash
npm run seed  # If seed script is available
```

Or use the truncate script to reset data:
```bash
npm run truncate
```

## Running the Server

### Development
```bash
npm run dev
# or
npm start
```

The server will start on port 3000 (or configured APP_PORT)

### Production
```bash
NODE_ENV=production npm start
```

## API Endpoints

The API provides the following endpoints:

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh-token` - Refresh JWT token
- `POST /api/auth/logout` - User logout
- `POST /api/auth/forgot-password` - Password reset request
- `POST /api/auth/reset-password` - Password reset confirmation

- `GET /api/meetings` - List meetings
- `POST /api/meetings` - Create meeting
- `GET /api/meetings/:id` - Get meeting details
- `PUT /api/meetings/:id` - Update meeting
- `DELETE /api/meetings/:id` - Delete meeting

- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

- `GET /.well-known/apple-app-site-association` - Apple App Site Association for passkeys

## Project Structure

- `src/index.ts` - Main server entry point
- `src/functions/` - Route handlers and controllers
- `src/scripts/` - Utility scripts (truncate, etc.)
- `.env` - Environment variables (not in git)

## Dependencies

Key packages:
- `express` - Web framework
- `cors` - Cross-Origin Resource Sharing
- `dotenv` - Environment variable management
- `@organizasyon/meeting-nanaman-app-backend` - Shared backend package

## Features

- JWT-based authentication
- Passkey/WebAuthn support
- Email notifications (password reset)
- Meeting management
- User profile management
- Role-based access control
- Job queue processing (via Redis)

## Notes

- The user-api service depends on the backend npm package
- Redis is required for email queue and background jobs
- Make sure MongoDB is accessible before starting the server
- CORS is configured to allow Flutter web app on localhost
