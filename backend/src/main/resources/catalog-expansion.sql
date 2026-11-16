-- Simplify the original sample catalog only when its seeded title is unchanged.
UPDATE products SET name = 'Travel Bag', description = 'Hard-shell cabin suitcase with smooth wheels and secure locks.' WHERE sku = 'NC-BG-001';
UPDATE products SET name = 'Backpack', description = 'Water-resistant backpack with a padded laptop compartment.' WHERE sku = 'NC-BG-002';
UPDATE products SET name = 'Messenger Bag', description = 'Leather messenger bag with a durable shoulder strap and secure storage.' WHERE sku = 'NC-BG-003';
UPDATE products SET name = 'Shoulder Bag', description = 'Woven shoulder bag with a structured shape and secure closure.' WHERE sku = 'NC-BG-004';
UPDATE products SET name = 'Travel Duffle Bag', description = 'Durable duffle bag with roomy storage for short trips.' WHERE sku = 'NC-BG-005';
UPDATE products SET name = 'Women''s Handbag', description = 'Structured handbag with a shoulder strap and organized interior.' WHERE sku = 'NC-BG-006';
UPDATE products SET name = 'Leather Handbag', description = 'Everyday leather handbag with a roomy interior and top handles.' WHERE sku = 'NC-BG-007';
UPDATE products SET name = 'Shoulder Bag', description = 'Compact shoulder bag with a secure closure and adjustable strap.' WHERE sku = 'NC-BG-008';
UPDATE products SET name = 'Backpack', description = 'Lightweight backpack with a roomy main compartment.' WHERE sku = 'NC-BG-009';
UPDATE products SET name = 'Handbag', description = 'Black handbag with a simple shape and everyday storage.' WHERE sku = 'NC-BG-010';
UPDATE products SET name = 'Noise-Cancelling Headphones', description = 'Over-ear headphones with active noise cancellation and clear wireless sound.' WHERE sku = 'NC-EL-001' AND name IN ('Sony WH-1000XM5 Wireless Headphones', 'Wireless Headphones');
UPDATE products SET name = 'Bluetooth Speaker', description = 'Portable speaker with room-filling sound and a water-resistant design.' WHERE sku = 'NC-EL-002' AND name = 'Bose SoundLink Revolve+ II Bluetooth Speaker';
UPDATE products SET name = 'Mirrorless Camera', description = 'Compact camera with a high-resolution sensor and built-in image stabilization.' WHERE sku = 'NC-EL-003' AND name = 'Fujifilm X-T5 Mirrorless Camera Body';
UPDATE products SET name = 'Wireless Earbuds', description = 'Wireless earbuds with active noise cancellation and spatial audio.' WHERE sku = 'NC-EL-004' AND name = 'Apple AirPods Pro (2nd Gen, USB-C)';
UPDATE products SET name = 'Smart Speaker', description = 'Hands-free smart speaker with voice control and clear room-filling sound.' WHERE sku = 'NC-EL-005' AND name = 'Marshall Stanmore III Bluetooth Home Speaker';
UPDATE products SET name = 'Smartphone', description = 'Smartphone with a bright display and a high-resolution camera.' WHERE sku = 'NC-MO-001' AND name = 'Apple iPhone 15 Pro Max 256GB';
UPDATE products SET name = 'Large Smartphone', description = 'Smartphone with a sharp display and versatile camera.' WHERE sku = 'NC-MO-002' AND name IN ('Samsung Galaxy S24 Ultra AI Smartphone', 'Samsung Galaxy Phone');
UPDATE products SET name = 'Wireless Charger', description = 'Compact wireless charging pad for compatible phones and accessories.' WHERE sku = 'NC-MO-003' AND name = 'Anker MagGo 3-in-1 Foldable Charging Station';
UPDATE products SET name = 'Phone Case', description = 'Protective silicone phone case with magnetic wireless charging support.' WHERE sku = 'NC-MO-004' AND name = 'Nomad Horween Leather Case for iPhone';
UPDATE products SET name = 'Magnetic Power Bank', description = 'Portable magnetic battery pack for charging a phone on the go.' WHERE sku = 'NC-MO-005' AND name = 'Belkin BoostCharge Pro Magnetic Power Bank';
UPDATE products SET name = 'Professional Laptop', description = 'Large-screen laptop built for demanding creative and professional work.' WHERE sku = 'NC-LP-001' AND name IN ('Apple MacBook Pro 16-inch M3 Max', 'MacBook Pro Laptop');
UPDATE products SET name = 'Slim Laptop', description = 'Aluminum laptop with a vivid display and fast everyday performance.' WHERE sku = 'NC-LP-002' AND name IN ('Dell XPS 15 OLED InfinityEdge Laptop', 'Dell Laptop');
UPDATE products SET name = 'Business Laptop', description = 'Lightweight business laptop with a durable carbon-fiber body.' WHERE sku = 'NC-LP-003' AND name IN ('Lenovo ThinkPad X1 Carbon Gen 11', 'ThinkPad Laptop');
UPDATE products SET name = 'Gaming Laptop', description = 'Compact gaming laptop with a high-refresh display and dedicated graphics.' WHERE sku = 'NC-LP-004' AND name = 'ASUS ROG Zephyrus G14 Gaming Ultrabook';
UPDATE products SET name = 'Thin Laptop', description = 'Thin, quiet laptop with a large display and all-day battery life.' WHERE sku = 'NC-LP-005' AND name IN ('Apple MacBook Air 15-inch M3', 'MacBook Air Laptop');
UPDATE products SET name = 'Waxed Jacket', description = 'Weather-resistant cotton jacket with a warm lining and corduroy collar.' WHERE sku = 'NC-FM-001' AND name = 'Barbour Ashby Waxed Weatherproof Jacket';
UPDATE products SET name = 'Cashmere Sweater', description = 'Soft cashmere sweater with a classic fit for cool-weather layering.' WHERE sku = 'NC-FM-002' AND name = 'Brunello Cucinelli Cashmere Knit Sweater';
UPDATE products SET name = 'Cotton Polo Shirt', description = 'Breathable cotton polo shirt with a clean, versatile silhouette.' WHERE sku = 'NC-FM-003' AND name = 'Sunspel Riviera Supima Cotton Polo';
UPDATE products SET name = 'Leather Jacket', description = 'Classic leather jacket with a zip front and warm quilted lining.' WHERE sku = 'NC-FM-004' AND name = 'Schott NYC Classic Leather Biker Jacket';
UPDATE products SET name = 'Blue Jeans', description = 'Straight-leg denim jeans with a comfortable fit and classic wash.' WHERE sku = 'NC-FM-005' AND name = 'Acne Studios Tailored Chino Trousers';
UPDATE products SET name = 'Wool Coat', description = 'Warm wool coat with a relaxed shape and soft collar.' WHERE sku = 'NC-FW-001' AND name = 'Totême Signature Wool Cashmere Coat';
UPDATE products SET name = 'Silk Dress', description = 'Lightweight silk dress with a flowing shape for evening wear.' WHERE sku = 'NC-FW-002' AND name = 'Reformation Evelyn Silk Charmeuse Dress';
UPDATE products SET name = 'Women''s Blazer', description = 'Relaxed tailored blazer that pairs easily with everyday outfits.' WHERE sku = 'NC-FW-003' AND name IN ('Anine Bing Classic Quinn Cashmere Blazer', 'Womens Blazer');
UPDATE products SET name = 'Knit Cardigan', description = 'Soft knit cardigan with a button front and relaxed fit.' WHERE sku = 'NC-FW-004' AND name = 'Sézane Gaspard Iconic Fluffy Knit Jumper';
UPDATE products SET name = 'Bootcut Jeans', description = 'High-rise denim jeans with a comfortable stretch and bootcut leg.' WHERE sku = 'NC-FW-005' AND name = 'Citizens of Humanity Isola Cropped Bootcut Jeans';
UPDATE products SET name = 'Leather Sneakers', description = 'Low-top leather sneakers with a clean everyday design.' WHERE sku = 'NC-SH-001' AND name = 'Common Projects Original Achilles Low';
UPDATE products SET name = 'Leather Boots', description = 'Durable leather boots with a sturdy sole and lace-up fit.' WHERE sku = 'NC-SH-002' AND name = 'Red Wing Heritage Iron Ranger 8111 Boots';
UPDATE products SET name = 'Running Shoes', description = 'Lightweight running shoes with cushioned support for daily training.' WHERE sku = 'NC-SH-003' AND name = 'Nike Air Max 270 Lifestyle Sneaker';
UPDATE products SET name = 'Everyday Sandals', description = 'Comfortable slip-on sandals for warm-weather wear.' WHERE sku = 'NC-SH-004' AND name = 'Birkenstock Boston Oiled Leather Clogs';
UPDATE products SET name = 'Sports Sneakers', description = 'Cushioned sports sneakers for running and everyday movement.' WHERE sku = 'NC-SH-005' AND name = 'On Running Cloudmonster Max Cushion Runners';
UPDATE products SET name = 'Dive Watch', description = 'Water-resistant watch with a clear dial and stainless steel case.' WHERE sku = 'NC-WA-001' AND name = 'Omega Seamaster Diver 300M Co-Axial';
UPDATE products SET name = 'Steel Watch', description = 'Classic steel wristwatch with a simple dial and metal bracelet.' WHERE sku = 'NC-WA-002' AND name = 'TAG Heuer Carrera Automatic Chronograph';
UPDATE products SET name = 'Women''s Watch', description = 'Gold-tone wristwatch with a polished metal bracelet.' WHERE sku = 'NC-WA-003' AND name IN ('Seiko Prospex Alpinist Automatic Watch', 'Womens Watch');
UPDATE products SET name = 'Smart Watch', description = 'Wearable watch with activity tracking and a bright touch display.' WHERE sku = 'NC-WA-004' AND name = 'Apple Watch Ultra 2 GPS + Cellular 49mm';
UPDATE products SET name = 'Gold Bracelet Watch', description = 'Gold-tone wristwatch with a clean dial and matching bracelet.' WHERE sku = 'NC-WA-005' AND name = 'Tissot PRX Powermatic 80 Integrated Bracelet';
UPDATE products SET name = 'Cabin Suitcase', description = 'Hard-shell cabin suitcase with smooth wheels and secure locks.' WHERE sku = 'NC-BG-001' AND name = 'Rimowa Classic Cabin Aluminum Suitcase';
UPDATE products SET name = 'Commuter Backpack', description = 'Water-resistant backpack with a padded laptop compartment.' WHERE sku = 'NC-BG-002' AND name = 'Bellroy Tokyo Workpack Commuter Backpack';
UPDATE products SET name = 'Travel Backpack', description = 'Roomy backpack with a durable build for travel and daily use.' WHERE sku = 'NC-BG-003' AND name = 'Bleu de Chauffe Postman Leather Messenger';
UPDATE products SET name = 'Woven Shoulder Bag', description = 'Woven shoulder bag with a structured shape and secure closure.' WHERE sku = 'NC-BG-004' AND name = 'Cuyana Classic Easy Italian Leather Tote';
UPDATE products SET name = 'Black Backpack', description = 'Black travel backpack with a durable body and multiple pockets.' WHERE sku = 'NC-BG-005' AND name = 'Filson Rugged Twill 48-Hour Duffle Bag';
UPDATE products SET name = 'Espresso Machine', description = 'Home espresso machine with guided controls and milk frothing.' WHERE sku = 'NC-HK-001' AND name = 'Breville Barista Touch Impress Espresso Machine';
UPDATE products SET name = 'Cast Iron Dutch Oven', description = 'Enamel-coated cast iron pot for slow cooking and baking.' WHERE sku = 'NC-HK-002' AND name = 'Le Creuset Enameled Cast Iron Round Dutch Oven';
UPDATE products SET name = 'Air Purifier', description = 'Room air purifier with automatic sensing and circulating airflow.' WHERE sku = 'NC-HK-003' AND name = 'Dyson Purifier Hot+Cool Formaldehyde HP09';
UPDATE products SET name = 'Chef Knife', description = 'Sharp stainless-steel chef knife for everyday food preparation.' WHERE sku = 'NC-HK-004' AND name = 'Miyabi Artisan 8-inch Chef''s Gyutoh Knife';
UPDATE products SET name = 'Oil Diffuser', description = 'Ceramic oil diffuser with quiet operation for home use.' WHERE sku = 'NC-HK-005' AND name = 'Vitruvi Stone Essential Oil Ceramic Diffuser';
UPDATE products SET name = 'Vitamin C Serum', description = 'Daily face serum with vitamin C for a brighter-looking complexion.' WHERE sku = 'NC-BP-001' AND name = 'SkinCeuticals C E Ferulic Antioxidant Serum';
UPDATE products SET name = 'Hair Dryer', description = 'Hair dryer with adjustable heat and airflow settings.' WHERE sku = 'NC-BP-002' AND name = 'Dyson Supersonic Nural Intelligent Hair Dryer';
UPDATE products SET name = 'Face Cream', description = 'Rich moisturizing cream for daily skin care.' WHERE sku = 'NC-BP-003' AND name = 'Augustinus Bader The Rich Botanical Cream';
UPDATE products SET name = 'Floral Perfume', description = 'Floral and woody fragrance with a warm, lasting scent.' WHERE sku = 'NC-BP-004' AND name IN ('Maison Francis Kurkdjian Baccarat Rouge 540', 'Eau de Parfum');
UPDATE products SET name = 'Hand Wash', description = 'Gentle botanical hand wash for everyday use.' WHERE sku = 'NC-BP-005' AND name = 'Aesop Resurrection Aromatique Hand Wash';
UPDATE products SET name = 'Portable Speaker' WHERE sku = 'NC-EL-006' AND name = 'Bluetooth Speaker';
UPDATE products SET name = 'Compact Earbuds' WHERE sku = 'NC-EL-010' AND name = 'Wireless Earbuds';
UPDATE products SET name = 'Compact Smartphone' WHERE sku = 'NC-MO-008' AND name = 'Samsung Galaxy Phone';
UPDATE products SET name = 'Performance Laptop' WHERE sku = 'NC-LP-006' AND name = 'MacBook Pro Laptop';
UPDATE products SET name = 'Triple-Camera Smartphone' WHERE sku = 'NC-MO-006' AND name = 'iPhone 13 Pro';
UPDATE products SET name = 'Dual-Camera Smartphone' WHERE sku = 'NC-MO-007' AND name = 'Oppo Smartphone';
UPDATE products SET name = 'Fast-Charging Smartphone' WHERE sku = 'NC-MO-009' AND name = 'Realme Smartphone';
UPDATE products SET name = 'Slim Smartphone' WHERE sku = 'NC-MO-010' AND name = 'Vivo Smartphone';
UPDATE products SET name = 'Lightweight Laptop' WHERE sku = 'NC-LP-008' AND name = 'Huawei Laptop';
UPDATE products SET name = 'Convertible Laptop' WHERE sku = 'NC-LP-009' AND name = 'Lenovo Yoga Laptop';
UPDATE products SET name = 'Compact Laptop' WHERE sku = 'NC-LP-010' AND name = 'Dell XPS Laptop';
UPDATE products SET name = 'Women''s Shoulder Bag' WHERE sku = 'NC-BG-008' AND name = 'Womens Shoulder Bag';
UPDATE products SET name = 'Men''s Check Shirt' WHERE sku = 'NC-FM-010' AND name = 'Mens Check Shirt';
UPDATE products SET name = 'Women''s Heels' WHERE sku = 'NC-SH-009' AND name = 'Womens Heel Shoes';
UPDATE products SET name = 'Women''s Wristwatch' WHERE sku = 'NC-WA-010' AND name = 'Womens Wrist Watch';

-- Five additional products per existing category. SKU checks make reruns safe.
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-EL-006', 'Portable Speaker', 'Portable speaker with clear sound and a compact design.', (SELECT id FROM categories WHERE name = 'Electronics'), 89.99, 74.99, 'Black', 42, 4.6, '/images/catalog/NC-EL-006.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-EL-006');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-EL-007', 'Bookshelf Speaker', 'Powered speaker for rich sound at home or at a desk.', (SELECT id FROM categories WHERE name = 'Electronics'), 129.99, NULL, 'Black', 25, 4.5, '/images/catalog/NC-EL-007.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-EL-007');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-EL-008', 'Over-Ear Headphones', 'Padded headphones with a comfortable fit and balanced sound.', (SELECT id FROM categories WHERE name = 'Electronics'), 149.99, 129.99, 'Black', 31, 4.7, '/images/catalog/NC-EL-008.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-EL-008');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-EL-009', 'Wireless Headphones', 'Over-ear wireless headphones with soft ear cushions.', (SELECT id FROM categories WHERE name = 'Electronics'), 249.99, 219.99, 'Silver', 18, 4.8, '/images/catalog/NC-EL-009.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-EL-009');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-EL-010', 'Compact Earbuds', 'Compact wireless earbuds with a charging case.', (SELECT id FROM categories WHERE name = 'Electronics'), 79.99, NULL, 'White', 54, 4.4, '/images/catalog/NC-EL-010.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-EL-010');

INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-MO-006', 'Triple-Camera Smartphone', 'Smartphone with a bright display and a triple camera system.', (SELECT id FROM categories WHERE name = 'Mobiles and Accessories'), 599.99, 549.99, 'Blue', 17, 4.6, '/images/catalog/NC-MO-006.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-MO-006');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-MO-007', 'Dual-Camera Smartphone', 'Everyday smartphone with a large display and dual cameras.', (SELECT id FROM categories WHERE name = 'Mobiles and Accessories'), 179.99, NULL, 'Black', 38, 4.2, '/images/catalog/NC-MO-007.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-MO-007');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-MO-008', 'Compact Smartphone', 'Smartphone with a compact display and a clear camera.', (SELECT id FROM categories WHERE name = 'Mobiles and Accessories'), 229.99, 199.99, 'Black', 26, 4.3, '/images/catalog/NC-MO-008.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-MO-008');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-MO-009', 'Fast-Charging Smartphone', 'Slim smartphone with a high-resolution display and fast charging.', (SELECT id FROM categories WHERE name = 'Mobiles and Accessories'), 159.99, NULL, 'Green', 33, 4.2, '/images/catalog/NC-MO-009.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-MO-009');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-MO-010', 'Slim Smartphone', 'Slim smartphone with a bright display and front camera.', (SELECT id FROM categories WHERE name = 'Mobiles and Accessories'), 189.99, 169.99, 'Blue', 24, 4.3, '/images/catalog/NC-MO-010.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-MO-010');

INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-LP-006', 'Performance Laptop', 'Laptop with a high-resolution display and fast processor.', (SELECT id FROM categories WHERE name = 'Laptops'), 1499.99, 1399.99, 'Space Gray', 14, 4.8, '/images/catalog/NC-LP-006.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-LP-006');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-LP-007', 'Dual-Screen Laptop', 'Laptop with two displays for flexible work and multitasking.', (SELECT id FROM categories WHERE name = 'Laptops'), 1699.99, NULL, 'Blue', 9, 4.5, '/images/catalog/NC-LP-007.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-LP-007');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-LP-008', 'Lightweight Laptop', 'Lightweight laptop with a vivid screen and slim aluminum body.', (SELECT id FROM categories WHERE name = 'Laptops'), 1199.99, 1099.99, 'Silver', 16, 4.4, '/images/catalog/NC-LP-008.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-LP-008');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-LP-009', 'Convertible Laptop', 'Convertible laptop with a touchscreen and flexible hinge.', (SELECT id FROM categories WHERE name = 'Laptops'), 899.99, 829.99, 'Silver', 21, 4.3, '/images/catalog/NC-LP-009.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-LP-009');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-LP-010', 'Compact Laptop', 'Compact laptop with a sharp display and slim design.', (SELECT id FROM categories WHERE name = 'Laptops'), 1099.99, 999.99, 'Silver', 19, 4.5, '/images/catalog/NC-LP-010.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-LP-010');

INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FM-006', 'Check Shirt', 'Cotton shirt with a blue and black check pattern.', (SELECT id FROM categories WHERE name = 'Fashion – Men'), 39.99, 34.99, 'Blue', 32, 4.3, '/images/catalog/NC-FM-006.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-FM-006');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FM-007', 'Graphic T-Shirt', 'Soft cotton T-shirt with a simple graphic print.', (SELECT id FROM categories WHERE name = 'Fashion – Men'), 24.99, NULL, 'Black', 41, 4.1, '/images/catalog/NC-FM-007.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-FM-007');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FM-008', 'Plaid Shirt', 'Casual plaid shirt with a button front and long sleeves.', (SELECT id FROM categories WHERE name = 'Fashion – Men'), 34.99, 29.99, 'Blue', 27, 4.2, '/images/catalog/NC-FM-008.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-FM-008');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FM-009', 'Short-Sleeve Shirt', 'Lightweight short-sleeve shirt for everyday wear.', (SELECT id FROM categories WHERE name = 'Fashion – Men'), 29.99, NULL, 'White', 35, 4.2, '/images/catalog/NC-FM-009.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-FM-009');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FM-010', 'Men''s Check Shirt', 'Button-up shirt with a classic check pattern.', (SELECT id FROM categories WHERE name = 'Fashion – Men'), 36.99, 31.99, 'Blue', 29, 4.4, '/images/catalog/NC-FM-010.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-FM-010');

INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FW-006', 'Black Gown', 'Long black gown with a simple, elegant silhouette.', (SELECT id FROM categories WHERE name = 'Fashion – Women'), 89.99, 79.99, 'Black', 16, 4.5, '/images/catalog/NC-FW-006.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-FW-006');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FW-007', 'Leather Skirt Set', 'Modern outfit with a fitted top and leather-look skirt.', (SELECT id FROM categories WHERE name = 'Fashion – Women'), 79.99, NULL, 'Black', 12, 4.4, '/images/catalog/NC-FW-007.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-FW-007');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FW-008', 'Black Skirt Set', 'Two-piece black outfit with a fitted top and skirt.', (SELECT id FROM categories WHERE name = 'Fashion – Women'), 74.99, 64.99, 'Black', 18, 4.3, '/images/catalog/NC-FW-008.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-FW-008');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FW-009', 'Casual Dress', 'Easy-to-wear dress with a soft fabric and relaxed fit.', (SELECT id FROM categories WHERE name = 'Fashion – Women'), 59.99, NULL, 'Green', 22, 4.2, '/images/catalog/NC-FW-009.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-FW-009');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FW-010', 'Red and Black Suit', 'Tailored two-piece suit with a bold red and black pattern.', (SELECT id FROM categories WHERE name = 'Fashion – Women'), 129.99, 114.99, 'Red', 8, 4.5, '/images/catalog/NC-FW-010.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-FW-010');

INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-SH-006', 'Red and Black Sneakers', 'Low-top sneakers with a red and black color design.', (SELECT id FROM categories WHERE name = 'Shoes'), 89.99, 79.99, 'Red', 25, 4.4, '/images/catalog/NC-SH-006.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-SH-006');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-SH-007', 'Baseball Cleats', 'Lightweight cleats with a secure fit for baseball games.', (SELECT id FROM categories WHERE name = 'Shoes'), 69.99, NULL, 'Black', 14, 4.2, '/images/catalog/NC-SH-007.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-SH-007');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-SH-008', 'Red Shoes', 'Everyday shoes with a bright red finish and comfortable fit.', (SELECT id FROM categories WHERE name = 'Shoes'), 59.99, 49.99, 'Red', 20, 4.1, '/images/catalog/NC-SH-008.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-SH-008');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-SH-009', 'Women''s Heels', 'Classic heels with a clean shape for dress occasions.', (SELECT id FROM categories WHERE name = 'Shoes'), 79.99, NULL, 'Black', 17, 4.3, '/images/catalog/NC-SH-009.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-SH-009');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-SH-010', 'Gold Shoes', 'Dress shoes with a gold finish and a comfortable sole.', (SELECT id FROM categories WHERE name = 'Shoes'), 74.99, 64.99, 'Gold', 11, 4.2, '/images/catalog/NC-SH-010.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-SH-010');

INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-WA-006', 'Brown Leather Watch', 'Wristwatch with a clear dial and a brown leather strap.', (SELECT id FROM categories WHERE name = 'Watches'), 89.99, 79.99, 'Brown', 24, 4.4, '/images/catalog/NC-WA-006.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-WA-006');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-WA-007', 'Automatic Steel Watch', 'Automatic wristwatch with a silver case and metal bracelet.', (SELECT id FROM categories WHERE name = 'Watches'), 399.99, 359.99, 'Silver', 7, 4.7, '/images/catalog/NC-WA-007.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-WA-007');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-WA-008', 'Black Dial Watch', 'Classic wristwatch with a black dial and polished case.', (SELECT id FROM categories WHERE name = 'Watches'), 249.99, NULL, 'Black', 10, 4.5, '/images/catalog/NC-WA-008.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-WA-008');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-WA-009', 'Moonphase Watch', 'Dress watch with a moonphase display and leather strap.', (SELECT id FROM categories WHERE name = 'Watches'), 549.99, 499.99, 'Black', 6, 4.8, '/images/catalog/NC-WA-009.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-WA-009');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-WA-010', 'Women''s Wristwatch', 'Gold-tone wristwatch with a clean dial and simple bracelet.', (SELECT id FROM categories WHERE name = 'Watches'), 69.99, NULL, 'Gold', 28, 4.2, '/images/catalog/NC-WA-010.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-WA-010');

INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BG-006', 'Blue Handbag', 'Blue handbag with a structured shape and shoulder strap.', (SELECT id FROM categories WHERE name = 'Bags'), 49.99, 44.99, 'Blue', 20, 4.1, '/images/catalog/NC-BG-006.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-BG-006');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BG-007', 'Leather Handbag', 'Everyday leather handbag with a roomy interior and top handles.', (SELECT id FROM categories WHERE name = 'Bags'), 89.99, NULL, 'Brown', 14, 4.4, '/images/catalog/NC-BG-007.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-BG-007');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BG-008', 'Women''s Shoulder Bag', 'Compact shoulder bag with a secure closure and adjustable strap.', (SELECT id FROM categories WHERE name = 'Bags'), 99.99, 89.99, 'Brown', 12, 4.3, '/images/catalog/NC-BG-008.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-BG-008');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BG-009', 'White Backpack', 'Lightweight white backpack with a roomy main compartment.', (SELECT id FROM categories WHERE name = 'Bags'), 54.99, NULL, 'White', 18, 4.2, '/images/catalog/NC-BG-009.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-BG-009');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BG-010', 'Black Handbag', 'Black handbag with a simple shape and everyday storage.', (SELECT id FROM categories WHERE name = 'Bags'), 59.99, 52.99, 'Black', 23, 4.3, '/images/catalog/NC-BG-010.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-BG-010');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BG-011', 'Laptop Bag', 'Padded laptop bag with a protective compartment and adjustable shoulder strap.', (SELECT id FROM categories WHERE name = 'Bags'), 69.99, NULL, 'Charcoal', 20, 4.4, '/images/laptop-bag.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-BG-011');

INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-HK-006', 'Bamboo Spatula', 'Reusable bamboo spatula for stirring and serving food.', (SELECT id FROM categories WHERE name = 'Home and Kitchen'), 8.99, NULL, 'Natural', 60, 4.2, '/images/catalog/NC-HK-006.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-HK-006');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-HK-007', 'Aluminium Cup', 'Lightweight black aluminium cup for home or travel.', (SELECT id FROM categories WHERE name = 'Home and Kitchen'), 12.99, 10.99, 'Black', 45, 4.1, '/images/catalog/NC-HK-007.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-HK-007');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-HK-008', 'Kitchen Whisk', 'Sturdy whisk for mixing ingredients and preparing sauces.', (SELECT id FROM categories WHERE name = 'Home and Kitchen'), 9.99, NULL, 'Black', 52, 4.3, '/images/catalog/NC-HK-008.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-HK-008');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-HK-009', 'Countertop Blender', 'Compact blender for smoothies, sauces, and everyday food prep.', (SELECT id FROM categories WHERE name = 'Home and Kitchen'), 49.99, 44.99, 'Black', 19, 4.5, '/images/catalog/NC-HK-009.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-HK-009');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-HK-010', 'Carbon Steel Wok', 'Carbon steel wok for quick stir-frying and high-heat cooking.', (SELECT id FROM categories WHERE name = 'Home and Kitchen'), 39.99, NULL, 'Black', 16, 4.4, '/images/catalog/NC-HK-010.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-HK-010');

INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BP-006', 'Black Mascara', 'Black mascara for defined lashes and everyday makeup.', (SELECT id FROM categories WHERE name = 'Beauty and Personal Care'), 8.99, NULL, 'Black', 54, 4.1, '/images/catalog/NC-BP-006.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-BP-006');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BP-007', 'Eyeshadow Palette', 'Compact eyeshadow palette with a range of wearable shades.', (SELECT id FROM categories WHERE name = 'Beauty and Personal Care'), 16.99, 14.99, 'Multi-color', 35, 4.3, '/images/catalog/NC-BP-007.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-BP-007');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BP-008', 'Face Powder', 'Light face powder for a smooth, natural-looking finish.', (SELECT id FROM categories WHERE name = 'Beauty and Personal Care'), 11.99, NULL, 'Neutral', 40, 4.0, '/images/catalog/NC-BP-008.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-BP-008');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BP-009', 'Red Lipstick', 'Classic red lipstick with a smooth, rich color.', (SELECT id FROM categories WHERE name = 'Beauty and Personal Care'), 9.99, 8.99, 'Red', 47, 4.2, '/images/catalog/NC-BP-009.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-BP-009');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BP-010', 'Red Nail Polish', 'Glossy red nail polish for a clean, lasting finish.', (SELECT id FROM categories WHERE name = 'Beauty and Personal Care'), 7.99, NULL, 'Red', 58, 4.1, '/images/catalog/NC-BP-010.webp'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = 'NC-BP-010');
