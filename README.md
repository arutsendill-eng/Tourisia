# Tourisia Backend — Setup Guide

## 📁 Files Overview

| File             | Purpose                                      |
|------------------|----------------------------------------------|
| `app.py`         | Flask backend — all API routes               |
| `schema.sql`     | MySQL database schema + sample data          |
| `requirements.txt` | Python dependencies                        |
| `.env.example`   | Environment variables template               |
| `ch.js`          | Frontend JS — connects your HTML to backend  |
| `sign.html`      | Login / Register page                        |

---

## 🚀 Step-by-Step Setup

### 1. Install Python dependencies
```bash
pip install -r requirements.txt
```

### 2. Set up MySQL database
```bash
mysql -u root -p < schema.sql
```

### 3. Configure environment variables
```bash
cp .env.example .env
# Edit .env and fill in your DB password and API keys
```

### 4. Get a free Weather API key
- Sign up at https://openweathermap.org/api (free tier)
- Copy your API key into `.env` as `WEATHER_API_KEY`

### 5. Run the Flask server
```bash
python app.py
```
Server runs at: **http://localhost:5000**

### 6. Connect your frontend
- Replace `ch.js` in your project with the new `ch.js` from this folder
- Replace `sign.html` with the new one
- Open `index.html` in a browser — the chatbot and login will now work!

---

## 🔌 API Endpoints

| Method | Endpoint                      | Description                  | Auth? |
|--------|-------------------------------|------------------------------|-------|
| POST   | `/api/auth/register`          | Create account               | No    |
| POST   | `/api/auth/login`             | Login                        | No    |
| POST   | `/api/auth/logout`            | Logout                       | No    |
| GET    | `/api/auth/me`                | Get current user             | ✅    |
| GET    | `/api/destinations`           | List/search destinations     | No    |
| GET    | `/api/destinations/<id>`      | Single destination           | No    |
| GET    | `/api/hotels`                 | List hotels (filter by dest) | No    |
| GET    | `/api/hotels/<id>`            | Single hotel                 | No    |
| POST   | `/api/bookings`               | Create booking               | ✅    |
| GET    | `/api/bookings`               | My bookings                  | ✅    |
| DELETE | `/api/bookings/<id>`          | Cancel booking               | ✅    |
| POST   | `/api/contact`                | Submit contact form          | No    |
| GET    | `/api/weather?city=Paris`     | Get weather for a city       | No    |
| GET    | `/api/emergency?country=India`| Emergency contacts           | No    |
| GET    | `/api/health`                 | Server health check          | No    |

---

## 💡 Tips

- The chatbot in `ch.js` supports: weather, hotels, destinations, emergencies, booking help
- All passwords are **bcrypt hashed** — never stored as plain text
- Sessions last **7 days** (configurable in `app.py`)
- CORS is enabled so your HTML files can talk to the Flask server
