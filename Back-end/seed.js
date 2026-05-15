const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const products = [
  // ── ELECTRONICS ──
  { name: "Wireless Headphones", price: 79.99, category: "Electronics", stock: 20, image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&h=300&fit=crop", description: "Premium sound quality wireless headphones with active noise cancellation and 30-hour battery life." },
  { name: "Smartwatch Pro", price: 199.99, category: "Electronics", stock: 15, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop", description: "Feature-packed smartwatch with health tracking, built-in GPS and stunning AMOLED display." },
  { name: "Gaming Headset RGB", price: 89.99, category: "Electronics", stock: 15, image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=300&h=300&fit=crop", description: "RGB gaming headset with 7.1 surround sound and noise-cancelling microphone." },
  { name: "Bluetooth Speaker", price: 49.99, category: "Electronics", stock: 30, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop", description: "Portable waterproof Bluetooth speaker with 360-degree sound and 12-hour playtime." },
  { name: "Noise Cancelling Earbuds", price: 129.99, category: "Electronics", stock: 25, image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=300&h=300&fit=crop", description: "True wireless earbuds with active noise cancellation and wireless charging case." },
  { name: "Mechanical Keyboard", price: 109.99, category: "Electronics", stock: 20, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop", description: "RGB mechanical keyboard with tactile switches and aluminum frame." },
  { name: "Wireless Mouse", price: 39.99, category: "Electronics", stock: 35, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop", description: "Ergonomic wireless mouse with precision tracking and 18-month battery life." },
  { name: "Smart TV 55 inch", price: 599.99, category: "Electronics", stock: 8, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f4834c?w=300&h=300&fit=crop", description: "4K Ultra HD Smart TV with HDR, built-in streaming apps and voice control." },

  // ── LAPTOPS ──
  { name: "Dell XPS 15", price: 1299.99, category: "Laptops", stock: 10, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=300&fit=crop", description: "Powerful 15-inch laptop with Intel Core i7, 16GB RAM and 512GB SSD." },
  { name: "MacBook Air M2", price: 1099.99, category: "Laptops", stock: 8, image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300&h=300&fit=crop", description: "Ultra-thin MacBook with Apple M2 chip and all-day battery life." },
  { name: "Lenovo ThinkPad X1", price: 999.99, category: "Laptops", stock: 12, image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=300&h=300&fit=crop", description: "Business laptop with military-grade durability and fast NVMe SSD." },
  { name: "HP Spectre x360", price: 1199.99, category: "Laptops", stock: 7, image: "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=300&h=300&fit=crop", description: "Premium 2-in-1 convertible laptop with OLED display and Intel Evo platform." },
  { name: "Asus ROG Gaming Laptop", price: 1499.99, category: "Laptops", stock: 6, image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300&h=300&fit=crop", description: "High-performance gaming laptop with RTX 4060, 144Hz display and 32GB RAM." },
  { name: "Acer Aspire 5", price: 549.99, category: "Laptops", stock: 15, image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=300&h=300&fit=crop", description: "Budget-friendly laptop with AMD Ryzen 5, 8GB RAM and Full HD display." },

  // ── CAMERAS ──
  { name: "Canon EOS R50", price: 679.99, category: "Cameras", stock: 7, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=300&fit=crop", description: "Compact mirrorless camera perfect for beginners and content creators." },
  { name: "GoPro HERO11", price: 399.99, category: "Cameras", stock: 18, image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300&h=300&fit=crop", description: "Waterproof action camera with 5.3K video and HyperSmooth stabilization." },
  { name: "Sony Alpha A7", price: 1499.99, category: "Cameras", stock: 5, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&h=300&fit=crop", description: "Full-frame mirrorless camera with 33MP sensor and professional 4K video." },
  { name: "Nikon Z50 Mirrorless", price: 849.99, category: "Cameras", stock: 9, image: "https://images.unsplash.com/photo-1607462109225-6b64ae2dd3cb?w=300&h=300&fit=crop", description: "Compact mirrorless camera with 20.9MP DX sensor and 4K video recording." },
  { name: "DJI Osmo Pocket 3", price: 519.99, category: "Cameras", stock: 11, image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=300&h=300&fit=crop", description: "Pocket-sized 3-axis stabilized camera with 4K/120fps video recording." },
  { name: "Polaroid Now Camera", price: 119.99, category: "Cameras", stock: 20, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&h=300&fit=crop", description: "Instant film camera with autofocus and built-in flash for fun photography." },

  // ── PHONES ──
  { name: "Samsung Galaxy S24", price: 899.99, category: "Phones", stock: 25, image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=300&h=300&fit=crop", description: "Flagship Android phone with 200MP camera and AI-powered features." },
  { name: "iPhone 15 Pro", price: 999.99, category: "Phones", stock: 20, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop", description: "Apple's latest Pro model with titanium design and A17 Pro chip." },
  { name: "Huawei P50 Pro", price: 749.99, category: "Phones", stock: 14, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=300&fit=crop", description: "Leica co-engineered dual-matrix camera with stunning curved OLED display." },
  { name: "Google Pixel 8", price: 699.99, category: "Phones", stock: 18, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&h=300&fit=crop", description: "Google's flagship phone with advanced AI camera features and 7 years of updates." },
  { name: "OnePlus 12", price: 799.99, category: "Phones", stock: 16, image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=300&h=300&fit=crop", description: "Premium Android phone with Snapdragon 8 Gen 3 and 100W fast charging." },
  { name: "Xiaomi 14 Pro", price: 649.99, category: "Phones", stock: 22, image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=300&h=300&fit=crop", description: "Flagship Xiaomi phone with Leica optics and 120W HyperCharge technology." },

  // ── CLOTHING ──
  { name: "Slim Fit T-Shirt", price: 19.99, category: "Clothing", stock: 50, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop", description: "Premium cotton slim fit t-shirt available in multiple colors and sizes." },
  { name: "Linen Resort Shirt", price: 34.99, category: "Clothing", stock: 30, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop", description: "Breathable linen shirt perfect for summer outings and beach vacations." },
  { name: "Classic Denim Jeans", price: 59.99, category: "Clothing", stock: 40, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop", description: "Classic straight-fit denim jeans with stretch fabric for all-day comfort." },
  { name: "Hooded Sweatshirt", price: 44.99, category: "Clothing", stock: 35, image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=300&h=300&fit=crop", description: "Cozy fleece-lined hoodie with kangaroo pocket and adjustable drawstring." },
  { name: "Women Summer Dress", price: 39.99, category: "Clothing", stock: 28, image: "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=300&h=300&fit=crop", description: "Floral summer dress with V-neck, midi length and light breathable fabric." },
  { name: "Men Formal Blazer", price: 89.99, category: "Clothing", stock: 18, image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=300&h=300&fit=crop", description: "Slim-fit formal blazer with single button closure and inner pocket." },
  { name: "Winter Puffer Jacket", price: 99.99, category: "Clothing", stock: 22, image: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=300&h=300&fit=crop", description: "Warm puffer jacket with water-resistant shell and synthetic insulation." },
  { name: "Casual Polo Shirt", price: 29.99, category: "Clothing", stock: 45, image: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=300&h=300&fit=crop", description: "Classic polo shirt in soft pique cotton with ribbed collar and cuffs." },

  // ── ACCESSORIES ──
  { name: "Leather Wallet", price: 29.99, category: "Accessories", stock: 40, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=300&h=300&fit=crop", description: "Genuine leather bifold wallet with RFID blocking and multiple card slots." },
  { name: "Travel Backpack 30L", price: 59.99, category: "Accessories", stock: 22, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop", description: "Durable 30L travel backpack with padded laptop compartment and USB charging port." },
  { name: "Aviator Sunglasses", price: 24.99, category: "Accessories", stock: 50, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop", description: "Classic aviator sunglasses with UV400 polarized lenses and metal frame." },
  { name: "Leather Belt", price: 19.99, category: "Accessories", stock: 60, image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=300&h=300&fit=crop", description: "Genuine leather dress belt with polished buckle available in multiple sizes." },
  { name: "Canvas Tote Bag", price: 14.99, category: "Accessories", stock: 70, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=300&h=300&fit=crop", description: "Eco-friendly canvas tote bag with inner pocket and reinforced handles." },
  { name: "Crossbody Shoulder Bag", price: 44.99, category: "Accessories", stock: 25, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=300&fit=crop", description: "Stylish crossbody bag with adjustable strap and multiple compartments." },
  { name: "Baseball Cap", price: 19.99, category: "Accessories", stock: 55, image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300&h=300&fit=crop", description: "Adjustable cotton baseball cap with embroidered logo and curved brim." },
  { name: "Luxury Watch Silver", price: 149.99, category: "Accessories", stock: 12, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&h=300&fit=crop", description: "Elegant silver watch with stainless steel case and genuine leather strap." },

  // ── SPORTS ──
  { name: "Yoga Mat Non-Slip", price: 24.99, category: "Sports", stock: 35, image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=300&h=300&fit=crop", description: "Non-slip 6mm yoga mat with alignment lines, carrying strap and sweat-resistant surface." },
  { name: "Insulated Water Bottle", price: 14.99, category: "Sports", stock: 60, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop", description: "Stainless steel insulated bottle keeps drinks cold 24 hours and hot 12 hours." },
  { name: "Running Shoes Men", price: 89.99, category: "Sports", stock: 30, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop", description: "Lightweight running shoes with responsive cushioning and breathable mesh upper." },
  { name: "Resistance Bands Set", price: 19.99, category: "Sports", stock: 50, image: "https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=300&h=300&fit=crop", description: "Set of 5 resistance bands with different tension levels for full-body workouts." },
  { name: "Adjustable Dumbbell Set", price: 129.99, category: "Sports", stock: 15, image: "https://images.unsplash.com/photo-1590487988256-9ed24133863e?w=300&h=300&fit=crop", description: "Adjustable dumbbell set from 5 to 52.5 lbs replacing 15 sets of weights." },
  { name: "Jump Rope Speed", price: 12.99, category: "Sports", stock: 80, image: "https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=300&h=300&fit=crop", description: "Speed jump rope with ball-bearing handles and adjustable cable length." },
  { name: "Foam Roller", price: 29.99, category: "Sports", stock: 40, image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=300&h=300&fit=crop", description: "High-density foam roller for muscle recovery, deep tissue massage and stretching." },
  { name: "Sports Gym Bag", price: 39.99, category: "Sports", stock: 25, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop", description: "Large gym bag with wet/dry separation, shoe compartment and water bottle pocket." },
  { name: "Cycling Helmet", price: 49.99, category: "Sports", stock: 20, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop", description: "Lightweight cycling helmet with aerodynamic design and adjustable fit system." },
  { name: "Tennis Racket Pro", price: 79.99, category: "Sports", stock: 18, image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop", description: "Professional tennis racket with graphite frame and pre-strung for immediate play." },

  // ── HOME ──
  { name: "Soft Lounge Chair", price: 299.99, category: "Home", stock: 8, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop", description: "Comfortable lounge chair with premium fabric upholstery and solid wooden legs." },
  { name: "3-Seater Sofa", price: 599.99, category: "Home", stock: 5, image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=300&h=300&fit=crop", description: "Modern 3-seater sofa with soft cushions, durable frame and easy-clean fabric." },
  { name: "Kitchen Dish Set 12pc", price: 49.99, category: "Home", stock: 20, image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=300&h=300&fit=crop", description: "Complete 12-piece kitchen dish set with plates, bowls and serving dishes." },
  { name: "Stand Mixer Pro", price: 199.99, category: "Home", stock: 12, image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=300&h=300&fit=crop", description: "Professional stand mixer with 10 speed settings, 5-quart bowl and multiple attachments." },
  { name: "Coffee Maker Deluxe", price: 89.99, category: "Home", stock: 18, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop", description: "Programmable coffee maker with built-in grinder, thermal carafe and auto-brew timer." },
  { name: "Electric Kettle 1.7L", price: 39.99, category: "Home", stock: 25, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop", description: "Fast-boil electric kettle with temperature control and keep-warm function." },
  { name: "High Speed Blender", price: 79.99, category: "Home", stock: 15, image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=300&h=300&fit=crop", description: "High-speed blender for smoothies, soups and food processing with self-cleaning mode." },
  { name: "Air Fryer 5.5L", price: 89.99, category: "Home", stock: 14, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=300&h=300&fit=crop", description: "Large 5.5L air fryer with digital display, 8 cooking presets and dishwasher-safe basket." },
  { name: "Microwave Oven 25L", price: 119.99, category: "Home", stock: 10, image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=300&h=300&fit=crop", description: "25L digital microwave with grill function, 5 power levels and child safety lock." },
  { name: "Bedside Table Lamp", price: 34.99, category: "Home", stock: 30, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&h=300&fit=crop", description: "Modern LED bedside lamp with touch dimmer, USB charging port and warm white light." },
  { name: "Non-Stick Cookware Set", price: 79.99, category: "Home", stock: 16, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop", description: "10-piece non-stick cookware set with granite coating and heat-resistant handles." },
  { name: "Throw Pillow Set", price: 29.99, category: "Home", stock: 40, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop", description: "Set of 4 decorative throw pillows with removable washable covers in modern designs." },
  { name: "Wooden Bookshelf 5-Tier", price: 149.99, category: "Home", stock: 7, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&h=300&fit=crop", description: "Sturdy 5-tier wooden bookshelf with open design and anti-tip wall mounting hardware." },
  { name: "Toaster 4-Slice", price: 44.99, category: "Home", stock: 22, image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=300&h=300&fit=crop", description: "Stainless steel 4-slice toaster with 7 browning settings and wide slots for thick bread." },
  { name: "Robot Vacuum Cleaner", price: 249.99, category: "Home", stock: 9, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop", description: "Smart robot vacuum with mapping technology, auto-recharge and app control." },
  { name: "Dining Table Set", price: 449.99, category: "Home", stock: 4, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop", description: "Modern 4-seater dining table set with solid wood top and upholstered chairs." },
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log(`✅ Database seeded with ${products.length} products across all categories!`);
    process.exit();
  })
  .catch(err => { console.log(err); process.exit(1); });