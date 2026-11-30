-- Sample Users Data for Travulaa
-- Includes test customers and admin accounts
-- Password for all accounts: password123 (BCrypt hashed)

USE travulaa_db;

-- Insert sample users
-- Password: password123 (BCrypt hash: $2a$10$4eqIF5s/ewJwHK1p8lqlFOEm2W4yDR8F8vYmvrzFX8o1g.9V1h5Je)
INSERT INTO users (email, password_hash, first_name, last_name, phone, date_of_birth, role, is_active, is_email_verified) VALUES
-- Admin Accounts
('admin@travulaa.com', '$2a$10$4eqIF5s/ewJwHK1p8lqlFOEm2W4yDR8F8vYmvrzFX8o1g.9V1h5Je', 'Admin', 'User', '+919876543210', '1985-01-15', 'ADMIN', TRUE, TRUE),
('staff@travulaa.com', '$2a$10$4eqIF5s/ewJwHK1p8lqlFOEm2W4yDR8F8vYmvrzFX8o1g.9V1h5Je', 'Staff', 'Manager', '+919876543211', '1990-03-20', 'STAFF', TRUE, TRUE),

-- Customer Accounts
('john.doe@example.com', '$2a$10$4eqIF5s/ewJwHK1p8lqlFOEm2W4yDR8F8vYmvrzFX8o1g.9V1h5Je', 'John', 'Doe', '+919876543220', '1992-06-15', 'CUSTOMER', TRUE, TRUE),
('jane.smith@example.com', '$2a$10$4eqIF5s/ewJwHK1p8lqlFOEm2W4yDR8F8vYmvrzFX8o1g.9V1h5Je', 'Jane', 'Smith', '+919876543221', '1988-09-25', 'CUSTOMER', TRUE, TRUE),
('priya.sharma@example.com', '$2a$10$4eqIF5s/ewJwHK1p8lqlFOEm2W4yDR8F8vYmvrzFX8o1g.9V1h5Je', 'Priya', 'Sharma', '+919876543222', '1995-12-10', 'CUSTOMER', TRUE, TRUE),
('rahul.verma@example.com', '$2a$10$4eqIF5s/ewJwHK1p8lqlFOEm2W4yDR8F8vYmvrzFX8o1g.9V1h5Je', 'Rahul', 'Verma', '+919876543223', '1991-04-18', 'CUSTOMER', TRUE, TRUE),
('anjali.patel@example.com', '$2a$10$4eqIF5s/ewJwHK1p8lqlFOEm2W4yDR8F8vYmvrzFX8o1g.9V1h5Je', 'Anjali', 'Patel', '+919876543224', '1993-07-22', 'CUSTOMER', TRUE, TRUE);

-- Display inserted users
SELECT user_id, email, first_name, last_name, role, is_active 
FROM users 
ORDER BY role DESC, user_id;

-- Test account credentials:
-- Email: admin@travulaa.com | Password: password123 | Role: ADMIN
-- Email: staff@travulaa.com | Password: password123 | Role: STAFF  
-- Email: john.doe@example.com | Password: password123 | Role: CUSTOMER
-- Email: jane.smith@example.com | Password: password123 | Role: CUSTOMER
-- Email: priya.sharma@example.com | Password: password123 | Role: CUSTOMER
-- Email: rahul.verma@example.com | Password: password123 | Role: CUSTOMER
-- Email: anjali.patel@example.com | Password: password123 | Role: CUSTOMER

