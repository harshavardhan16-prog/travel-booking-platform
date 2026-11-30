-- Travulaa Seed Data
USE travulaa_db;

-- Insert Categories
INSERT INTO categories (name, slug, description, icon_url) VALUES
('Beach Tours', 'beach-tours', 'Explore pristine beaches and coastal destinations', '🏖️'),
('Mountain Adventures', 'mountain-adventures', 'Trek through scenic mountain ranges', '⛰️'),
('Cultural Heritage', 'cultural-heritage', 'Discover historical sites and cultural landmarks', '🏛️'),
('Wildlife Safari', 'wildlife-safari', 'Experience nature and wildlife', '🦁'),
('City Exploration', 'city-exploration', 'Urban tours and city adventures', '🏙️');

-- Insert Popular Destinations
INSERT INTO destinations (name, slug, description, state, country, image_url, is_popular) VALUES
('Goa', 'goa', 'Beautiful beaches, vibrant nightlife, and Portuguese heritage', 'Goa', 'India', 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', TRUE),
('Manali', 'manali', 'Himalayan paradise with snow-capped peaks and adventure sports', 'Himachal Pradesh', 'India', 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800', TRUE),
('Jaipur', 'jaipur', 'The Pink City - Royal palaces and magnificent forts', 'Rajasthan', 'India', 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800', TRUE),
('Kerala Backwaters', 'kerala-backwaters', 'Serene backwaters, lush greenery, and houseboats', 'Kerala', 'India', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800', TRUE),
('Ladakh', 'ladakh', 'Land of high passes with stunning landscapes', 'Ladakh', 'India', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', TRUE),
('Rishikesh', 'rishikesh', 'Yoga capital and adventure sports hub', 'Uttarakhand', 'India', 'https://images.unsplash.com/photo-1626621341293-3fc73b6322e7?w=800', TRUE),
('Udaipur', 'udaipur', 'City of Lakes with romantic palaces', 'Rajasthan', 'India', 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800', FALSE),
('Coorg', 'coorg', 'Scotland of India with coffee plantations', 'Karnataka', 'India', 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800', TRUE),
('Varanasi', 'varanasi', 'Spiritual capital on the banks of Ganges', 'Uttar Pradesh', 'India', 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800', FALSE),
('Hampi', 'hampi', 'Ancient ruins and architectural marvels', 'Karnataka', 'India', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', FALSE);

-- Insert Sample Trips
INSERT INTO trips (title, slug, description, short_description, trip_type, duration_days, duration_nights, price_per_person, category_id, featured_image_url, max_capacity, min_capacity, difficulty_level, is_active, is_featured) VALUES
('Goa Beach Paradise - 3D/2N', 'goa-beach-paradise', 'Experience the vibrant beaches of Goa with water sports, beach parties, and Portuguese heritage. Visit famous beaches including Baga, Calangute, and Anjuna. Enjoy water sports, beach shacks, and nightlife.', 'Sun, sand, and endless fun at Goa beaches', 'WEEKEND', 3, 2, 4999.00, 1, 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200', 40, 10, 'EASY', TRUE, TRUE),

('Manali Snow Adventure - 4D/3N', 'manali-snow-adventure', 'Trek through snow-covered landscapes, visit Solang Valley, Rohtang Pass, and experience adventure sports. Enjoy paragliding, skiing, and explore the beautiful Hadimba Temple.', 'Mountain adventure with snow activities', 'WEEKEND', 4, 3, 6999.00, 2, 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200', 30, 8, 'MODERATE', TRUE, TRUE),

('Jaipur Heritage Walk - 2D/1N', 'jaipur-heritage-walk', 'Explore the Pink City s magnificent forts and palaces. Visit Amber Fort, City Palace, Hawa Mahal, and Jantar Mantar. Experience royal Rajasthani culture and cuisine.', 'Discover the royal heritage of Jaipur', 'WEEKEND', 2, 1, 3999.00, 3, 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200', 35, 10, 'EASY', TRUE, TRUE),

('Kerala Backwaters Cruise - 3D/2N', 'kerala-backwaters-cruise', 'Sail through serene backwaters on a traditional houseboat. Experience village life, lush greenery, and authentic Kerala cuisine. Visit Alleppey and Kumarakom.', 'Relax on houseboats through scenic backwaters', 'WEEKEND', 3, 2, 5499.00, 1, 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200', 25, 8, 'EASY', TRUE, TRUE),

('Rishikesh Adventure - 2D/1N', 'rishikesh-adventure', 'River rafting, bungee jumping, camping by the Ganges, and yoga sessions. Experience the perfect blend of spirituality and adventure in the yoga capital of the world.', 'Thrilling river rafting and adventure sports', 'WEEKEND', 2, 1, 3499.00, 2, 'https://images.unsplash.com/photo-1626621341293-3fc73b6322e7?w=1200', 40, 12, 'MODERATE', TRUE, FALSE),

('Coorg Coffee Trails - 3D/2N', 'coorg-coffee-trails', 'Explore coffee plantations, waterfalls, and scenic viewpoints. Visit Abbey Falls, Raja s Seat, and Dubare Elephant Camp. Experience local Coorgi culture and cuisine.', 'Scotland of India with coffee estates', 'WEEKEND', 3, 2, 4499.00, 2, 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=1200', 30, 10, 'EASY', TRUE, TRUE),

('Hampi Heritage Tour - 2D/1N', 'hampi-heritage-tour', 'Explore ancient ruins, temples, and architectural wonders. Visit Virupaksha Temple, Vittala Temple, and the Royal Enclosure. Experience the UNESCO World Heritage Site.', 'Journey through ancient Vijayanagara Empire', 'WEEKEND', 2, 1, 3799.00, 3, 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', 35, 10, 'MODERATE', TRUE, FALSE),

('Ladakh Bike Expedition - 7D/6N', 'ladakh-bike-expedition', 'Epic motorcycle journey through the highest motorable passes. Visit Khardung La, Pangong Lake, Nubra Valley. Experience high-altitude desert landscapes and Buddhist monasteries.', 'Ultimate high-altitude motorcycle adventure', 'CUSTOM', 7, 6, 24999.00, 2, 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200', 15, 6, 'DIFFICULT', TRUE, TRUE);

-- Link Trips to Destinations
INSERT INTO trip_destinations (trip_id, destination_id, visit_order) VALUES
(1, 1, 1), -- Goa Beach Paradise -> Goa
(2, 2, 1), -- Manali Snow Adventure -> Manali
(3, 3, 1), -- Jaipur Heritage Walk -> Jaipur
(4, 4, 1), -- Kerala Backwaters -> Kerala Backwaters
(5, 6, 1), -- Rishikesh Adventure -> Rishikesh
(6, 8, 1), -- Coorg Coffee Trails -> Coorg
(7, 10, 1), -- Hampi Heritage Tour -> Hampi
(8, 5, 1); -- Ladakh Expedition -> Ladakh

-- Insert Trip Dates (Next 3 months)
INSERT INTO trip_dates (trip_id, start_date, end_date, available_seats, status) VALUES
-- Goa Beach Paradise
(1, '2024-12-15', '2024-12-17', 30, 'UPCOMING'),
(1, '2024-12-22', '2024-12-24', 35, 'UPCOMING'),
(1, '2024-12-29', '2024-12-31', 25, 'UPCOMING'),
(1, '2025-01-05', '2025-01-07', 40, 'UPCOMING'),
(1, '2025-01-12', '2025-01-14', 40, 'UPCOMING'),

-- Manali Snow Adventure
(2, '2024-12-20', '2024-12-23', 25, 'UPCOMING'),
(2, '2024-12-27', '2024-12-30', 28, 'UPCOMING'),
(2, '2025-01-03', '2025-01-06', 30, 'UPCOMING'),
(2, '2025-01-10', '2025-01-13', 30, 'UPCOMING'),

-- Jaipur Heritage Walk
(3, '2024-12-14', '2024-12-15', 30, 'UPCOMING'),
(3, '2024-12-21', '2024-12-22', 32, 'UPCOMING'),
(3, '2024-12-28', '2024-12-29', 35, 'UPCOMING'),
(3, '2025-01-04', '2025-01-05', 35, 'UPCOMING'),

-- Kerala Backwaters
(4, '2024-12-18', '2024-12-20', 20, 'UPCOMING'),
(4, '2025-01-08', '2025-01-10', 22, 'UPCOMING'),
(4, '2025-01-15', '2025-01-17', 25, 'UPCOMING'),

-- Rishikesh Adventure
(5, '2024-12-16', '2024-12-17', 35, 'UPCOMING'),
(5, '2024-12-23', '2024-12-24', 38, 'UPCOMING'),
(5, '2025-01-06', '2025-01-07', 40, 'UPCOMING'),

-- Coorg Coffee Trails
(6, '2024-12-19', '2024-12-21', 28, 'UPCOMING'),
(6, '2025-01-09', '2025-01-11', 30, 'UPCOMING'),

-- Hampi Heritage Tour
(7, '2024-12-17', '2024-12-18', 32, 'UPCOMING'),
(7, '2025-01-07', '2025-01-08', 35, 'UPCOMING');

-- Insert Sample Itineraries
INSERT INTO itinerary (trip_id, day_number, title, description, activities, meals_included, accommodation_type) VALUES
-- Goa Beach Paradise Itinerary
(1, 1, 'Arrival & Beach Exploration', 'Arrive in Goa, check-in to hotel. Relax at Baga Beach. Evening beach walk and bonfire.', 'Hotel check-in, Baga Beach visit, Beach bonfire', 'Dinner', 'Hotel'),
(1, 2, 'Water Sports & Sightseeing', 'Morning water sports at Calangute. Visit Fort Aguada. Explore local markets. Beach party at night.', 'Water sports, Fort visit, Shopping, Beach party', 'Breakfast, Lunch, Dinner', 'Hotel'),
(1, 3, 'Departure', 'Morning at leisure. Check-out and departure.', 'Leisure time, Departure', 'Breakfast', 'N/A'),

-- Manali Itinerary
(2, 1, 'Arrival & Local Sightseeing', 'Arrival in Manali. Visit Hadimba Temple, Mall Road, and Old Manali.', 'Temple visit, Shopping, Cafe hopping', 'Dinner', 'Hotel'),
(2, 2, 'Solang Valley Adventure', 'Full day at Solang Valley. Paragliding, zorbing, and skiing. Return by evening.', 'Adventure sports, Cable car ride', 'Breakfast, Lunch, Dinner', 'Hotel'),
(2, 3, 'Rohtang Pass Excursion', 'Early morning trip to Rohtang Pass. Snow activities. Return to Manali.', 'Snow activities, Photography', 'Breakfast, Lunch, Dinner', 'Hotel'),
(2, 4, 'Departure', 'Morning at leisure. Check-out and departure.', 'Shopping, Departure', 'Breakfast', 'N/A');

-- Insert Inclusions
INSERT INTO trip_inclusions (trip_id, item, is_included, icon) VALUES
-- Goa Trip Inclusions
(1, 'Accommodation for 2 nights', TRUE, '🏨'),
(1, 'Daily breakfast and dinner', TRUE, '🍽️'),
(1, 'Transportation (AC vehicle)', TRUE, '🚐'),
(1, 'Water sports activities', TRUE, '🏄'),
(1, 'Sightseeing as per itinerary', TRUE, '🎯'),
(1, 'Flight tickets', FALSE, '✈️'),
(1, 'Lunch', FALSE, '🍱'),
(1, 'Personal expenses', FALSE, '💰'),

-- Manali Trip Inclusions
(2, 'Accommodation for 3 nights', TRUE, '🏨'),
(2, 'All meals (breakfast, lunch, dinner)', TRUE, '🍽️'),
(2, 'Volvo bus from Delhi', TRUE, '🚌'),
(2, 'Paragliding at Solang', TRUE, '🪂'),
(2, 'Rohtang Pass permit', TRUE, '📋'),
(2, 'Travel insurance', FALSE, '🛡️'),
(2, 'Porter charges', FALSE, '🎒');

-- Create Admin User (password: Admin@123)
INSERT INTO users (email, password_hash, first_name, last_name, phone_number, role, is_active) VALUES
('admin@travulaa.com', '$2a$10$xqX8vhZYZFxBaXKZ5qJZUeqwQx6F5F2vS3wQwQwQwQwQwQwQwQwQw', 'Admin', 'User', '+919876543210', 'ADMIN', TRUE);

-- Insert Sample Reviews
INSERT INTO reviews (user_id, trip_id, rating, title, review_text, is_approved, is_featured) VALUES
(1, 1, 5, 'Amazing Goa Trip!', 'Had an incredible time! The beaches were beautiful and the water sports were thrilling. The accommodation was comfortable and the food was delicious. Highly recommended!', TRUE, TRUE),
(1, 2, 5, 'Unforgettable Manali Experience', 'The snow-covered mountains were breathtaking! Paragliding at Solang Valley was the highlight. Great organization and friendly guides. Will definitely book again!', TRUE, TRUE),
(1, 3, 4, 'Royal Jaipur', 'Loved exploring the forts and palaces. The heritage walk was informative. Could have spent more time at each location. Overall a great cultural experience.', TRUE, FALSE);

