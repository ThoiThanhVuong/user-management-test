
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    deleted BOOLEAN DEFAULT FALSE,
    email VARCHAR(255) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (email, first_name, last_name, password) VALUES
('admin@example.com', 'Admin', 'User', 'admin123'),
('test@example.com', 'Test', 'Candidate', 'test123');
