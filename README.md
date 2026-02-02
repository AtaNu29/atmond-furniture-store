# atmond.shop | Luxury Modern Furniture

A high-end e-commerce platform built with a "Google Anti-Gravity" aesthetic.

## Tech Stack
- **Frontend:** React + Vite, Tailwind CSS (v4), Framer Motion, Redux Toolkit.
- **Backend:** Node.js, Express, MongoDB, JWT.
- **Styling:** Custom "Gravity-Defying" design system.

## Setup Instructions

### 1. Prerequisites
- Node.js installed.
- MongoDB running locally (default: `mongodb://localhost:27017/atmond`).

### 2. Backend Setup
```bash
cd server
npm install
# Update .env with your credentials
node seed.js  # To populate sample furniture
npm start     # Or use nodemon
```

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```

## Features
- **Floating Furniture Animation:** Custom Framer Motion animations in the hero section.
- **Glassmorphism UI:** Soft, elevated components throughout the app.
- **Product Engine:** real-time filtering and search.
- **Secure Auth:** JWT-based login with cookie storage.
- **Shopping Bag:** Persistent state with Redux.
- **Multi-step Checkout:** Premium glassmorphism flow.
