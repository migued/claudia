# ChatGPT Clone

A full-stack ChatGPT clone built with React, Node.js, and PostgreSQL.

## Features

- 💬 Real-time chat interface with streaming responses
- 🔐 User authentication and authorization
- 📝 Conversation history and management
- 🤖 Multiple LLM provider support (OpenAI, Anthropic)
- 🎨 Modern, responsive UI
- 💾 Persistent chat storage

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- TailwindCSS
- React Router

### Backend
- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd claudia
```

2. Install dependencies:
```bash
npm run install:all
```

3. Set up environment variables:
```bash
# Backend (.env in backend directory)
cp backend/.env.example backend/.env
# Add your database URL and API keys
```

4. Run database migrations:
```bash
cd backend
npx prisma migrate dev
```

5. Start the development servers:
```bash
npm run dev
```

The frontend will be available at http://localhost:5173
The backend will be available at http://localhost:3000

## Project Structure

```
.
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   └── package.json
├── backend/           # Node.js backend application
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── middleware/
│   │   └── ...
│   └── package.json
└── package.json       # Root package.json for workspace
```

## License

MIT
