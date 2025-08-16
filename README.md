# Flight Dashboard (MERN)

Simple web dashboard to list flights with search & filters. Includes signup/login (JWT).

## Quick Start

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env  # edit if needed
npm run dev           # starts http://localhost:5000
```
Seed sample data:
```bash
npm run seed
```

### 2) Frontend
```bash
cd ../frontend
npm install
cp .env.example .env  # set VITE_API_URL=http://localhost:5000
npm run dev           # Vite dev server (usually http://localhost:5173)
```

Login/Signup, then open Dashboard to view flights. Filters: search by pilot or location; filter by location, date range, and duration.
