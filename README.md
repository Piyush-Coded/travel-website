# Wanderlust - Premium Travel Website

A modern, animated travel website built with Next.js 14, featuring an AI chatbot assistant.

## Features

### Frontend
- **Animated Hero** - Full-screen slideshow with parallax effects and search
- **Premium Cards** - 3D tilt animations, hover effects, and smooth transitions
- **Responsive Design** - Mobile-first approach with beautiful layouts
- **Framer Motion** - Smooth page transitions and scroll animations
- **Dark/Light Theme** - Modern glassmorphism UI elements

### Backend & Database
- **Next.js API Routes** - RESTful API endpoints
- **Prisma ORM** - Type-safe database queries
- **SQLite/PostgreSQL** - Flexible database support
- **NextAuth.js** - Secure authentication (Google, Email/Password)

### Core Pages
- **Home** - Hero, featured destinations, categories, testimonials
- **Destinations** - Browse, search, and filter destinations
- **Destination Detail** - Full details, gallery, booking sidebar
- **Bookings** - View and manage your trips
- **Dashboard** - User profile, stats, activity
- **Wishlist** - Save favorite destinations
- **Auth** - Login and registration pages

### AI Chatbot
- **Intelligent Assistant** - Powered by OpenAI GPT
- **Travel Recommendations** - Get personalized suggestions
- **Natural Conversation** - Ask anything about travel
- **Fallback Responses** - Works without API key

### Payments
- **Stripe Integration** - Secure checkout for bookings
- **Session Management** - Track booking status

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, TypeScript, Tailwind CSS, Framer Motion |
| Backend | Next.js API Routes, Prisma ORM |
| Database | SQLite (development) / PostgreSQL (production) |
| Auth | NextAuth.js |
| Payments | Stripe |
| AI | OpenAI GPT-3.5 |
| Icons | Lucide React |

## Setup Instructions

### 1. Install Dependencies
```bash
cd D:/travel-project
npm install
```

### 2. Set Up Environment
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your API keys:
- `OPENAI_API_KEY` - For AI chatbot (optional, has fallback)
- `STRIPE_SECRET_KEY` - For payments (optional, has mock)
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` - For Google sign-in

### 3. Set Up Database
```bash
npx prisma generate
npx prisma db push
```

### 4. Run Development Server
```bash
npm run dev
```

Visit http://localhost:3000

## Project Structure

```
travel-project/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── (auth)/            # Login, Register pages
│   │   ├── (main)/            # Main app pages
│   │   │   ├── destinations/  # Browse destinations
│   │   │   ├── bookings/      # My bookings
│   │   │   ├── dashboard/     # User dashboard
│   │   │   └── wishlist/      # Saved destinations
│   │   └── api/               # API routes
│   │       ├── auth/          # Authentication
│   │       ├── bookings/      # Booking management
│   │       ├── chat/          # AI Chatbot
│   │       └── destinations/  # Destinations CRUD
│   ├── components/
│   │   ├── ui/                # Reusable UI (Button, Input)
│   │   ├── home/              # Home page components
│   │   ├── destinations/      # Destination components
│   │   ├── layout/            # Navbar, Footer
│   │   └── chatbot/           # AI Chatbot
│   ├── lib/                   # Utilities, auth, prisma
│   ├── styles/                # Animation variants
│   └── types/                 # TypeScript types
└── .env.example               # Environment template
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/[...nextauth]` | Sign in |
| GET | `/api/destinations` | List destinations |
| POST | `/api/destinations` | Create destination |
| GET | `/api/bookings` | User's bookings |
| POST | `/api/bookings` | Create booking |
| PATCH | `/api/bookings` | Update booking |
| POST | `/api/chat` | AI chatbot |
| POST | `/api/stripe` | Checkout session |

## AI Chatbot Features

The chatbot can:
- Recommend destinations based on preferences
- Provide travel tips and advice
- Help plan itineraries
- Answer questions about destinations
- Suggest best times to visit
- Provide budget estimates

### Example Questions
- "What are the best beach destinations?"
- "Plan a romantic getaway to Europe"
- "Budget-friendly trips for families"
- "Best time to visit Japan?"

## Customization

### Adding New Destinations
Add to the database or edit `mockDestinations` in the destinations page.

### Changing Colors
Edit the Tailwind config or component classes to change the amber/orange theme.

### Enabling Features
- Add `OPENAI_API_KEY` to enable full AI chatbot
- Add `STRIPE_SECRET_KEY` to enable real payments
- Add Google OAuth credentials for social login

## Build for Production

```bash
npm run build
npm start
```

---

Built with Next.js 14, Tailwind CSS, Framer Motion, and Prisma
