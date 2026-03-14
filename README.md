# QuickLink | Full-Stack URL Shortener

QuickLink is a high-performance MERN-style application built with **Next.js 14** and **MongoDB Atlas**. It allows users to generate custom short links, track real-time click analytics, and manage their data through a clean, responsive dashboard.

## Features
- **Custom Slugs**: Create personalized, easy-to-remember short links.
- **Dynamic Redirection**: High-speed server-side redirection using Next.js dynamic routes (`[slug]`).
- **Atomic Analytics**: Real-time click tracking using MongoDB's `$inc` operator to prevent data race conditions.
- **Modern UI**: Fully responsive dashboard built with **Tailwind CSS**.
- **Cloud Database**: Global data persistence via MongoDB Atlas integration.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Database**: MongoDB Atlas (NoSQL)
- **Language**: JavaScript (ES6+)
- **Styling**: Tailwind CSS
- **API**: Next.js Route Handlers (RESTful architecture)

## Architecture & Data Flow
The application follows a modular architecture:
1. **Frontend**: React Server Components for SEO and Client Components for interactivity.
2. **Backend**: Serverless API routes handling CRUD operations.
3. **Database**: A singleton connection pattern to MongoDB Atlas ensures efficient connection pooling.

## Quick Start
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env.local` file in the project root with the required environment variables:
   ```bash
   MONGODB_URI=<your-mongodb-atlas-connection-string>
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser.

## Environment Variables
| Variable | Description |
| -------- | ----------- |
| `MONGODB_URI` | MongoDB Atlas connection string (required) |
| `NEXT_PUBLIC_BASE_URL` | Base URL for redirects (optional, defaults to `http://localhost:3000`) |

