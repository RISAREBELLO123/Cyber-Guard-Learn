# Cybersecurity Chatbot

An interactive chatbot designed to teach basic cybersecurity concepts in a simple and practical way. 
Built on a modern stack with React, Node.js, and AI power.

## 🚀 Features

- **Interactive Learning**: Chat with an AI assistant to learn about online safety.
- **Key Topics**:
  - Creating strong passwords
  - Identifying phishing emails
  - Safe browsing practices
  - Social engineering attacks
  - Protecting personal data online
- **Real-time Responses**: Powered by OpenAI/OpenRouter (GPT-4o) with streaming support for instant feedback.
- **Interactive Quizzes**: Test your knowledge and track your results.
- **Modern UI**: A clean, trustworthy interface built with React, Tailwind CSS, and Shadcn/UI.

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn/UI
- **Backend**: Node.js, Express
- **Database**: PostgreSQL with Drizzle ORM
- **AI**: OpenAI API (configured for OpenRouter)
- **Routing**: Wouter

## 🏁 Getting Started

### Prerequisites

- Node.js (v20 or higher)
- PostgreSQL database (v16 recommended)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd cybersecurity-chatbot
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up PostgreSQL**:
   - Ensure PostgreSQL is running.
   - Create a database called `cyberguard`.
   - Update your `.env` or set environment variables.

4. **Environment Configuration**:
   Create a `.env` file (or set variables in your terminal) with:
   
   ```bash
   DATABASE_URL="postgresql://user:password@localhost:5432/cyberguard"
   # To use AI Chat, add your OpenAI or OpenRouter key:
   AI_INTEGRATIONS_OPENAI_API_KEY="sk-..."
   # If using OpenRouter, add this too:
   AI_INTEGRATIONS_OPENAI_BASE_URL="https://openrouter.ai/api/v1"
   ```

5. **Push the database schema**:
   ```bash
   npm run db:push
   ```

6. **Start the development server**:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5000` (or `3000` if configured).

## 📂 Project Structure

- `client/`: React frontend application
- `server/`: Express backend and database configuration
  - `replit_integrations/`: AI and chat modules integration
- `shared/`: Shared TypeScript types and Drizzle schema

## 📝 License

This project is open source. Feel free to use and modify it for educational purposes.
