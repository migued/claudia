# Setup Guide

This guide will walk you through setting up the ChatGPT Clone application.

## Prerequisites

Make sure you have the following installed:
- Node.js 18 or higher
- PostgreSQL database
- npm or yarn
- Git

## Step 1: Clone and Install

```bash
# Navigate to the project directory
cd claudia

# Install all dependencies
npm install
```

## Step 2: Database Setup

1. **Create PostgreSQL Database:**

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE chatgpt_clone;

# Exit psql
\q
```

2. **Configure Database URL:**

Edit `backend/.env` and update the DATABASE_URL:
```
DATABASE_URL="postgresql://YOUR_USER:YOUR_PASSWORD@localhost:5432/chatgpt_clone?schema=public"
```

3. **Run Prisma Migrations:**

```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
cd ..
```

## Step 3: Configure API Keys

1. **Get OpenAI API Key:**
   - Visit https://platform.openai.com/api-keys
   - Create a new API key
   - Add it to `backend/.env`:
     ```
     OPENAI_API_KEY="your-api-key-here"
     ```

2. **Update JWT Secret (Important!):**
   ```
   JWT_SECRET="your-super-secret-jwt-key-change-this"
   ```

## Step 4: Start the Application

### Option 1: Run Both Services Together

```bash
# From the root directory
npm run dev
```

This will start:
- Backend API on http://localhost:3000
- Frontend on http://localhost:5173

### Option 2: Run Services Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Step 5: Access the Application

1. Open your browser and go to: http://localhost:5173
2. Click "Sign up" to create a new account
3. Login with your credentials
4. Start chatting!

## Troubleshooting

### Database Connection Issues

If you get database connection errors:
1. Make sure PostgreSQL is running: `sudo service postgresql status`
2. Verify your DATABASE_URL in `backend/.env`
3. Try connecting manually: `psql -U YOUR_USER -d chatgpt_clone`

### Port Already in Use

If port 3000 or 5173 is already in use:
1. Change PORT in `backend/.env` for backend
2. Change port in `frontend/vite.config.ts` for frontend

### OpenAI API Errors

If you get OpenAI errors:
1. Verify your API key is correct
2. Check you have credits: https://platform.openai.com/usage
3. Ensure you're not hitting rate limits

### CORS Issues

If you get CORS errors:
1. Make sure FRONTEND_URL in `backend/.env` matches your frontend URL
2. Restart the backend server after changing environment variables

## Development Commands

### Backend
```bash
cd backend

# Development mode with hot reload
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Database commands
npx prisma migrate dev    # Create and apply migration
npx prisma generate       # Generate Prisma Client
npx prisma studio        # Open Prisma Studio (database GUI)
```

### Frontend
```bash
cd frontend

# Development mode
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Production Deployment

### Backend Deployment

1. Set environment variables on your hosting platform
2. Build the application: `npm run build`
3. Run migrations: `npx prisma migrate deploy`
4. Start the server: `npm start`

### Frontend Deployment

1. Update VITE_API_URL in `.env` to your backend URL
2. Build: `npm run build`
3. Deploy the `dist` folder to your hosting platform (Vercel, Netlify, etc.)

## Project Structure

```
claudia/
├── backend/              # Node.js/Express backend
│   ├── prisma/          # Database schema
│   ├── src/
│   │   ├── controllers/ # Request handlers
│   │   ├── services/    # Business logic
│   │   ├── routes/      # API routes
│   │   ├── middleware/  # Express middleware
│   │   └── types/       # TypeScript types
│   └── package.json
├── frontend/            # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   ├── context/     # State management
│   │   └── types/       # TypeScript types
│   └── package.json
└── package.json         # Root workspace config
```

## Features Implemented

- User authentication (JWT-based)
- Real-time chat with streaming responses
- Conversation management (create, delete, rename)
- Message history persistence
- Responsive UI design
- OpenAI GPT integration
- Multiple model support

## Next Steps

Consider adding:
- Password reset functionality
- User profile management
- Message editing/deletion
- Code syntax highlighting
- File attachments
- Export conversations
- Multiple AI providers (Claude, Gemini)
- Voice input/output

## Support

For issues or questions:
- Check the troubleshooting section above
- Review the README.md
- Check application logs in the terminal
