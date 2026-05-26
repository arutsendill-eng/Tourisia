from flask import Flask, request, jsonify, session
from flask_cors import CORS
from flask_bcrypt import Bcrypt
import mysql.connector
import os
import requests
from datetime import timedelta
from functools import wraps
from waitress import serve
app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "tourisia-secret-2025")
app.permanent_session_lifetime = timedelta(days=7)
CORS(app, supports_credentials=True)
bcrypt = Bcrypt(app)
def get_db():
    return mysql.connector.connect(
        host=os.environ.get("DB_HOST", "localhost"),
        user=os.environ.get("DB_USER", "root"),
        password=os.environ.get("DB_PASSWORD", ""),
        database=os.environ.get("DB_NAME", "tourisia_db")
    )
def login_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if "user_id" not in session:
            return jsonify({"error": "Unauthorized. Please log in."}), 401
        return f(*args, **kwargs)
    return decorated

# ─────────────────────────────────────────────
# 1. USER AUTH — /api/auth
# ─────────────────────────────────────────────
@app.route("/api/auth/register", methods=["POST"])
def register():
    data = request.get_json()
    name     = data.get("name", "").strip()
    email    = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not all([name, email, password]):
        return jsonify({"error": "All fields are required."}), 400
    if len(password) < 6:
        return jsonify({"error": "Password must be at least 6 characters."}), 400

    hashed = bcrypt.generate_password_hash(password).decode("utf-8")
    db = get_db(); cur = db.cursor()
    try:
        cur.execute(
            "INSERT INTO users (name, email, password_hash) VALUES (%s, %s, %s)",
            (name, email, hashed)
        )
        db.commit()
        user_id = cur.lastrowid
        session.permanent = True
        session["user_id"] = user_id
        session["name"]    = name
        return jsonify({"message": "Registered successfully!", "user": {"id": user_id, "name": name, "email": email}}), 201
    except mysql.connector.IntegrityError:
        return jsonify({"error": "Email already registered."}), 409
    finally:
        cur.close(); db.close()


@app.route("/api/auth/login", methods=["POST"])
def login():
    data  = request.get_json()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    db = get_db(); cur = db.cursor(dictionary=True)
    try:
        cur.execute("SELECT * FROM users WHERE email = %s", (email,))
        user = cur.fetchone()
        if not user or not bcrypt.check_password_hash(user["password_hash"], password):
            return jsonify({"error": "Invalid email or password."}), 401
        session.permanent = True
        session["user_id"] = user["id"]
        session["name"]    = user["name"]
        return jsonify({"message": "Logged in!", "user": {"id": user["id"], "name": user["name"], "email": user["email"]}})
    finally:
        cur.close(); db.close()


@app.route("/api/auth/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({"message": "Logged out."})


@app.route("/api/auth/me", methods=["GET"])
@login_required
def me():
    return jsonify({"user_id": session["user_id"], "name": session["name"]})


# ─────────────────────────────────────────────
# 2. DESTINATIONS — /api/destinations
# ─────────────────────────────────────────────
@app.route("/api/destinations", methods=["GET"])
def get_destinations():
    search   = request.args.get("q", "")
    category = request.args.get("category", "")
    db = get_db(); cur = db.cursor(dictionary=True)
    try:
        query  = "SELECT * FROM destinations WHERE 1=1"
        params = []
        if search:
            query += " AND (name LIKE %s OR country LIKE %s OR description LIKE %s)"
            like = f"%{search}%"
            params.extend([like, like, like])
        if category:
            query += " AND category = %s"
            params.append(category)
        query += " ORDER BY rating DESC"
        cur.execute(query, params)
        return jsonify(cur.fetchall())
    finally:
        cur.close(); db.close()


@app.route("/api/destinations/<int:dest_id>", methods=["GET"])
def get_destination(dest_id):
    db = get_db(); cur = db.cursor(dictionary=True)
    try:
        cur.execute("SELECT * FROM destinations WHERE id = %s", (dest_id,))
        dest = cur.fetchone()
        if not dest:
            return jsonify({"error": "Destination not found."}), 404
        return jsonify(dest)
    finally:
        cur.close(); db.close()


# ─────────────────────────────────────────────
# 3. HOTELS — /api/hotels
# ─────────────────────────────────────────────
@app.route("/api/hotels", methods=["GET"])
def get_hotels():
    dest_id  = request.args.get("destination_id")
    min_price = request.args.get("min_price", 0)
    max_price = request.args.get("max_price", 99999)
    db = get_db(); cur = db.cursor(dictionary=True)
    try:
        query  = "SELECT * FROM hotels WHERE price_per_night BETWEEN %s AND %s"
        params = [min_price, max_price]
        if dest_id:
            query += " AND destination_id = %s"
            params.append(dest_id)
        query += " ORDER BY rating DESC"
        cur.execute(query, params)
        return jsonify(cur.fetchall())
    finally:
        cur.close(); db.close()


@app.route("/api/hotels/<int:hotel_id>", methods=["GET"])
def get_hotel(hotel_id):
    db = get_db(); cur = db.cursor(dictionary=True)
    try:
        cur.execute("SELECT * FROM hotels WHERE id = %s", (hotel_id,))
        hotel = cur.fetchone()
        if not hotel:
            return jsonify({"error": "Hotel not found."}), 404
        return jsonify(hotel)
    finally:
        cur.close(); db.close()


# ─────────────────────────────────────────────
# 4. BOOKINGS — /api/bookings
# ─────────────────────────────────────────────
@app.route("/api/bookings", methods=["POST"])
@login_required
def create_booking():
    data       = request.get_json()
    hotel_id   = data.get("hotel_id")
    check_in   = data.get("check_in")
    check_out  = data.get("check_out")
    guests     = data.get("guests", 1)

    if not all([hotel_id, check_in, check_out]):
        return jsonify({"error": "hotel_id, check_in, check_out are required."}), 400

    db = get_db(); cur = db.cursor(dictionary=True)
    try:
        cur.execute("SELECT * FROM hotels WHERE id = %s", (hotel_id,))
        hotel = cur.fetchone()
        if not hotel:
            return jsonify({"error": "Hotel not found."}), 404

        from datetime import datetime
        fmt  = "%Y-%m-%d"
        d1   = datetime.strptime(check_in, fmt)
        d2   = datetime.strptime(check_out, fmt)
        nights = (d2 - d1).days
        if nights <= 0:
            return jsonify({"error": "check_out must be after check_in."}), 400

        total = nights * float(hotel["price_per_night"])
        cur.execute(
            """INSERT INTO bookings (user_id, hotel_id, check_in, check_out, guests, total_price, status)
               VALUES (%s, %s, %s, %s, %s, %s, 'confirmed')""",
            (session["user_id"], hotel_id, check_in, check_out, guests, total)
        )
        db.commit()
        return jsonify({
            "message": "Booking confirmed!",
            "booking_id": cur.lastrowid,
            "hotel": hotel["name"],
            "nights": nights,
            "total_price": total
        }), 201
    finally:
        cur.close(); db.close()


@app.route("/api/bookings", methods=["GET"])
@login_required
def get_my_bookings():
    db = get_db(); cur = db.cursor(dictionary=True)
    try:
        cur.execute(
            """SELECT b.*, h.name AS hotel_name, h.location, h.image_url
               FROM bookings b JOIN hotels h ON b.hotel_id = h.id
               WHERE b.user_id = %s ORDER BY b.created_at DESC""",
            (session["user_id"],)
        )
        return jsonify(cur.fetchall())
    finally:
        cur.close(); db.close()


@app.route("/api/bookings/<int:booking_id>", methods=["DELETE"])
@login_required
def cancel_booking(booking_id):
    db = get_db(); cur = db.cursor(dictionary=True)
    try:
        cur.execute("SELECT * FROM bookings WHERE id = %s AND user_id = %s", (booking_id, session["user_id"]))
        booking = cur.fetchone()
        if not booking:
            return jsonify({"error": "Booking not found."}), 404
        cur.execute("UPDATE bookings SET status = 'cancelled' WHERE id = %s", (booking_id,))
        db.commit()
        return jsonify({"message": "Booking cancelled."})
    finally:
        cur.close(); db.close()


# ─────────────────────────────────────────────
# 5. CONTACT FORM — /api/contact
# ─────────────────────────────────────────────
@app.route("/api/contact", methods=["POST"])
def contact():
    data    = request.get_json()
    name    = data.get("name", "").strip()
    email   = data.get("email", "").strip()
    subject = data.get("subject", "General Inquiry").strip()
    message = data.get("message", "").strip()

    if not all([name, email, message]):
        return jsonify({"error": "Name, email, and message are required."}), 400

    db = get_db(); cur = db.cursor()
    try:
        cur.execute(
            "INSERT INTO contact_messages (name, email, subject, message) VALUES (%s, %s, %s, %s)",
            (name, email, subject, message)
        )
        db.commit()
        return jsonify({"message": "Message sent! We'll get back to you soon."}), 201
    finally:
        cur.close(); db.close()


# ─────────────────────────────────────────────
# 6. WEATHER — /api/weather
# ─────────────────────────────────────────────
WEATHER_API_KEY = os.environ.get("WEATHER_API_KEY", "YOUR_OPENWEATHERMAP_KEY")

@app.route("/api/weather", methods=["GET"])
def weather():
    city = request.args.get("city", "").strip()
    if not city:
        return jsonify({"error": "city parameter is required."}), 400
    try:
        url = (
            f"https://api.openweathermap.org/data/2.5/weather"
            f"?q={city}&appid={WEATHER_API_KEY}&units=metric"
        )
        res = requests.get(url, timeout=5)
        if res.status_code == 404:
            return jsonify({"error": f"City '{city}' not found."}), 404
        res.raise_for_status()
        d = res.json()
        return jsonify({
            "city":        d["name"],
            "country":     d["sys"]["country"],
            "temperature": d["main"]["temp"],
            "feels_like":  d["main"]["feels_like"],
            "humidity":    d["main"]["humidity"],
            "description": d["weather"][0]["description"].title(),
            "icon":        f"https://openweathermap.org/img/wn/{d['weather'][0]['icon']}@2x.png",
            "wind_speed":  d["wind"]["speed"]
        })
    except requests.RequestException as e:
        return jsonify({"error": "Weather service unavailable.", "detail": str(e)}), 503

# ─────────────────────────────────────────────
# 7.EMERGENCY NUMBERS
# ─────────────────────────────────────────────


@app.route("/api/emergency", methods=["GET"])
def emergency():
    country = request.args.get("country", "").strip()
    db = get_db(); cur = db.cursor(dictionary=True)
    try:
        if country:
            cur.execute("SELECT * FROM emergency_contacts WHERE country LIKE %s ORDER BY category", (f"%{country}%",))
        else:
            cur.execute("SELECT * FROM emergency_contacts ORDER BY country, category")
        return jsonify(cur.fetchall())
    finally:
        cur.close(); db.close()


# ─────────────────────────────────────────────
# HEALTH CHECK
# ─────────────────────────────────────────────
@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "app": "Tourisia Backend"})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
    app.server(app,host="localhost",port=5000)
