-- Nusantara Heritage API Database Schema

-- Create Database
CREATE DATABASE IF NOT EXISTS budaya_db;
USE budaya_db;

-- Table: admins
CREATE TABLE IF NOT EXISTS admins (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table: users (untuk API key holders)
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    organization VARCHAR(150),
    api_key VARCHAR(100) UNIQUE NOT NULL,
    api_secret VARCHAR(255) NOT NULL,
    status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
    rate_limit INT DEFAULT 1000,
    request_count INT DEFAULT 0,
    last_request_at TIMESTAMP NULL,
    expires_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_api_key (api_key),
    INDEX idx_email (email),
    INDEX idx_status (status)
);

-- Table: traditional_dances
CREATE TABLE IF NOT EXISTS traditional_dances (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    origin VARCHAR(100) NOT NULL,
    province VARCHAR(100),
    description TEXT,
    type ENUM('ritual', 'entertainment', 'welcome', 'war', 'court') NOT NULL,
    history TEXT,
    image_url VARCHAR(255),
    video_url VARCHAR(255),
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES admins(id) ON DELETE SET NULL,
    INDEX idx_origin (origin),
    INDEX idx_type (type)
);

-- Table: batik_patterns
CREATE TABLE IF NOT EXISTS batik_patterns (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    origin VARCHAR(100) NOT NULL,
    province VARCHAR(100),
    description TEXT,
    meaning TEXT,
    pattern_type ENUM('geometric', 'flora', 'fauna', 'symbolic', 'mixed') NOT NULL,
    philosophy TEXT,
    image_url VARCHAR(255),
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES admins(id) ON DELETE SET NULL,
    INDEX idx_origin (origin),
    INDEX idx_pattern_type (pattern_type)
);

-- Table: wayang_characters
CREATE TABLE IF NOT EXISTS wayang_characters (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    character_type ENUM('hero', 'villain', 'god', 'giant', 'king', 'princess', 'warrior') NOT NULL,
    story_origin VARCHAR(100),
    description TEXT,
    characteristics TEXT,
    powers TEXT,
    weapons VARCHAR(255),
    image_url VARCHAR(255),
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES admins(id) ON DELETE SET NULL,
    INDEX idx_character_type (character_type)
);

-- Table: culinary
CREATE TABLE IF NOT EXISTS culinary (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    origin VARCHAR(100) NOT NULL,
    province VARCHAR(100),
    description TEXT,
    category ENUM('main_course', 'snack', 'dessert', 'beverage', 'condiment') NOT NULL,
    ingredients TEXT,
    cooking_method TEXT,
    serving_suggestion TEXT,
    image_url VARCHAR(255),
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES admins(id) ON DELETE SET NULL,
    INDEX idx_origin (origin),
    INDEX idx_category (category)
);

-- Table: ceremonies
CREATE TABLE IF NOT EXISTS ceremonies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    origin VARCHAR(100) NOT NULL,
    province VARCHAR(100),
    description TEXT,
    type ENUM('wedding', 'funeral', 'harvest', 'religious', 'coming_of_age', 'festival') NOT NULL,
    meaning TEXT,
    procedures TEXT,
    requirements TEXT,
    image_url VARCHAR(255),
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES admins(id) ON DELETE SET NULL,
    INDEX idx_origin (origin),
    INDEX idx_type (type)
);

-- Table: api_logs
CREATE TABLE IF NOT EXISTS api_logs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    api_key VARCHAR(100),
    endpoint VARCHAR(255) NOT NULL,
    method VARCHAR(10) NOT NULL,
    status_code INT NOT NULL,
    response_time INT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_endpoint (endpoint),
    INDEX idx_created_at (created_at)
);

-- Insert default admin
INSERT IGNORE INTO admins (username, email, password, full_name)
VALUES (
    'admin',
    'admin@nusantara-heritage.id',
    '$2a$10$YourHashedPasswordHere',
    'Administrator'
);
