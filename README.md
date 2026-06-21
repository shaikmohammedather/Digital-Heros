# 🔗 LinkSnap — MERN URL Shortener

A production-ready URL shortener built with the MERN stack + Vite + Tailwind CSS.

## Tech Stack

| Layer     | Technology                    |
|-----------|-------------------------------|
| Frontend  | React 18 + Vite + Tailwind CSS |
| Backend   | Node.js + Express.js          |
| Database  | MongoDB Atlas + Mongoose      |
| Deploy    | Vercel (client) + Render (server) |

---

## Project Structure

```
url-shortener/
├── client/          # React + Vite + Tailwind frontend
└── server/          # Express + MongoDB backend
```

---

## Getting Started (Local Development)

### 1. Backend

```bash
cd server
npm install

# Copy and fill in your environment variables
cp .env.example .env
# Edit .env: set MONGO_URI, BASE_URL, CLIENT_URL

npm run dev
# Server starts at http://localhost:5000
```

### 2. Frontend

```bash
cd client
npm install

# (Optional) Copy env example — leave VITE_API_URL blank for local dev
cp .env.example .env.local

npm run dev
# App starts at http://localhost:5173
```

The Vite dev server proxies `/api` requests to `http://localhost:5000`.

---

## API Endpoints

| Method | Endpoint              | Description                    |
|--------|-----------------------|--------------------------------|
| POST   | `/api/shorten`        | Shorten a URL                  |
| GET    | `/:shortCode`         | Redirect to original URL       |
| GET    | `/api/stats/:shortCode` | Get stats for a short URL   |

### POST `/api/shorten`

**Request body:**
```json
{ "originalUrl": "https://example.com/very/long/url" }
```

**Response:**
```json
{
  "success": true,
  "data": {
    "originalUrl": "https://example.com/very/long/url",
    "shortCode": "aB3xY9",
    "shortUrl": "https://your-backend.onrender.com/aB3xY9",
    "clicks": 0,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## Deployment

### MongoDB Atlas
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Add a database user and get the connection string
3. Whitelist `0.0.0.0/0` (or specific IPs) in Network Access

### Backend — Render
1. Push `server/` to a GitHub repo
2. Create a new **Web Service** on [render.com](https://render.com)
3. Set environment variables:
   - `MONGO_URI` — your Atlas connection string
   - `BASE_URL` — your Render service URL (e.g. `https://linksnap-api.onrender.com`)
   - `CLIENT_URL` — your Vercel frontend URL
   - `NODE_ENV=production`
4. Build command: `npm install`
5. Start command: `node server.js`

### Frontend — Vercel
1. Push `client/` to a GitHub repo
2. Import on [vercel.com](https://vercel.com)
3. Set environment variable:
   - `VITE_API_URL` — your Render backend URL
4. Deploy!

---

## Features

- ✅ 6-character unique short codes (nanoid)
- ✅ Client & server-side URL validation
- ✅ Click count tracking per redirect
- ✅ Duplicate URL deduplication
- ✅ Glassmorphism dark UI with animated orbs
- ✅ Mobile responsive
- ✅ Copy to clipboard
- ✅ Toast notifications
- ✅ Loading states
- ✅ Error handling

---

## Database Schema

```js
{
  originalUrl: String,   // required
  shortCode:   String,   // required, unique, indexed
  clicks:      Number,   // default: 0
  createdAt:   Date,     // default: Date.now
}
```
