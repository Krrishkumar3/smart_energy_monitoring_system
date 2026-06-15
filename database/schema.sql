-- Database Schema for IoT Smart Energy Monitoring System
-- Designed for SQLite / PostgreSQL

-- Users Table (Optional, for dashboard login)
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Real-time Energy Logs Table
CREATE TABLE IF NOT EXISTS energy_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    voltage REAL NOT NULL,          -- e.g., 230.5 V
    current REAL NOT NULL,          -- e.g., 5.2 A
    power REAL NOT NULL,            -- e.g., 1100.0 W (Active Power)
    power_factor REAL NOT NULL,     -- e.g., 0.95
    energy_kwh REAL NOT NULL        -- e.g., 1250.5 kWh (Cumulative)
);

-- Daily Aggregation Table (Used for Machine Learning & Reporting)
CREATE TABLE IF NOT EXISTS daily_energy_summary (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date DATE NOT NULL UNIQUE,
    total_energy_kwh REAL NOT NULL,   -- Energy consumed on that day
    avg_voltage REAL NOT NULL,
    avg_power_factor REAL NOT NULL,
    peak_power REAL NOT NULL          -- Highest power recorded that day
);

-- Insert dummy initial data to ensure tables aren't empty for demo
INSERT INTO energy_logs (timestamp, voltage, current, power, power_factor, energy_kwh)
VALUES 
(datetime('now', '-10 minutes'), 231.0, 4.5, 987.5, 0.95, 1250.1),
(datetime('now', '-5 minutes'), 229.5, 5.0, 1090.1, 0.95, 1250.2),
(datetime('now'), 230.2, 5.2, 1137.6, 0.95, 1250.3);

INSERT INTO daily_energy_summary (date, total_energy_kwh, avg_voltage, avg_power_factor, peak_power)
VALUES
(date('now', '-2 days'), 15.2, 230.5, 0.96, 3200.0),
(date('now', '-1 days'), 16.5, 229.8, 0.94, 3500.0);
