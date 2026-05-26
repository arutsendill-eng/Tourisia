-- ═══════════════════════════════════════════════════
--  TOURISIA DATABASE SCHEMA
--  Run this file once to set up your entire database.
--  Usage: mysql -u root -p < schema.sql
-- ═══════════════════════════════════════════════════

CREATE DATABASE IF NOT EXISTS tourisia_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE tourisia_db;

-- ─────────────────────────────────────────────
-- 1. USERS
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    name          VARCHAR(100)        NOT NULL,
    email         VARCHAR(150)        NOT NULL UNIQUE,
    password_hash VARCHAR(255)        NOT NULL,
    created_at    TIMESTAMP           DEFAULT CURRENT_TIMESTAMP
);

-- ─────────────────────────────────────────────
-- 2. DESTINATIONS
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS destinations (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(150)  NOT NULL,
    country     VARCHAR(100)  NOT NULL,
    category    ENUM('beach','mountain','city','heritage','adventure','wildlife') DEFAULT 'city',
    description TEXT,
    image_url   VARCHAR(500),
    rating      DECIMAL(2,1)  DEFAULT 4.0,
    created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- ─────────────────────────────────────────────
-- 3. HOTELS
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS hotels (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    destination_id   INT           NOT NULL,
    name             VARCHAR(150)  NOT NULL,
    location         VARCHAR(200),
    description      TEXT,
    price_per_night  DECIMAL(10,2) NOT NULL,
    rating           DECIMAL(2,1)  DEFAULT 4.0,
    amenities        TEXT,           -- comma-separated list  e.g. "WiFi,Pool,Gym"
    image_url        VARCHAR(500),
    total_rooms      INT           DEFAULT 50,
    created_at       TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (destination_id) REFERENCES destinations(id) ON DELETE CASCADE
);

-- ─────────────────────────────────────────────
-- 4. BOOKINGS
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bookings (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    user_id     INT           NOT NULL,
    hotel_id    INT           NOT NULL,
    check_in    DATE          NOT NULL,
    check_out   DATE          NOT NULL,
    guests      TINYINT       DEFAULT 1,
    total_price DECIMAL(10,2) NOT NULL,
    status      ENUM('confirmed','cancelled','completed') DEFAULT 'confirmed',
    created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id)  REFERENCES users(id)  ON DELETE CASCADE,
    FOREIGN KEY (hotel_id) REFERENCES hotels(id) ON DELETE CASCADE
);

-- ─────────────────────────────────────────────
-- 5. CONTACT MESSAGES
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contact_messages (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100)  NOT NULL,
    email      VARCHAR(150)  NOT NULL,
    subject    VARCHAR(200)  DEFAULT 'General Inquiry',
    message    TEXT          NOT NULL,
    is_read    BOOLEAN       DEFAULT FALSE,
    created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- ─────────────────────────────────────────────
-- 6. EMERGENCY CONTACTS
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS emergency_contacts (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    country     VARCHAR(100)  NOT NULL,
    category    VARCHAR(80)   NOT NULL,   -- e.g. Police, Ambulance, Fire, Tourist Helpline
    number      VARCHAR(30)   NOT NULL,
    description VARCHAR(200)
);

-- ═══════════════════════════════════════════════════
-- SAMPLE DATA
-- ═══════════════════════════════════════════════════

-- Destinations
INSERT INTO destinations (name, country, category, description, image_url, rating) VALUES
('Paris',        'France',      'city',      'The city of lights, romance, and timeless charm.',              'parise.jpeg',  4.9),
('Swiss Alps',   'Switzerland', 'mountain',  'Snowy peaks, scenic trains, and alpine adventures.',            'alphes.jpeg',  4.8),
('Maldives',     'Maldives',    'beach',     'Turquoise waters and overwater bungalows await.',               'pexels-asad-photo-maldives-1483053-1200x725.jpg', 4.9),
('Taj Mahal',    'India',       'heritage',  'An eternal symbol of love — a UNESCO World Heritage Site.',     '',             4.7),
('Bali',         'Indonesia',   'beach',     'Spiritual temples, lush rice terraces, and surf beaches.',      '',             4.8),
('Machu Picchu', 'Peru',        'heritage',  'Ancient Incan citadel set high in the Andes Mountains.',        '',             4.9);

-- Hotels
INSERT INTO hotels (destination_id, name, location, description, price_per_night, rating, amenities, image_url) VALUES
(1, 'Le Grand Paris',      'Champs-Élysées, Paris',    'Luxury 5-star hotel steps from the Eiffel Tower.',          350.00, 4.9, 'WiFi,Pool,Spa,Restaurant,Gym',  ''),
(1, 'Hôtel Montmartre',   'Montmartre, Paris',        'Charming boutique hotel in the artsy Montmartre district.',  120.00, 4.5, 'WiFi,Breakfast',                ''),
(2, 'Alpine Grand Resort', 'Zermatt, Switzerland',     'Ski-in ski-out luxury resort with Matterhorn views.',        480.00, 4.8, 'WiFi,Pool,Spa,Ski-Storage,Bar',''),
(2, 'Chalet Alpenrose',    'Grindelwald, Switzerland', 'Cozy chalet with stunning valley views.',                   200.00, 4.6, 'WiFi,Fireplace,Breakfast',      ''),
(3, 'Maldives Water Villas','North Malé Atoll',        'Private overwater bungalows with glass floors.',             900.00, 5.0, 'WiFi,Pool,Diving,Snorkeling',   ''),
(5, 'Bali Ubud Retreat',   'Ubud, Bali',              'Jungle eco-resort with yoga classes and rice paddy views.',  150.00, 4.7, 'WiFi,Pool,Yoga,Spa',            '');

-- Emergency Contacts
INSERT INTO emergency_contacts (country, category, number, description) VALUES
('India',         'Police',           '100',  'National Police Emergency'),
('India',         'Ambulance',        '108',  'National Ambulance Service'),
('India',         'Fire',             '101',  'Fire & Rescue'),
('India',         'Tourist Helpline', '1800111363', 'India Tourism 24x7 Helpline'),
('France',        'Police',           '17',   'Police Nationale'),
('France',        'Ambulance',        '15',   'SAMU Medical Emergency'),
('France',        'Fire',             '18',   'Pompiers'),
('Switzerland',   'Police',           '117',  'Kantonspolizei'),
('Switzerland',   'Ambulance',        '144',  'Rettungsdienst'),
('Maldives',      'Police',           '119',  'Maldives Police'),
('Maldives',      'Ambulance',        '102',  'ADK Hospital'),
('Indonesia',     'Police',           '110',  'Polisi'),
('Indonesia',     'Ambulance',        '118',  'Ambulans Gawat Darurat'),
('Global',        'Interpol',         '+33 4 72 44 70 00', 'International criminal police helpline');
