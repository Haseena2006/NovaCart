-- NovaCart Production Sample Data Seed (Safe & Idempotent)
-- ProductCatalogMigration applies catalog-expansion.sql idempotently at application startup.
USE novacart_db;

-- Categories (10 Target Categories)
INSERT INTO categories (name, description, image_url)
SELECT 'Electronics', 'High-fidelity audio, precision cameras, and premium entertainment gear.', '/images/cat-electronics.jpg'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Electronics');
INSERT INTO categories (name, description, image_url)
SELECT 'Mobiles and Accessories', 'Flagship smartphones, protective cases, and high-speed wireless chargers.', '/images/cat-mobiles.jpg'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Mobiles and Accessories');
INSERT INTO categories (name, description, image_url)
SELECT 'Laptops', 'Ultra-thin workstations, creative laptops, and performance notebooks.', '/images/cat-laptops.jpg'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Laptops');
INSERT INTO categories (name, description, image_url)
SELECT 'Fashion – Men', 'Tailored overcoats, breathable cotton apparel, and modern menswear essentials.', '/images/cat-fashion-men.jpg'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Fashion – Men');
INSERT INTO categories (name, description, image_url)
SELECT 'Fashion – Women', 'Contemporary silhouettes, luxury dresses, and everyday refined fashion.', '/images/cat-fashion-women.jpg'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Fashion – Women');
INSERT INTO categories (name, description, image_url)
SELECT 'Shoes', 'Handcrafted leather boots, responsive running sneakers, and designer footwear.', '/images/cat-shoes.jpg'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Shoes');
INSERT INTO categories (name, description, image_url)
SELECT 'Watches', 'Horological automatic timepieces, chronograph watches, and smart fitness bands.', '/images/cat-watches.jpg'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Watches');
INSERT INTO categories (name, description, image_url)
SELECT 'Bags', 'Full-grain leather office totes, commuter backpacks, and weekend duffels.', '/images/cat-bags.jpg'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Bags');
INSERT INTO categories (name, description, image_url)
SELECT 'Home and Kitchen', 'Artisan espresso machines, ambient diffusers, and chef-grade cookware.', '/images/cat-kitchen.jpg'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Home and Kitchen');
INSERT INTO categories (name, description, image_url)
SELECT 'Beauty and Personal Care', 'Clean dermatological serums, nourishing botanicals, and daily self-care.', '/images/cat-beauty.jpg'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Beauty and Personal Care');

-- Products (50 Realistic Curated Products)
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-EL-001', 'Sony WH-1000XM5 Wireless Headphones', 'Brand: Sony | SKU: NC-EL-001. Industry-leading noise canceling with two processors and eight microphones for unprecedented sound purity and crystal-clear hands-free calling.',
       (SELECT id FROM categories WHERE name = 'Electronics'), 399.00, 349.00, 'Silver', 35, 4.90,
       '/images/prod-headphones.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Sony WH-1000XM5 Wireless Headphones' OR sku = 'NC-EL-001');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-EL-002', 'Bose SoundLink Revolve+ II Bluetooth Speaker', 'Brand: Bose | SKU: NC-EL-002. True 360-degree wireless acoustic coverage engineered for deep, jaw-dropping immersive sound with water-resistant aluminum construction.',
       (SELECT id FROM categories WHERE name = 'Electronics'), 329.00, 289.00, 'Triple Black', 42, 4.80,
       '/images/prod-speaker.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Bose SoundLink Revolve+ II Bluetooth Speaker' OR sku = 'NC-EL-002');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-EL-003', 'Fujifilm X-T5 Mirrorless Camera Body', 'Brand: Fujifilm | SKU: NC-EL-003. 40.2 megapixel X-Trans CMOS 5 HR sensor with 5-axis in-body image stabilization in a timeless, compact retro-dial camera body.',
       (SELECT id FROM categories WHERE name = 'Electronics'), 1699.00, 1549.00, 'Classic Black', 14, 4.90,
       '/images/prod-camera.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Fujifilm X-T5 Mirrorless Camera Body' OR sku = 'NC-EL-003');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-EL-004', 'Apple AirPods Pro (2nd Gen, USB-C)', 'Brand: Apple | SKU: NC-EL-004. Active Noise Cancellation up to 2x more effective, Adaptive Audio, and Personalized Spatial Audio with dynamic head tracking.',
       (SELECT id FROM categories WHERE name = 'Electronics'), 249.00, 199.00, 'Gloss White', 60, 4.90,
       '/images/prod-earbuds.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Apple AirPods Pro (2nd Gen, USB-C)' OR sku = 'NC-EL-004');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-EL-005', 'Marshall Stanmore III Bluetooth Home Speaker', 'Brand: Marshall | SKU: NC-EL-005. Legendary rock-and-roll vintage styling equipped with an expansive soundstage, angled tweeters, and custom brass control dials.',
       (SELECT id FROM categories WHERE name = 'Electronics'), 379.00, NULL, 'Vintage Cream', 25, 4.70,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Marshall Stanmore III Bluetooth Home Speaker' OR sku = 'NC-EL-005');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-MO-001', 'Apple iPhone 15 Pro Max 256GB', 'Brand: Apple | SKU: NC-MO-001. Forged in aerospace-grade titanium with the groundbreaking A17 Pro chip, custom Action button, and 5x optical telephoto camera system.',
       (SELECT id FROM categories WHERE name = 'Mobiles and Accessories'), 1199.00, 1099.00, 'Natural Titanium', 30, 4.90,
       '/images/prod-phone.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Apple iPhone 15 Pro Max 256GB' OR sku = 'NC-MO-001');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-MO-002', 'Samsung Galaxy S24 Ultra AI Smartphone', 'Brand: Samsung | SKU: NC-MO-002. Titanium exterior with integrated S Pen, Snapdragon 8 Gen 3 computing, and revolutionary Galaxy AI translation and photo editing.',
       (SELECT id FROM categories WHERE name = 'Mobiles and Accessories'), 1299.00, 1149.00, 'Titanium Gray', 22, 4.80,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Samsung Galaxy S24 Ultra AI Smartphone' OR sku = 'NC-MO-002');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-MO-003', 'Anker MagGo 3-in-1 Foldable Charging Station', 'Brand: Anker | SKU: NC-MO-003. Ultra-compact 15W Qi2 certified high-speed wireless charging dock for iPhone, Apple Watch Ultra, and wireless earbuds simultaneously.',
       (SELECT id FROM categories WHERE name = 'Mobiles and Accessories'), 109.00, 89.00, 'Charcoal Black', 55, 4.70,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Anker MagGo 3-in-1 Foldable Charging Station' OR sku = 'NC-MO-003');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-MO-004', 'Nomad Horween Leather Case for iPhone', 'Brand: Nomad | SKU: NC-MO-004. Crafted with vegetable-tanned Horween leather from Chicago that develops a rich, distinctive patina with aluminum buttons and MagSafe support.',
       (SELECT id FROM categories WHERE name = 'Mobiles and Accessories'), 69.00, 55.00, 'Rustic Brown', 48, 4.80,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Nomad Horween Leather Case for iPhone' OR sku = 'NC-MO-004');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-MO-005', 'Belkin BoostCharge Pro Magnetic Power Bank', 'Brand: Belkin | SKU: NC-MO-005. Slim 5,000mAh magnetic portable power bank with integrated kickstand for hands-free video viewing during rapid pass-through charging.',
       (SELECT id FROM categories WHERE name = 'Mobiles and Accessories'), 59.00, NULL, 'Matte White', 40, 4.60,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Belkin BoostCharge Pro Magnetic Power Bank' OR sku = 'NC-MO-005');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-LP-001', 'Apple MacBook Pro 16-inch M3 Max', 'Brand: Apple | SKU: NC-LP-001. Pro performance beast with 16-core CPU, 40-core GPU, Liquid Retina XDR display, and up to 22 hours of battery efficiency for creative workflows.',
       (SELECT id FROM categories WHERE name = 'Laptops'), 3499.00, 3199.00, 'Space Black', 18, 5.00,
       '/images/prod-laptop.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Apple MacBook Pro 16-inch M3 Max' OR sku = 'NC-LP-001');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-LP-002', 'Dell XPS 15 OLED InfinityEdge Laptop', 'Brand: Dell | SKU: NC-LP-002. High-performance CNC machined aluminum laptop with 3.5K OLED touchscreen display, Intel Core i9 processor, and dedicated NVIDIA GeForce RTX graphics.',
       (SELECT id FROM categories WHERE name = 'Laptops'), 2299.00, 1999.00, 'Platinum Silver', 16, 4.70,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Dell XPS 15 OLED InfinityEdge Laptop' OR sku = 'NC-LP-002');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-LP-003', 'Lenovo ThinkPad X1 Carbon Gen 11', 'Brand: Lenovo | SKU: NC-LP-003. Ultralight carbon-fiber business laptop meeting MIL-STD durability with legendary ergonomic keyboard and privacy webcam shutter.',
       (SELECT id FROM categories WHERE name = 'Laptops'), 1899.00, 1649.00, 'Deep Black', 25, 4.80,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Lenovo ThinkPad X1 Carbon Gen 11' OR sku = 'NC-LP-003');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-LP-004', 'ASUS ROG Zephyrus G14 Gaming Ultrabook', 'Brand: ASUS | SKU: NC-LP-004. Compact 14-inch powerhouse featuring AMD Ryzen 9 processor, AniMe Matrix customizable lid, and 120Hz ROG Nebula HDR display.',
       (SELECT id FROM categories WHERE name = 'Laptops'), 1799.00, 1599.00, 'Eclipse Gray', 19, 4.80,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'ASUS ROG Zephyrus G14 Gaming Ultrabook' OR sku = 'NC-LP-004');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-LP-005', 'Apple MacBook Air 15-inch M3', 'Brand: Apple | SKU: NC-LP-005. Incredibly thin fanless design with expansive 15.3-inch Liquid Retina display, MagSafe charging, and silent all-day stamina.',
       (SELECT id FROM categories WHERE name = 'Laptops'), 1299.00, 1199.00, 'Midnight Navy', 35, 4.90,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Apple MacBook Air 15-inch M3' OR sku = 'NC-LP-005');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FM-001', 'Barbour Ashby Waxed Weatherproof Jacket', 'Brand: Barbour | SKU: NC-FM-001. Iconic British silhouette tailored in signature Sylkoil waxed cotton with corduroy collar, tartan lining, and windproof storm fly front.',
       (SELECT id FROM categories WHERE name = 'Fashion – Men'), 415.00, 365.00, 'Olive Green', 28, 4.90,
       '/images/prod-jacket.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Barbour Ashby Waxed Weatherproof Jacket' OR sku = 'NC-FM-001');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FM-002', 'Brunello Cucinelli Cashmere Knit Sweater', 'Brand: Brunello Cucinelli | SKU: NC-FM-002. Pure Italian featherlight cashmere crafted with artisanal ribbed trims, offering unmatched softness, warmth, and timeless quiet luxury.',
       (SELECT id FROM categories WHERE name = 'Fashion – Men'), 1250.00, 995.00, 'Heather Grey', 12, 4.90,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Brunello Cucinelli Cashmere Knit Sweater' OR sku = 'NC-FM-002');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FM-003', 'Sunspel Riviera Supima Cotton Polo', 'Brand: Sunspel | SKU: NC-FM-003. Tailored for Daniel Craig in Casino Royale, woven in England from breathable Supima cotton mesh for cool Mediterranean comfort.',
       (SELECT id FROM categories WHERE name = 'Fashion – Men'), 165.00, 135.00, 'Navy Blue', 50, 4.80,
       '/images/prod-shirt.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Sunspel Riviera Supima Cotton Polo' OR sku = 'NC-FM-003');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FM-004', 'Schott NYC Classic Leather Biker Jacket', 'Brand: Schott NYC | SKU: NC-FM-004. Handcrafted American full-grain heavyweight steerhide featuring asymmetrical brass zipper, snap-down lapels, and quilted insulating lining.',
       (SELECT id FROM categories WHERE name = 'Fashion – Men'), 980.00, NULL, 'Onyx Black', 15, 5.00,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Schott NYC Classic Leather Biker Jacket' OR sku = 'NC-FM-004');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FM-005', 'Acne Studios Tailored Chino Trousers', 'Brand: Acne Studios | SKU: NC-FM-005. Straight-leg Scandinavian tailored trousers woven from dense organic cotton twill with neat pressed front creases.',
       (SELECT id FROM categories WHERE name = 'Fashion – Men'), 310.00, 248.00, 'Warm Sand', 34, 4.70,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Acne Studios Tailored Chino Trousers' OR sku = 'NC-FM-005');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FW-001', 'Totême Signature Wool Cashmere Coat', 'Brand: Totême | SKU: NC-FW-001. Scandi luxury outerwear with an oversized drape, shawl collar, and blanket-stitched embroidery along the edges.',
       (SELECT id FROM categories WHERE name = 'Fashion – Women'), 1150.00, 980.00, 'Camel Beige', 16, 4.90,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Totême Signature Wool Cashmere Coat' OR sku = 'NC-FW-001');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FW-002', 'Reformation Evelyn Silk Charmeuse Dress', 'Brand: Reformation | SKU: NC-FW-002. Sustainably sourced 100% mulberry silk maxi gown with a delicate cowl neckline, open back, and sweeping bias-cut drape.',
       (SELECT id FROM categories WHERE name = 'Fashion – Women'), 348.00, 288.00, 'Emerald Green', 24, 4.80,
       '/images/prod-dress.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Reformation Evelyn Silk Charmeuse Dress' OR sku = 'NC-FW-002');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FW-003', 'Anine Bing Classic Quinn Cashmere Blazer', 'Brand: Anine Bing | SKU: NC-FW-003. Relaxed menswear-inspired double-breasted tailoring cut from luxury brushed Italian wool blend with horn buttons.',
       (SELECT id FROM categories WHERE name = 'Fashion – Women'), 550.00, NULL, 'Charcoal Herringbone', 20, 4.80,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Anine Bing Classic Quinn Cashmere Blazer' OR sku = 'NC-FW-003');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FW-004', 'Sézane Gaspard Iconic Fluffy Knit Jumper', 'Brand: Sézane | SKU: NC-FW-004. Parisian soft alpaca and kid mohair cardigan featuring reversible mother-of-pearl buttons for versatile wear front or back.',
       (SELECT id FROM categories WHERE name = 'Fashion – Women'), 145.00, 120.00, 'Soft Ivory', 45, 4.70,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Sézane Gaspard Iconic Fluffy Knit Jumper' OR sku = 'NC-FW-004');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-FW-005', 'Citizens of Humanity Isola Cropped Bootcut Jeans', 'Brand: Citizens of Humanity | SKU: NC-FW-005. High-rise premium Japanese denim featuring subtle stretch, vintage stone-washed fade, and clean raw-edge hems.',
       (SELECT id FROM categories WHERE name = 'Fashion – Women'), 238.00, 190.00, 'Vintage Blue', 38, 4.60,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Citizens of Humanity Isola Cropped Bootcut Jeans' OR sku = 'NC-FW-005');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-SH-001', 'Common Projects Original Achilles Low', 'Brand: Common Projects | SKU: NC-SH-001. Minimalist sneaker handcrafted in Italy from supple Nappa calfskin leather, finished with the iconic gold-stamped serial number code.',
       (SELECT id FROM categories WHERE name = 'Shoes'), 440.00, 385.00, 'Pure White', 30, 4.90,
       '/images/prod-sneakers.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Common Projects Original Achilles Low' OR sku = 'NC-SH-001');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-SH-002', 'Red Wing Heritage Iron Ranger 8111 Boots', 'Brand: Red Wing | SKU: NC-SH-002. Rugged American craftsmanship built with Amber Harness oil-tanned leather, Goodyear welt construction, and Vibram 430 mini-lug outsole.',
       (SELECT id FROM categories WHERE name = 'Shoes'), 349.00, NULL, 'Amber Brown', 22, 4.90,
       '/images/prod-boots.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Red Wing Heritage Iron Ranger 8111 Boots' OR sku = 'NC-SH-002');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-SH-003', 'Nike Air Max 270 Lifestyle Sneaker', 'Brand: Nike | SKU: NC-SH-003. Nike''s biggest heel Air unit provides super-soft bounce with lightweight breathable mesh upper and dual-density foam cushioning.',
       (SELECT id FROM categories WHERE name = 'Shoes'), 160.00, 128.00, 'Triple Red / Black', 50, 4.70,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Nike Air Max 270 Lifestyle Sneaker' OR sku = 'NC-SH-003');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-SH-004', 'Birkenstock Boston Oiled Leather Clogs', 'Brand: Birkenstock | SKU: NC-SH-004. Timeless slip-on silhouette with anatomically shaped cork-latex footbed and thick, oiled nubuck leather upper for year-round ease.',
       (SELECT id FROM categories WHERE name = 'Shoes'), 170.00, 145.00, 'Habana Brown', 40, 4.80,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Birkenstock Boston Oiled Leather Clogs' OR sku = 'NC-SH-004');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-SH-005', 'On Running Cloudmonster Max Cushion Runners', 'Brand: On Running | SKU: NC-SH-005. Swiss-engineered colossal CloudTec cushioning combined with an explosive Speedboard rocker for effortless energy return on asphalt.',
       (SELECT id FROM categories WHERE name = 'Shoes'), 170.00, NULL, 'All Black', 35, 4.80,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'On Running Cloudmonster Max Cushion Runners' OR sku = 'NC-SH-005');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-WA-001', 'Omega Seamaster Diver 300M Co-Axial', 'Brand: Omega | SKU: NC-WA-001. Iconic Swiss dive timepiece featuring ceramic laser-engraved wave dial, helium escape valve, and METAS Master Chronometer certified movement.',
       (SELECT id FROM categories WHERE name = 'Watches'), 5600.00, 5100.00, 'Deep Blue / Steel', 8, 5.00,
       '/images/prod-watch.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Omega Seamaster Diver 300M Co-Axial' OR sku = 'NC-WA-001');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-WA-002', 'TAG Heuer Carrera Automatic Chronograph', 'Brand: TAG Heuer | SKU: NC-WA-002. Motorsport legacy watch with Calibre 16 automatic movement, sapphire crystal back, and perforated black racing leather strap.',
       (SELECT id FROM categories WHERE name = 'Watches'), 4200.00, 3850.00, 'Anthracite Sunray', 10, 4.80,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'TAG Heuer Carrera Automatic Chronograph' OR sku = 'NC-WA-002');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-WA-003', 'Seiko Prospex Alpinist Automatic Watch', 'Brand: Seiko | SKU: NC-WA-003. Adventure timepiece featuring sunburst green dial, rotating inner compass ring, gold indices, and dependable 70-hour 6R35 movement.',
       (SELECT id FROM categories WHERE name = 'Watches'), 725.00, 625.00, 'Forest Green', 26, 4.80,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Seiko Prospex Alpinist Automatic Watch' OR sku = 'NC-WA-003');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-WA-004', 'Apple Watch Ultra 2 GPS + Cellular 49mm', 'Brand: Apple | SKU: NC-WA-004. Rugged titanium adventure smartwatch with 3000-nit retina display, dual-frequency precision GPS, and 36-hour multi-day battery endurance.',
       (SELECT id FROM categories WHERE name = 'Watches'), 799.00, 729.00, 'Natural Titanium', 35, 4.90,
       '/images/prod-smartwatch.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Apple Watch Ultra 2 GPS + Cellular 49mm' OR sku = 'NC-WA-004');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-WA-005', 'Tissot PRX Powermatic 80 Integrated Bracelet', 'Brand: Tissot | SKU: NC-WA-005. 1970s retro integrated steel bracelet luxury with 80-hour power reserve, Nivachron anti-magnetic hairspring, and waffle tapisserie dial.',
       (SELECT id FROM categories WHERE name = 'Watches'), 675.00, 595.00, 'Ice Blue Dial', 32, 4.90,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Tissot PRX Powermatic 80 Integrated Bracelet' OR sku = 'NC-WA-005');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BG-001', 'Rimowa Classic Cabin Aluminum Suitcase', 'Brand: Rimowa | SKU: NC-BG-001. High-end German anodized aluminum luggage with riveted corners, TSA combination locks, and smooth ball-bearing Multiwheel system.',
       (SELECT id FROM categories WHERE name = 'Bags'), 1450.00, 1320.00, 'Silver Metallic', 14, 4.90,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Rimowa Classic Cabin Aluminum Suitcase' OR sku = 'NC-BG-001');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BG-002', 'Bellroy Tokyo Workpack Commuter Backpack', 'Brand: Bellroy | SKU: NC-BG-002. Clean structured aesthetic woven from recycled water-resistant nylon with dual-section laptop padding and internal water bottle pockets.',
       (SELECT id FROM categories WHERE name = 'Bags'), 199.00, 169.00, 'Ranger Green', 42, 4.70,
       '/images/prod-bag.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Bellroy Tokyo Workpack Commuter Backpack' OR sku = 'NC-BG-002');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BG-003', 'Bleu de Chauffe Postman Leather Messenger', 'Brand: Bleu de Chauffe | SKU: NC-BG-003. Handcrafted in France from vegetable-tanned leather, each bag signed and dated by the single artisan who assembled it.',
       (SELECT id FROM categories WHERE name = 'Bags'), 640.00, NULL, 'Cuba Libre Tan', 18, 5.00,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Bleu de Chauffe Postman Leather Messenger' OR sku = 'NC-BG-003');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BG-004', 'Cuyana Classic Easy Italian Leather Tote', 'Brand: Cuyana | SKU: NC-BG-004. Minimalist lightweight unstructured carry-all crafted in Italy from certified sustainable pebbled leather with interior tie closure.',
       (SELECT id FROM categories WHERE name = 'Bags'), 268.00, 228.00, 'Cappuccino Brown', 36, 4.80,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Cuyana Classic Easy Italian Leather Tote' OR sku = 'NC-BG-004');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BG-005', 'Filson Rugged Twill 48-Hour Duffle Bag', 'Brand: Filson | SKU: NC-BG-005. Industrial-strength water-repellent rugged twill trimmed with bridle leather straps, engineered for lifelong global expedition travel.',
       (SELECT id FROM categories WHERE name = 'Bags'), 550.00, 495.00, 'Otter Green', 20, 4.90,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Filson Rugged Twill 48-Hour Duffle Bag' OR sku = 'NC-BG-005');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-HK-001', 'Breville Barista Touch Impress Espresso Machine', 'Brand: Breville | SKU: NC-HK-001. Automated touchscreen third-wave specialty coffee machine with assisted tamping, microfoam milk texturing, and ThermoJet 3-second heat up.',
       (SELECT id FROM categories WHERE name = 'Home and Kitchen'), 1499.00, 1299.00, 'Brushed Stainless Steel', 16, 4.90,
       '/images/prod-coffee.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Breville Barista Touch Impress Espresso Machine' OR sku = 'NC-HK-001');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-HK-002', 'Le Creuset Enameled Cast Iron Round Dutch Oven', 'Brand: Le Creuset | SKU: NC-HK-002. Hand-inspected French culinary centerpiece offering superior heat retention and uniform distribution for slow braises, soups, and artisan breads.',
       (SELECT id FROM categories WHERE name = 'Home and Kitchen'), 420.00, 360.00, 'Cerise Red', 28, 5.00,
       '/images/prod-cookware.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Le Creuset Enameled Cast Iron Round Dutch Oven' OR sku = 'NC-HK-002');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-HK-003', 'Dyson Purifier Hot+Cool Formaldehyde HP09', 'Brand: Dyson | SKU: NC-HK-003. Advanced air filtration that automatically senses and destroys formaldehyde while circulating purified heated or cooling airflow.',
       (SELECT id FROM categories WHERE name = 'Home and Kitchen'), 769.00, 689.00, 'White / Gold', 20, 4.80,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Dyson Purifier Hot+Cool Formaldehyde HP09' OR sku = 'NC-HK-003');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-HK-004', 'Miyabi Artisan 8-inch Chef''s Gyutoh Knife', 'Brand: Miyabi | SKU: NC-HK-004. Forged in Seki, Japan from micro-carbide powder steel encased in 132 layers of Damascene rose damascus pattern with cocobolo rosewood handle.',
       (SELECT id FROM categories WHERE name = 'Home and Kitchen'), 279.00, 239.00, 'Rosewood', 30, 4.90,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Miyabi Artisan 8-inch Chef''s Gyutoh Knife' OR sku = 'NC-HK-004');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-HK-005', 'Vitruvi Stone Essential Oil Ceramic Diffuser', 'Brand: Vitruvi | SKU: NC-HK-005. Hand-crafted matte ceramic ambient aromatherapy diffuser with ultrasonic oscillation that scents up to 500 sq ft effortlessly.',
       (SELECT id FROM categories WHERE name = 'Home and Kitchen'), 123.00, 98.00, 'Matte White', 50, 4.70,
       '/images/prod-diffuser.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Vitruvi Stone Essential Oil Ceramic Diffuser' OR sku = 'NC-HK-005');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BP-001', 'SkinCeuticals C E Ferulic Antioxidant Serum', 'Brand: SkinCeuticals | SKU: NC-BP-001. Patented triple antioxidant formulation with 15% pure L-ascorbic acid and 1% alpha tocopherol to protect against atmospheric skin aging.',
       (SELECT id FROM categories WHERE name = 'Beauty and Personal Care'), 182.00, 159.00, 'Amber Dropper', 60, 4.90,
       '/images/prod-serum.jpg'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'SkinCeuticals C E Ferulic Antioxidant Serum' OR sku = 'NC-BP-001');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BP-002', 'Dyson Supersonic Nural Intelligent Hair Dryer', 'Brand: Dyson | SKU: NC-BP-002. Network of Nural sensors automatically adjusts heat and airflow to protect scalp health and enhance natural shine without extreme heat damage.',
       (SELECT id FROM categories WHERE name = 'Beauty and Personal Care'), 499.00, 449.00, 'Vinca Blue / Topaz', 25, 4.80,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Dyson Supersonic Nural Intelligent Hair Dryer' OR sku = 'NC-BP-002');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BP-003', 'Augustinus Bader The Rich Botanical Cream', 'Brand: Augustinus Bader | SKU: NC-BP-003. Powered by TFC8 cellular renewal technology to deeply hydrate and visibly reduce environmental skin fatigue and redness.',
       (SELECT id FROM categories WHERE name = 'Beauty and Personal Care'), 290.00, 245.00, 'Royal Blue Flacon', 35, 4.90,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Augustinus Bader The Rich Botanical Cream' OR sku = 'NC-BP-003');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BP-004', 'Maison Francis Kurkdjian Baccarat Rouge 540', 'Brand: Maison Francis Kurkdjian | SKU: NC-BP-004. Luminous and sophisticated eau de parfum laying on the skin like an amber, floral and woody breeze with jasmine facets and cedarwood.',
       (SELECT id FROM categories WHERE name = 'Beauty and Personal Care'), 325.00, NULL, 'Clear Gold', 28, 5.00,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Maison Francis Kurkdjian Baccarat Rouge 540' OR sku = 'NC-BP-004');
INSERT INTO products (sku, name, description, category_id, price, discount_price, color, stock_quantity, rating, image_url)
SELECT 'NC-BP-005', 'Aesop Resurrection Aromatique Hand Wash', 'Brand: Aesop | SKU: NC-BP-005. Gentle botanical formulation containing orange, rosemary, and lavender oils to cleanse hands effectively without drying.',
       (SELECT id FROM categories WHERE name = 'Beauty and Personal Care'), 43.00, 35.00, 'Amber Pump', 80, 4.80,
       NULL
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Aesop Resurrection Aromatique Hand Wash' OR sku = 'NC-BP-005');
