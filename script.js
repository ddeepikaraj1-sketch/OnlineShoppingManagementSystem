const defaultProducts = [
  { id: 1, name: "Nova 5G Smartphone", category: "Mobiles", price: 18999, mrp: 24999, rating: 4.5, stock: 18, badge: "Bestseller", image: "images/nova-5g-smartphone.jpg", description: "Smooth 5G performance, an immersive display and all-day battery life." },
  { id: 2, name: "Pocket 4G Smartphone", category: "Mobiles", price: 7999, mrp: 10999, rating: 4.1, stock: 24, badge: "Value pick", image: "images/pocket-4g-smartphone.jpg", description: "A compact 4G phone with dependable everyday performance." },
  { id: 3, name: "Nova Lite Phone", category: "Mobiles", price: 12999, mrp: 16999, rating: 4.3, stock: 15, badge: "Popular", image: "images/nova-lite-phone.jpg", description: "A lightweight phone with a bright screen and clear camera." },
  { id: 4, name: "Pro Camera Phone", category: "Mobiles", price: 27999, mrp: 34999, rating: 4.7, stock: 9, badge: "New", image: "images/pro-camera-phone.jpg", description: "Advanced camera modes and fast performance for work and play." },
  { id: 5, name: "Budget Smart Phone", category: "Mobiles", price: 5999, mrp: 7499, rating: 3.9, stock: 32, badge: "", image: "images/budget-smart-phone.jpg", description: "Essential smartphone features in a simple, easy-to-use design." },
  { id: 6, name: "Power Max Phone", category: "Mobiles", price: 21999, mrp: 27999, rating: 4.6, stock: 12, badge: "Top rated", image: "images/power-max-phone.jpg", description: "A powerful battery and fast charging for busy days." },

  { id: 7, name: "Classic Linen Shirt", category: "Fashion", price: 1299, mrp: 1999, rating: 4.3, stock: 28, badge: "Trending", image: "images/classic-linen-shirt.jpg", description: "A breathable linen shirt with a relaxed, modern everyday fit." },
  { id: 8, name: "Soft Knit Cardigan", category: "Fashion", price: 1799, mrp: 2499, rating: 4.6, stock: 16, badge: "", image: "images/soft-knit-cardigan.jpg", description: "A soft layering piece with an easy fit and cozy texture." },
  { id: 9, name: "Everyday Cotton T-Shirt", category: "Fashion", price: 699, mrp: 999, rating: 4.2, stock: 40, badge: "Best value", image: "images/everyday-cotton-t-shirt.jpg", description: "Soft cotton comfort for everyday wear in classic colours." },
  { id: 10, name: "Slim Fit Denim Jeans", category: "Fashion", price: 1499, mrp: 2199, rating: 4.4, stock: 21, badge: "Popular", image: "images/slim-fit-denim-jeans.jpg", description: "Comfortable slim-fit jeans with a clean, versatile finish." },
  { id: 11, name: "Casual Summer Dress", category: "Fashion", price: 1899, mrp: 2699, rating: 4.5, stock: 14, badge: "New", image: "images/casual-summer-dress.jpg", description: "A light, flattering dress made for warm-weather outings." },
  { id: 12, name: "Warm Puffer Jacket", category: "Fashion", price: 2499, mrp: 3499, rating: 4.7, stock: 11, badge: "Winter pick", image: "images/warm-puffer-jacket.jpg", description: "A warm, lightweight jacket for chilly commutes and travel." },

  { id: 13, name: "Aura Table Lamp", category: "Home", price: 1099, mrp: 1699, rating: 4.0, stock: 20, badge: "Top rated", image: "images/aura-table-lamp.jpg", description: "A warm ambient table lamp for calm corners and bedside spaces." },
  { id: 14, name: "Cotton Bedding Set", category: "Home", price: 2199, mrp: 3299, rating: 4.5, stock: 13, badge: "Bestseller", image: "images/cotton-bedding-set.jpg", description: "Soft, breathable bedding for comfortable everyday rest." },
  { id: 15, name: "Ceramic Serving Set", category: "Home", price: 1599, mrp: 2299, rating: 4.3, stock: 18, badge: "New", image: "images/ceramic-serving-set.jpg", description: "A coordinated ceramic set for everyday meals and hosting." },
  { id: 16, name: "Wooden Wall Clock", category: "Home", price: 899, mrp: 1299, rating: 4.1, stock: 25, badge: "", image: "images/wooden-wall-clock.jpg", description: "A quiet, minimal wall clock with a natural wooden finish." },
  { id: 17, name: "Soft Floor Cushion", category: "Home", price: 749, mrp: 1199, rating: 4.2, stock: 30, badge: "Comfort pick", image: "images/soft-floor-cushion.jpg", description: "A cushioned floor accent for relaxed reading and lounging." },
  { id: 18, name: "Storage Basket Set", category: "Home", price: 1299, mrp: 1899, rating: 4.4, stock: 22, badge: "Organizer", image: "images/storage-basket-set.jpg", description: "Simple woven baskets to keep shelves and rooms tidy." },

  { id: 19, name: "Botanical Face Serum", category: "Beauty", price: 899, mrp: 1299, rating: 4.7, stock: 34, badge: "New", image: "images/botanical-face-serum.jpg", description: "A nourishing botanical serum for soft, hydrated and glowing skin." },
  { id: 20, name: "Daily Glow Cream", category: "Beauty", price: 749, mrp: 999, rating: 4.1, stock: 38, badge: "New", image: "images/daily-glow-cream.jpg", description: "A daily moisturizer for smooth and naturally radiant skin." },
  { id: 21, name: "Gentle Face Cleanser", category: "Beauty", price: 499, mrp: 699, rating: 4.4, stock: 45, badge: "Popular", image: "images/gentle-face-cleanser.jpg", description: "A gentle daily cleanser that removes buildup without dryness." },
  { id: 22, name: "Hydrating Lip Balm", category: "Beauty", price: 299, mrp: 449, rating: 4.0, stock: 50, badge: "", image: "images/hydrating-lip-balm.jpg", description: "Nourishing lip care for soft, comfortable lips." },
  { id: 23, name: "Vitamin C Skin Kit", category: "Beauty", price: 1499, mrp: 1999, rating: 4.6, stock: 17, badge: "Glow kit", image: "images/vitamin-c-skin-kit.jpg", description: "A simple three-step set for a fresh, even-looking glow." },
  { id: 24, name: "Rose Body Lotion", category: "Beauty", price: 599, mrp: 799, rating: 4.2, stock: 36, badge: "Daily care", image: "images/rose-body-lotion.jpg", description: "Lightweight floral lotion for soft and fragrant skin." },

  { id: 25, name: "Wireless Studio Headphones", category: "Electronics", price: 2999, mrp: 4999, rating: 4.8, stock: 19, badge: "Deal", image: "images/wireless-studio-headphones.jpg", description: "Immersive wireless sound with a comfortable over-ear design." },
  { id: 26, name: "Smart Everyday Speaker", category: "Electronics", price: 3499, mrp: 4499, rating: 4.4, stock: 15, badge: "Smart pick", image: "images/smart-everyday-speaker.jpg", description: "Room-filling sound with simple wireless controls." },
  { id: 27, name: "Compact Bluetooth Earbuds", category: "Electronics", price: 1999, mrp: 2999, rating: 4.5, stock: 27, badge: "Popular", image: "images/compact-bluetooth-earbuds.jpg", description: "Small wireless earbuds with clear calls and easy charging." },
  { id: 28, name: "Fast Charging Power Bank", category: "Electronics", price: 1499, mrp: 1999, rating: 4.3, stock: 33, badge: "Travel essential", image: "images/fast-charging-power-bank.jpg", description: "Portable backup power for phones and small accessories." },
  { id: 29, name: "Smart Fitness Band", category: "Electronics", price: 2499, mrp: 3499, rating: 4.2, stock: 20, badge: "Fitness", image: "images/smart-fitness-band.jpg", description: "Daily activity tracking, notifications and sleep monitoring." },
  { id: 30, name: "Wireless Mechanical Keyboard", category: "Electronics", price: 3999, mrp: 5499, rating: 4.7, stock: 10, badge: "Creator pick", image: "images/wireless-mechanical-keyboard.jpg", description: "Responsive keys and wireless convenience for work and gaming." },

  { id: 31, name: "Women Floral Kurta", category: "Women", price: 1499, mrp: 2199, rating: 4.5, stock: 24, badge: "New", image: "images/women-floral-kurta.jpg", description: "A comfortable floral kurta for everyday ethnic style." },
  { id: 32, name: "Women Printed Saree", category: "Women", price: 2499, mrp: 3299, rating: 4.6, stock: 16, badge: "Popular", image: "images/women-printed-saree.jpg", description: "A graceful printed saree with a soft, easy drape." },
  { id: 33, name: "Women Handbag", category: "Women", price: 1799, mrp: 2499, rating: 4.3, stock: 20, badge: "", image: "images/women-handbag.jpg", description: "A roomy everyday handbag with organized compartments." },
  { id: 34, name: "Women Casual Top", category: "Women", price: 899, mrp: 1299, rating: 4.2, stock: 30, badge: "Best value", image: "images/women-casual-top.jpg", description: "A breathable casual top for relaxed everyday outfits." },

  { id: 35, name: "Men Casual Shirt", category: "Men", price: 1399, mrp: 1999, rating: 4.4, stock: 26, badge: "Trending", image: "images/men-casual-shirt.jpg", description: "A smart casual shirt for work and weekends." },
  { id: 36, name: "Men Polo T-Shirt", category: "Men", price: 999, mrp: 1499, rating: 4.3, stock: 32, badge: "Popular", image: "images/men-polo-t-shirt.jpg", description: "A classic polo with a neat fit and soft cotton feel." },
  { id: 37, name: "Men Chinos", category: "Men", price: 1899, mrp: 2599, rating: 4.5, stock: 18, badge: "New", image: "images/men-chinos.jpg", description: "Versatile tapered chinos for a clean everyday look." },
  { id: 38, name: "Men Casual Jacket", category: "Men", price: 2799, mrp: 3999, rating: 4.6, stock: 14, badge: "Premium", image: "images/men-casual-jacket.jpg", description: "A stylish outer layer for cool evenings and travel." },

  { id: 39, name: "Floral Midi Dress", category: "Dresses", price: 1999, mrp: 2799, rating: 4.6, stock: 18, badge: "New", image: "images/floral-midi-dress.jpg", description: "A flattering floral midi dress for daytime events." },
  { id: 40, name: "Elegant Evening Dress", category: "Dresses", price: 3299, mrp: 4499, rating: 4.7, stock: 11, badge: "Occasion", image: "images/elegant-evening-dress.jpg", description: "An elegant evening dress with a refined silhouette." },
  { id: 41, name: "Cotton Maxi Dress", category: "Dresses", price: 1799, mrp: 2499, rating: 4.4, stock: 22, badge: "Comfort", image: "images/cotton-maxi-dress.jpg", description: "A breezy cotton maxi dress for warm days." },
  { id: 42, name: "Party Mini Dress", category: "Dresses", price: 2299, mrp: 3199, rating: 4.5, stock: 15, badge: "Trending", image: "images/party-mini-dress.jpg", description: "A confident mini dress with a polished party finish." },

  { id: 43, name: "Women White Sneakers", category: "Footwear", price: 2199, mrp: 2999, rating: 4.5, stock: 20, badge: "Popular", image: "images/women-white-sneakers.jpg", description: "Comfortable everyday sneakers with cushioned support." },
  { id: 44, name: "Men Running Shoes", category: "Footwear", price: 2499, mrp: 3499, rating: 4.6, stock: 17, badge: "Sport", image: "images/men-running-shoes.jpg", description: "Lightweight running shoes designed for daily training." },
  { id: 45, name: "Casual Sandals", category: "Footwear", price: 999, mrp: 1499, rating: 4.1, stock: 28, badge: "Easy wear", image: "images/casual-sandals.jpg", description: "Easy slip-on sandals for casual comfort." },
  { id: 46, name: "Classic Block Heels", category: "Footwear", price: 1899, mrp: 2599, rating: 4.3, stock: 14, badge: "New", image: "images/classic-block-heels.jpg", description: "Stable block heels for comfort and occasion wear." },

  { id: 47, name: "Minimal Wrist Watch", category: "Accessories", price: 1899, mrp: 2999, rating: 4.2, stock: 19, badge: "Limited", image: "images/minimal-wrist-watch.jpg", description: "A clean everyday watch with a versatile finish." },
  { id: 48, name: "Classic Sunglasses", category: "Accessories", price: 1299, mrp: 1899, rating: 4.4, stock: 24, badge: "Trending", image: "images/classic-sunglasses.jpg", description: "Stylish sunglasses with everyday sun protection." },
  { id: 49, name: "Gold Finish Earrings", category: "Accessories", price: 799, mrp: 1199, rating: 4.3, stock: 35, badge: "New", image: "images/gold-finish-earrings.jpg", description: "Lightweight earrings with a polished gold finish." },
  { id: 50, name: "Canvas Crossbody Bag", category: "Accessories", price: 1499, mrp: 2199, rating: 4.5, stock: 21, badge: "Popular", image: "images/canvas-crossbody-bag.jpg", description: "A compact crossbody bag for hands-free everyday use." },

  { id: 51, name: "Abstract Wall Art", category: "Home Decor", price: 1299, mrp: 1899, rating: 4.4, stock: 18, badge: "Artful", image: "images/abstract-wall-art.jpg", description: "Modern abstract wall art for a colourful focal point." },
  { id: 52, name: "Textured Ceramic Vase", category: "Home Decor", price: 999, mrp: 1499, rating: 4.2, stock: 23, badge: "New", image: "images/textured-ceramic-vase.jpg", description: "A sculptural ceramic vase for flowers or open styling." },
  { id: 53, name: "Scented Candle Set", category: "Home Decor", price: 699, mrp: 999, rating: 4.5, stock: 30, badge: "Popular", image: "images/scented-candle-set.jpg", description: "A calming scented candle set for cozy spaces." },
  { id: 54, name: "Decorative Table Lamp", category: "Home Decor", price: 1599, mrp: 2299, rating: 4.3, stock: 16, badge: "", image: "images/decorative-table-lamp.jpg", description: "A decorative lamp that adds warm character to a room." },

  { id: 55, name: "Modern Two-Seater Sofa", category: "Furniture", price: 16999, mrp: 21999, rating: 4.6, stock: 8, badge: "Premium", image: "images/modern-two-seater-sofa.jpg", description: "A compact modern sofa with supportive cushioned seating." },
  { id: 56, name: "Accent Lounge Chair", category: "Furniture", price: 6999, mrp: 8999, rating: 4.5, stock: 10, badge: "Comfort", image: "images/accent-lounge-chair.jpg", description: "A comfortable accent chair for living rooms and bedrooms." },
  { id: 57, name: "Wooden Coffee Table", category: "Furniture", price: 4999, mrp: 6499, rating: 4.4, stock: 12, badge: "New", image: "images/wooden-coffee-table.jpg", description: "A sturdy wooden coffee table with warm natural tones." },
  { id: 58, name: "Three-Door Wardrobe", category: "Furniture", price: 18999, mrp: 24999, rating: 4.7, stock: 6, badge: "Bestseller", image: "images/three-door-wardrobe.jpg", description: "A spacious wardrobe with organized storage compartments." },

  { id: 59, name: "Kids Cotton T-Shirt", category: "Kids", price: 499, mrp: 699, rating: 4.4, stock: 40, badge: "Soft", image: "images/kids-cotton-t-shirt.jpg", description: "A soft everyday t-shirt made for active kids." },
  { id: 60, name: "Kids Party Dress", category: "Kids", price: 1299, mrp: 1799, rating: 4.5, stock: 18, badge: "New", image: "images/kids-party-dress.jpg", description: "A playful party dress with comfortable lining." },
  { id: 61, name: "Kids Light-Up Shoes", category: "Kids", price: 999, mrp: 1499, rating: 4.3, stock: 25, badge: "Popular", image: "images/kids-light-up-shoes.jpg", description: "Fun light-up shoes with an easy fastening." },
  { id: 62, name: "Kids Learning Toy Set", category: "Kids", price: 799, mrp: 1199, rating: 4.6, stock: 30, badge: "Educational", image: "images/kids-learning-toy-set.jpg", description: "A colorful learning set for creative hands-on play." },

  { id: 63, name: "Velvet Matte Lipstick", category: "Beauty", price: 699, mrp: 999, rating: 4.5, stock: 34, badge: "New", image: "images/velvet-matte-lipstick.jpg", description: "A richly pigmented matte lipstick with a comfortable finish." },
  { id: 64, name: "Floral Eau de Perfume", category: "Beauty", price: 1299, mrp: 1899, rating: 4.6, stock: 20, badge: "Popular", image: "images/floral-eau-de-perfume.jpg", description: "A fresh floral perfume for everyday wear." },
  { id: 65, name: "Everyday Makeup Kit", category: "Beauty", price: 1499, mrp: 2199, rating: 4.4, stock: 17, badge: "Gift set", image: "images/everyday-makeup-kit.jpg", description: "A complete makeup kit for quick everyday looks." },
  { id: 66, name: "Quick-Dry Nail Polish", category: "Beauty", price: 399, mrp: 599, rating: 4.2, stock: 38, badge: "Color pick", image: "images/quick-dry-nail-polish.jpg", description: "A glossy quick-dry nail polish in a wearable shade." },

  { id: 67, name: "Classic Tote Bag", category: "Handbags", price: 1899, mrp: 2699, rating: 4.5, stock: 22, badge: "Popular", image: "images/classic-tote-bag.jpg", description: "A spacious structured tote for daily work and errands." },
  { id: 68, name: "Mini Sling Bag", category: "Handbags", price: 1299, mrp: 1799, rating: 4.3, stock: 28, badge: "New", image: "images/mini-sling-bag.jpg", description: "A compact sling bag for hands-free everyday outings." },
  { id: 69, name: "Elegant Clutch", category: "Handbags", price: 1599, mrp: 2299, rating: 4.6, stock: 16, badge: "Occasion", image: "images/elegant-clutch.jpg", description: "An elegant clutch with a slim profile for special occasions." },
  { id: 70, name: "Casual Backpack Bag", category: "Handbags", price: 1999, mrp: 2799, rating: 4.4, stock: 20, badge: "Travel", image: "images/casual-backpack-bag.jpg", description: "A practical backpack bag for commuting and short trips." },

  { id: 71, name: "Studio 5G Phone", category: "Mobiles", price: 16999, mrp: 21999, rating: 4.4, stock: 14, badge: "New", image: "images/studio-5g-phone.jpg", description: "A slim 5G phone with a clear display and reliable battery." },
  { id: 72, name: "Edge Camera Phone", category: "Mobiles", price: 29999, mrp: 36999, rating: 4.8, stock: 8, badge: "Premium", image: "images/edge-camera-phone.jpg", description: "A premium camera phone for detailed photos and smooth video." },
  { id: 73, name: "Daily Smart Phone", category: "Mobiles", price: 9999, mrp: 12999, rating: 4.2, stock: 26, badge: "Popular", image: "images/daily-smart-phone.jpg", description: "A balanced smartphone for calls, streaming and everyday apps." },
  { id: 74, name: "Ultra Battery Phone", category: "Mobiles", price: 23999, mrp: 29999, rating: 4.6, stock: 11, badge: "Long life", image: "images/ultra-battery-phone.jpg", description: "A long-lasting phone built for heavy travel and workdays." },

  { id: 75, name: "Striped Cotton Shirt", category: "Fashion", price: 1199, mrp: 1699, rating: 4.3, stock: 28, badge: "New", image: "images/striped-cotton-shirt.jpg", description: "A crisp striped shirt with soft cotton comfort." },
  { id: 76, name: "Classic Straight Jeans", category: "Fashion", price: 1599, mrp: 2199, rating: 4.5, stock: 22, badge: "Popular", image: "images/classic-straight-jeans.jpg", description: "Straight-fit denim with a versatile everyday finish." },
  { id: 77, name: "Weekend Hoodie", category: "Fashion", price: 1399, mrp: 1999, rating: 4.4, stock: 25, badge: "Casual", image: "images/weekend-hoodie.jpg", description: "A cozy hoodie for relaxed weekends and travel." },
  { id: 78, name: "Printed Cotton Top", category: "Fashion", price: 799, mrp: 1199, rating: 4.2, stock: 32, badge: "Best value", image: "images/printed-cotton-top.jpg", description: "A colorful printed top with breathable cotton fabric." },

  { id: 79, name: "Modern Desk Lamp", category: "Home", price: 999, mrp: 1499, rating: 4.3, stock: 24, badge: "Study", image: "images/modern-desk-lamp.jpg", description: "A focused desk lamp for reading and working." },
  { id: 80, name: "Soft Cushion Set", category: "Home", price: 899, mrp: 1299, rating: 4.2, stock: 30, badge: "Comfort", image: "images/soft-cushion-set.jpg", description: "A pair of soft cushions for sofas and beds." },
  { id: 81, name: "Woven Laundry Basket", category: "Home", price: 1199, mrp: 1699, rating: 4.4, stock: 20, badge: "Organizer", image: "images/woven-laundry-basket.jpg", description: "A sturdy woven basket for laundry and storage." },
  { id: 82, name: "Minimal Wall Clock", category: "Home", price: 799, mrp: 1199, rating: 4.1, stock: 27, badge: "Minimal", image: "images/minimal-wall-clock.jpg", description: "A clean wall clock with an easy-to-read dial." },

  { id: 83, name: "Radiance Eye Cream", category: "Beauty", price: 1199, mrp: 1699, rating: 4.6, stock: 18, badge: "New", image: "images/radiance-eye-cream.jpg", description: "A gentle eye cream for tired-looking skin." },
  { id: 84, name: "Hydrating Toner", category: "Beauty", price: 699, mrp: 999, rating: 4.3, stock: 35, badge: "Daily care", image: "images/hydrating-toner.jpg", description: "A light toner that refreshes and hydrates skin." },
  { id: 85, name: "Satin Liquid Lipstick", category: "Beauty", price: 599, mrp: 899, rating: 4.5, stock: 31, badge: "Trending", image: "images/satin-liquid-lipstick.jpg", description: "A satin liquid lipstick with smooth one-stroke color." },
  { id: 86, name: "Luxury Eau de Mist", category: "Beauty", price: 1499, mrp: 1999, rating: 4.7, stock: 16, badge: "Premium", image: "images/luxury-eau-de-mist.jpg", description: "A refined fragrance for day-to-evening wear." },

  { id: 87, name: "Portable Bluetooth Speaker", category: "Electronics", price: 2499, mrp: 3299, rating: 4.5, stock: 19, badge: "Portable", image: "images/portable-bluetooth-speaker.jpg", description: "A compact speaker with clear sound and wireless playback." },
  { id: 88, name: "Noise Control Earbuds", category: "Electronics", price: 2799, mrp: 3999, rating: 4.7, stock: 15, badge: "Top rated", image: "images/noise-control-earbuds.jpg", description: "Wireless earbuds with noise control and clear calls." },
  { id: 89, name: "Slim Power Bank", category: "Electronics", price: 1299, mrp: 1799, rating: 4.3, stock: 29, badge: "Travel", image: "images/slim-power-bank.jpg", description: "A slim high-capacity power bank for everyday charging." },
  { id: 90, name: "Gaming Mechanical Keyboard", category: "Electronics", price: 4499, mrp: 5999, rating: 4.8, stock: 9, badge: "Gaming", image: "images/gaming-mechanical-keyboard.jpg", description: "A responsive mechanical keyboard for gaming and work." },

  { id: 91, name: "Women Embroidered Kurti", category: "Women", price: 1699, mrp: 2399, rating: 4.5, stock: 20, badge: "New", image: "images/women-embroidered-kurti.jpg", description: "A comfortable embroidered kurti for everyday occasions." },
  { id: 92, name: "Women Evening Saree", category: "Women", price: 2999, mrp: 3999, rating: 4.7, stock: 12, badge: "Premium", image: "images/women-evening-saree.jpg", description: "A graceful evening saree with elegant detailing." },
  { id: 93, name: "Women Shoulder Bag", category: "Women", price: 1499, mrp: 2099, rating: 4.4, stock: 24, badge: "Popular", image: "images/women-shoulder-bag.jpg", description: "A stylish shoulder bag with organized pockets." },
  { id: 94, name: "Women Daily Shirt", category: "Women", price: 1099, mrp: 1599, rating: 4.2, stock: 28, badge: "Daily", image: "images/women-daily-shirt.jpg", description: "A lightweight shirt for relaxed everyday styling." },

  { id: 95, name: "Men Oxford Shirt", category: "Men", price: 1799, mrp: 2499, rating: 4.6, stock: 18, badge: "Smart", image: "images/men-oxford-shirt.jpg", description: "A polished Oxford shirt for office and formal occasions." },
  { id: 96, name: "Men Graphic Polo", category: "Men", price: 1199, mrp: 1699, rating: 4.3, stock: 27, badge: "Casual", image: "images/men-graphic-polo.jpg", description: "A relaxed polo with subtle graphic detail." },
  { id: 97, name: "Men Cotton Trousers", category: "Men", price: 1599, mrp: 2199, rating: 4.4, stock: 23, badge: "Comfort", image: "images/men-cotton-trousers.jpg", description: "Comfortable cotton trousers for work and weekends." },
  { id: 98, name: "Men Lightweight Jacket", category: "Men", price: 2499, mrp: 3499, rating: 4.5, stock: 16, badge: "Travel", image: "images/men-lightweight-jacket.jpg", description: "A lightweight jacket for layering while traveling." },

  { id: 99, name: "Printed Wrap Dress", category: "Dresses", price: 1899, mrp: 2599, rating: 4.5, stock: 21, badge: "New", image: "images/printed-wrap-dress.jpg", description: "A comfortable printed wrap dress for daytime wear." },
  { id: 100, name: "Velvet Evening Gown", category: "Dresses", price: 3999, mrp: 5299, rating: 4.8, stock: 8, badge: "Premium", image: "images/velvet-evening-gown.jpg", description: "A velvet evening gown with a graceful full-length silhouette." },
  { id: 101, name: "Summer A-Line Dress", category: "Dresses", price: 1699, mrp: 2299, rating: 4.4, stock: 26, badge: "Summer", image: "images/summer-a-line-dress.jpg", description: "A breezy A-line dress for warm sunny days." },
  { id: 102, name: "Sequin Party Dress", category: "Dresses", price: 2899, mrp: 3899, rating: 4.6, stock: 13, badge: "Party", image: "images/sequin-party-dress.jpg", description: "A statement sequin dress for celebrations." },

  { id: 103, name: "Classic Canvas Sneakers", category: "Footwear", price: 1699, mrp: 2399, rating: 4.4, stock: 24, badge: "Casual", image: "images/classic-canvas-sneakers.jpg", description: "Classic canvas sneakers for everyday comfort." },
  { id: 104, name: "Lightweight Trail Shoes", category: "Footwear", price: 2799, mrp: 3699, rating: 4.7, stock: 14, badge: "Outdoor", image: "images/lightweight-trail-shoes.jpg", description: "Supportive trail shoes for walking and light running." },
  { id: 105, name: "Leather Comfort Sandals", category: "Footwear", price: 1299, mrp: 1899, rating: 4.3, stock: 25, badge: "Comfort", image: "images/leather-comfort-sandals.jpg", description: "Comfortable sandals with cushioned footbeds." },
  { id: 106, name: "Ankle Strap Heels", category: "Footwear", price: 2099, mrp: 2899, rating: 4.5, stock: 17, badge: "Elegant", image: "images/ankle-strap-heels.jpg", description: "Elegant ankle strap heels for occasions." },

  { id: 107, name: "Slim Steel Watch", category: "Accessories", price: 2199, mrp: 2999, rating: 4.6, stock: 18, badge: "Premium", image: "images/slim-steel-watch.jpg", description: "A slim steel watch with a polished dial." },
  { id: 108, name: "Aviator Sunglasses", category: "Accessories", price: 1499, mrp: 2099, rating: 4.5, stock: 22, badge: "Classic", image: "images/aviator-sunglasses.jpg", description: "Classic aviator sunglasses with dark lenses." },
  { id: 109, name: "Pearl Drop Earrings", category: "Accessories", price: 999, mrp: 1499, rating: 4.4, stock: 30, badge: "Elegant", image: "images/pearl-drop-earrings.jpg", description: "Delicate pearl drop earrings for everyday elegance." },
  { id: 110, name: "Leather Crossbody Bag", category: "Accessories", price: 1799, mrp: 2499, rating: 4.6, stock: 19, badge: "New", image: "images/leather-crossbody-bag.jpg", description: "A leather-look crossbody bag with compact storage." },

  { id: 111, name: "Botanical Framed Print", category: "Home Decor", price: 1199, mrp: 1699, rating: 4.3, stock: 23, badge: "Art", image: "images/botanical-framed-print.jpg", description: "A botanical framed print for calm modern walls." },
  { id: 112, name: "Stoneware Vase", category: "Home Decor", price: 899, mrp: 1299, rating: 4.4, stock: 26, badge: "Handmade", image: "images/stoneware-vase.jpg", description: "A textured stoneware vase for flowers and greenery." },
  { id: 113, name: "Soy Wax Candle Trio", category: "Home Decor", price: 899, mrp: 1299, rating: 4.6, stock: 28, badge: "Gift", image: "images/soy-wax-candle-trio.jpg", description: "Three scented soy candles for a relaxing ambience." },
  { id: 114, name: "Metal Accent Lamp", category: "Home Decor", price: 1899, mrp: 2599, rating: 4.5, stock: 15, badge: "Modern", image: "images/metal-accent-lamp.jpg", description: "A metal accent lamp with warm adjustable light." },

  { id: 115, name: "Compact Fabric Sofa", category: "Furniture", price: 14999, mrp: 19999, rating: 4.5, stock: 7, badge: "Compact", image: "images/compact-fabric-sofa.jpg", description: "A compact fabric sofa for apartments and lounges." },
  { id: 116, name: "Cushioned Reading Chair", category: "Furniture", price: 7499, mrp: 9499, rating: 4.6, stock: 9, badge: "Reading", image: "images/cushioned-reading-chair.jpg", description: "A cushioned reading chair with supportive armrests." },
  { id: 117, name: "Round Coffee Table", category: "Furniture", price: 5499, mrp: 6999, rating: 4.5, stock: 11, badge: "Modern", image: "images/round-coffee-table.jpg", description: "A modern round coffee table for living rooms." },
  { id: 118, name: "Two-Door Wardrobe", category: "Furniture", price: 15999, mrp: 20999, rating: 4.7, stock: 8, badge: "Storage", image: "images/two-door-wardrobe.jpg", description: "A practical two-door wardrobe with hanging and shelf space." },

  { id: 119, name: "Kids Printed Hoodie", category: "Kids", price: 899, mrp: 1299, rating: 4.5, stock: 26, badge: "Warm", image: "images/kids-printed-hoodie.jpg", description: "A cozy printed hoodie for active children." },
  { id: 120, name: "Kids Cotton Frock", category: "Kids", price: 1099, mrp: 1599, rating: 4.6, stock: 20, badge: "Comfort", image: "images/kids-cotton-frock.jpg", description: "A soft cotton frock for daily wear and outings." },
  { id: 121, name: "Kids Velcro Sneakers", category: "Kids", price: 1199, mrp: 1699, rating: 4.4, stock: 22, badge: "Easy", image: "images/kids-velcro-sneakers.jpg", description: "Easy-wear sneakers with a secure velcro closure." },
  { id: 122, name: "Kids Puzzle Set", category: "Kids", price: 699, mrp: 999, rating: 4.7, stock: 34, badge: "Learning", image: "images/kids-puzzle-set.jpg", description: "A colorful puzzle set for early learning and play." },

  { id: 123, name: "Everyday Blush Compact", category: "Beauty", price: 799, mrp: 1199, rating: 4.4, stock: 29, badge: "Makeup", image: "images/everyday-blush-compact.jpg", description: "A blendable blush compact for natural everyday color." },
  { id: 124, name: "Fresh Citrus Perfume", category: "Beauty", price: 1399, mrp: 1899, rating: 4.5, stock: 19, badge: "Fresh", image: "images/fresh-citrus-perfume.jpg", description: "A fresh citrus fragrance for bright daytime wear." },
  { id: 125, name: "Makeup Brush Set", category: "Beauty", price: 999, mrp: 1499, rating: 4.6, stock: 24, badge: "Pro set", image: "images/makeup-brush-set.jpg", description: "A soft makeup brush set for smooth application." },
  { id: 126, name: "Gel Nail Polish Duo", category: "Beauty", price: 499, mrp: 799, rating: 4.3, stock: 36, badge: "Duo", image: "images/gel-nail-polish-duo.jpg", description: "Two glossy gel-style nail colors in a gift box." },

  { id: 127, name: "Structured Work Tote", category: "Handbags", price: 2299, mrp: 3199, rating: 4.6, stock: 17, badge: "Work", image: "images/structured-work-tote.jpg", description: "A structured work tote with a padded laptop section." },
  { id: 128, name: "Travel Crossbody Sling", category: "Handbags", price: 1499, mrp: 2099, rating: 4.5, stock: 21, badge: "Travel", image: "images/travel-crossbody-sling.jpg", description: "A secure crossbody sling for travel and weekends." },
  { id: 129, name: "Beaded Party Clutch", category: "Handbags", price: 1799, mrp: 2499, rating: 4.7, stock: 13, badge: "Occasion", image: "images/beaded-party-clutch.jpg", description: "A handcrafted beaded clutch for festive occasions." },
  { id: 130, name: "Urban Laptop Backpack", category: "Handbags", price: 2499, mrp: 3499, rating: 4.6, stock: 15, badge: "Urban", image: "images/urban-laptop-backpack.jpg", description: "An urban laptop backpack with organized compartments." }
];

const KEYS = {
  products: "shopifya_products",
  cart: "shopifya_cart",
  wishlist: "shopifya_wishlist",
  orders: "shopifya_orders",
  users: "shopifya_users",
  session: "shopifya_session",
  reviews: "shopifya_reviews",
  deletedProducts: "shopifya_deleted_products",
  catalogVersion: "shopifya_catalog_version"
};

function getStored(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; }
  catch { return fallback; }
}
function saveStored(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

const catalogVersion = getStored(KEYS.catalogVersion, 0);
let products;
if (catalogVersion >= 12) {
  const storedProducts = getStored(KEYS.products, []);
  const deletedProductIds = getStored(KEYS.deletedProducts, []);
  products = storedProducts.filter(product => !deletedProductIds.includes(product.id));
  defaultProducts.forEach(defaultProduct => {
    const existing = products.find(product => product.id === defaultProduct.id);
    if (!deletedProductIds.includes(defaultProduct.id) && !existing) {
      products.push(defaultProduct);
    } else if (existing) {
      existing.image = defaultProduct.image;
    }
  });
} else {
  products = defaultProducts.map(product => ({ ...product }));
  saveStored(KEYS.catalogVersion, 12);
}
products = products.map(product => ({
  ...product,
  stock: Number.isFinite(Number(product.stock)) ? Number(product.stock) : 20
}));
saveStored(KEYS.products, products);
let cart = getStored(KEYS.cart, []).map(item => ({
  ...item,
  quantity: Number.isFinite(Number(item.quantity)) ? Math.max(1, Number(item.quantity)) : 1
}));
let wishlist = getStored(KEYS.wishlist, []);
let activeCategory = "All";
let searchQuery = "";
let selectedProduct = null;
let pendingCheckout = null;
let activeCoupon = null;
let latestCheckoutOrder = null;
let detailQuantity = 1;
let selectedSize = "";

const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const toast = document.getElementById("toast");

function formatPrice(price) { return `Rs. ${Number(price).toLocaleString("en-IN")}`; }
function discountPercent(product) { return Math.max(0, Math.round((1 - product.price / product.mrp) * 100)); }
function getProductReviews(productId) {
  return getStored(KEYS.reviews, []).filter(review => review.productId === productId);
}
function getProductRating(product) {
  const reviews = getProductReviews(product.id);
  if (!reviews.length) return product.rating;
  const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  return Number(((product.rating + average) / 2).toFixed(1));
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function productImage(product) {
  return `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">`;
}

function categoryIcon(category) {
  return { Mobiles: "&#128241;", Fashion: "&#128085;", Home: "&#127968;", Beauty: "&#129524;", Electronics: "&#127911;", Accessories: "&#8986;", Women: "&#128087;", Men: "&#128084;", Dresses: "&#128135;", Footwear: "&#128095;", Handbags: "&#128092;", "Home Decor": "&#127968;", Furniture: "&#129681;", Kids: "&#129490;" }[category] || "&#9638;";
}

function renderProducts(items = products) {
  if (!items.length) {
    const message = searchQuery
      ? `We couldn't find "${escapeHtml(searchQuery)}". Try a different name or category.`
      : "No products match these filters. Try clearing them or choosing another category.";
    productGrid.innerHTML = `<div class="no-results"><strong>No products found</strong><span>${message}</span><button id="resetSearchResults" type="button">Clear search and filters</button></div>`;
    return;
  }

  productGrid.innerHTML = items.map(product => {
    const discount = discountPercent(product);
    const wished = wishlist.includes(product.id);
    const rating = getProductRating(product);
    return `
      <article class="product-card" data-id="${product.id}">
        <button class="wishlist-toggle ${wished ? "active" : ""}" data-id="${product.id}" type="button" aria-label="${wished ? "Remove from" : "Add to"} wishlist">&#9825;</button>
        ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
        <button class="product-card-main" data-id="${product.id}" type="button" aria-label="View ${escapeHtml(product.name)}">
          <div class="product-image">${productImage(product)}</div>
          <div class="product-card-content">
            <span class="product-category">${escapeHtml(product.category)}</span>
            <h3>${escapeHtml(product.name)}</h3>
            <span class="rating"><b>&#9733; ${rating}</b><small>(${Math.round(rating * 118)})</small></span>
            <div class="card-price"><strong>${formatPrice(product.price)}</strong><del>${formatPrice(product.mrp)}</del><span>${discount}% off</span></div>
            <small class="${product.stock > 0 ? "stock-in" : "stock-out"}">${product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</small>
            <small class="free-delivery">Free delivery</small>
          </div>
        </button>
        <button class="card-add-cart" data-id="${product.id}" type="button" ${product.stock <= 0 ? "disabled" : ""}>${product.stock <= 0 ? "Out of stock" : "Add to cart"}</button>
      </article>
    `;
  }).join("");
}

function applyFilters() {
  const priceValue = document.querySelector('input[name="price"]:checked')?.value || "all";
  const ratingValue = Number(document.querySelector('input[name="rating"]:checked')?.value || 0);
  const sortValue = document.getElementById("sortSelect").value;
  const normalizedSearch = searchQuery.replace(/\s+/g, " ").trim();

  let items = products.filter(product => {
    const categoryMatch = activeCategory === "All" || product.category === activeCategory;
    const searchableText = `${product.name} ${product.category}`
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
    const queryMatch = !normalizedSearch || searchableText.includes(normalizedSearch);
    const ratingMatch = getProductRating(product) >= ratingValue;
    let priceMatch = true;
    if (priceValue === "under1000") priceMatch = product.price < 1000;
    if (priceValue === "1000to2000") priceMatch = product.price >= 1000 && product.price <= 2000;
    if (priceValue === "above2000") priceMatch = product.price > 2000;
    return categoryMatch && queryMatch && ratingMatch && priceMatch;
  });

  if (sortValue === "low") items.sort((a, b) => a.price - b.price);
  if (sortValue === "high") items.sort((a, b) => b.price - a.price);
  if (sortValue === "rating") items.sort((a, b) => getProductRating(b) - getProductRating(a));
  renderProducts(items);
}

function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".category-tile").forEach(button => button.classList.toggle("active", button.dataset.category === category));
  document.getElementById("catalogTitle").textContent = category === "All" ? "Popular picks" : category;
  applyFilters();
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function openCart() {
  cartDrawer.classList.add("open");
  drawerBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function renderCart() {
  saveStored(KEYS.cart, cart);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = itemCount;
  document.getElementById("wishlistCount").textContent = wishlist.length;
  document.getElementById("adminCartCount").textContent = itemCount;
  document.getElementById("cartTotal").textContent = formatPrice(cart.reduce((sum, item) => sum + item.price * item.quantity, 0));

  if (!cart.length) {
    document.getElementById("cartItems").innerHTML = `<div class="empty-cart"><span>&#128722;</span><strong>Your cart is empty</strong><p>Add something you love</p></div>`;
    return;
  }
  document.getElementById("cartItems").innerHTML = cart.map((item, index) => `
    <div class="cart-line">
      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
      <div><strong>${escapeHtml(item.name)}</strong><span>${formatPrice(item.price)}</span></div>
      <div class="cart-quantity">
        <button class="quantity-minus" data-index="${index}" type="button" aria-label="Decrease ${escapeHtml(item.name)} quantity">-</button>
        <span>${item.quantity}</span>
        <button class="quantity-plus" data-index="${index}" type="button" aria-label="Increase ${escapeHtml(item.name)} quantity" ${item.quantity >= Number(item.stock ?? 0) ? "disabled" : ""}>+</button>
      </div>
      <button class="remove-item" data-index="${index}" type="button" aria-label="Remove ${escapeHtml(item.name)}">&times;</button>
    </div>
  `).join("");
}

function addToCart(product, quantity = 1) {
  if (Number(product.stock ?? 0) <= 0) {
    showToast("Sorry, this product is out of stock");
    return;
  }
  quantity = Math.max(1, Number(quantity));
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    if (existing.quantity + quantity > Number(product.stock ?? 0)) {
      showToast("Maximum stock already in your cart");
      return;
    }
    existing.quantity += quantity;
  } else {
    if (quantity > Number(product.stock ?? 0)) {
      showToast("Maximum stock already in your cart");
      return;
    }
    cart.push({ ...product, quantity });
  }
  renderCart();
  showToast("Added to cart");
}

function toggleWishlist(id) {
  if (wishlist.includes(id)) wishlist = wishlist.filter(item => item !== id);
  else wishlist.push(id);
  saveStored(KEYS.wishlist, wishlist);
  renderCart();
  applyFilters();
  showToast(wishlist.includes(id) ? "Added to wishlist" : "Removed from wishlist");
  if (document.getElementById("wishlistButton").dataset.open === "true") renderWishlist();
}

function openProduct(product) {
  selectedProduct = product;
  detailQuantity = 1;
  selectedSize = "";
  document.getElementById("productPageImage").outerHTML = product.image
    ? `<img id="productPageImage" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">`
    : `<img id="productPageImage" src="" alt="${escapeHtml(product.name)}">`;
  document.getElementById("productPageBadge").textContent = product.badge || "Featured";
  document.getElementById("productPageCategory").textContent = product.category;
  document.getElementById("productPageName").textContent = product.name;
  const rating = getProductRating(product);
  document.getElementById("productPageRating").innerHTML = `<b>&#9733; ${rating}</b><span>${Math.round(rating * 118)} ratings</span>`;
  document.getElementById("productPagePrice").textContent = formatPrice(product.price);
  document.getElementById("productPageMrp").textContent = formatPrice(product.mrp);
  document.getElementById("productPageDiscount").textContent = `${discountPercent(product)}% off`;
  document.getElementById("productPageDescription").textContent = product.description;
  const stock = Number(product.stock ?? 0);
  document.getElementById("productPageStock").textContent = stock > 0 ? `In stock · ${stock} available` : "Currently out of stock";
  document.getElementById("productPageStock").className = stock > 0 ? "stock-status in" : "stock-status out";
  document.getElementById("productAddCart").disabled = stock <= 0;
  document.getElementById("buyNowButton").disabled = stock <= 0;
  document.getElementById("productWishlist").classList.toggle("active", wishlist.includes(product.id));
  document.getElementById("detailQuantity").textContent = "1";
  document.getElementById("detailQuantityMinus").disabled = true;
  document.getElementById("detailQuantityPlus").disabled = stock <= 1;

  const sizeCategory = ["Fashion", "Dresses", "Footwear", "Women", "Men", "Kids"].includes(product.category);
  const sizeSection = document.getElementById("productSizeSection");
  sizeSection.hidden = !sizeCategory;
  if (sizeCategory) {
    const sizes = product.category === "Footwear" || product.category === "Kids"
      ? ["28", "30", "32", "34", "36", "38"]
      : ["S", "M", "L", "XL", "XXL"];
    document.getElementById("productSizeOptions").innerHTML = sizes.map(size =>
      `<button type="button" data-size="${size}" aria-pressed="false">${size}</button>`
    ).join("");
  }

  renderSimilarProducts(product);
  renderReviews(product.id);
  document.getElementById("productOverlay").classList.add("open");
  document.getElementById("productOverlay").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProduct() {
  document.getElementById("productOverlay").classList.remove("open");
  document.getElementById("productOverlay").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function renderSimilarProducts(product) {
  const similar = products
    .filter(item => item.id !== product.id && item.category === product.category)
    .slice(0, 4);
  const section = document.getElementById("similarProductsSection");
  const grid = document.getElementById("similarProductsGrid");
  section.hidden = similar.length === 0;
  grid.innerHTML = similar.map(item => `
    <article class="similar-card" data-id="${item.id}">
      <button class="similar-card-main" data-id="${item.id}" type="button" aria-label="View ${escapeHtml(item.name)}">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
        <strong>${escapeHtml(item.name)}</strong>
        <span>${formatPrice(item.price)}</span>
      </button>
    </article>
  `).join("");
}

function getCheckoutSubtotal() {
  return pendingCheckout ? pendingCheckout.reduce((sum, item) => sum + item.price, 0) : 0;
}

function getCouponDiscount(subtotal) {
  if (!activeCoupon) return 0;
  if (activeCoupon.type === "percent") return Math.min(Math.round(subtotal * activeCoupon.value / 100), activeCoupon.cap || subtotal);
  return Math.min(activeCoupon.value, subtotal);
}

function renderCheckoutTotals() {
  const subtotal = getCheckoutSubtotal();
  const discount = getCouponDiscount(subtotal);
  const payable = Math.max(0, subtotal - discount);
  document.getElementById("checkoutSubtotal").textContent = formatPrice(subtotal);
  document.getElementById("checkoutDiscount").textContent = `- ${formatPrice(discount)}`;
  document.getElementById("checkoutPayable").textContent = formatPrice(payable);
  document.getElementById("upiAppLink").href =
    `upi://pay?pa=MYUPIID&pn=Shopifya&am=${payable}&cu=INR`;
}

function applyCoupon() {
  const code = document.getElementById("couponCode").value.trim().toUpperCase();
  const subtotal = getCheckoutSubtotal();
  let coupon = null;
  let message = "";

  if (code === "SHOP10") {
    coupon = subtotal >= 999 ? { code, type: "percent", value: 10, cap: 500 } : null;
    message = coupon ? "SHOP10 applied: 10% off" : "SHOP10 requires a minimum order of Rs. 999";
  } else if (code === "SAVE500") {
    coupon = subtotal >= 3000 ? { code, type: "fixed", value: 500 } : null;
    message = coupon ? "SAVE500 applied: Rs. 500 off" : "SAVE500 requires a minimum order of Rs. 3,000";
  } else {
    message = "Invalid coupon code";
  }

  activeCoupon = coupon;
  document.getElementById("couponMessage").textContent = message;
  document.getElementById("couponMessage").className = coupon ? "success" : "error";
  renderCheckoutTotals();
}

function renderReviews(productId) {
  const reviews = getProductReviews(productId);
  const rating = selectedProduct ? getProductRating(selectedProduct) : 0;
  document.getElementById("reviewAverage").innerHTML = `${rating.toFixed(1)} &#9733;`;
  document.getElementById("reviewList").innerHTML = reviews.length
    ? reviews.slice().reverse().map(review => `
      <article class="review-item">
        <div><strong>${escapeHtml(review.name)}</strong><span>${"&#9733;".repeat(review.rating)}${"&#9734;".repeat(5 - review.rating)}</span></div>
        <p>${escapeHtml(review.text)}</p>
      </article>
    `).join("")
    : `<div class="review-empty">No written reviews yet. Be the first to review this product.</div>`;
}

function openCheckout(items) {
  if (!items.length) return;
  pendingCheckout = items.flatMap(item => {
    const quantity = Math.max(1, Number(item.quantity ?? 1));
    return Array.from({ length: quantity }, () => ({ ...item, quantity: 1 }));
  });
  activeCoupon = null;
  document.getElementById("couponCode").value = "";
  document.getElementById("couponMessage").textContent = "Try SHOP10 or SAVE500";
  document.getElementById("couponMessage").className = "";
  renderCheckoutTotals();
  closeProduct();
  closeCart();
  document.getElementById("checkoutOverlay").classList.add("open");
  document.getElementById("checkoutOverlay").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setCheckoutStep(0);
}

function closeCheckout() {
  document.getElementById("checkoutOverlay").classList.remove("open");
  document.getElementById("checkoutOverlay").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  pendingCheckout = null;
  activeCoupon = null;
}

function setCheckoutStep(index) {
  document.querySelectorAll(".checkout-step").forEach((step, stepIndex) => step.classList.toggle("active", stepIndex === index));
  const dots = document.querySelectorAll(".checkout-progress span");
  dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex <= index));
}

function openOrders() {
  closeAccount();
  document.getElementById("ordersOverlay").classList.add("open");
  document.getElementById("ordersOverlay").setAttribute("aria-hidden", "false");
  renderOrders();
  document.body.style.overflow = "hidden";
}
function closeOrders() {
  document.getElementById("ordersOverlay").classList.remove("open");
  document.getElementById("ordersOverlay").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function renderOrders() {
  const orders = getStored(KEYS.orders, []);
  const list = document.getElementById("ordersList");
  if (!orders.length) {
    list.innerHTML = `<div class="orders-empty"><span>&#128230;</span><strong>No orders yet</strong><p>Your orders will appear here.</p></div>`;
    return;
  }
  list.innerHTML = orders.map(order => `
    <article class="order-card">
      <div class="order-card-head"><div><strong>Order #${order.id}</strong><span>Placed ${order.date}</span></div><strong>${formatPrice(order.total)}</strong></div>
      <div class="order-items">${order.items.map(item => `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}"><div><strong>${escapeHtml(item.name)}</strong><span>${formatPrice(item.price)}</span></div>`).join("")}</div>
      <div class="tracking"><span class="complete">Confirmed</span><span class="complete">Packed</span><span class="active">Shipped</span><span>Delivered</span></div>
      <div class="order-status"><span>Current status:</span><strong>${order.status}</strong></div>
    </article>
  `).join("");
}

function renderAdminProducts() {
  const list = document.getElementById("adminProductList");
  list.innerHTML = products.map(product => `
    <article class="admin-product-row">
      <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">
      <div><strong>${escapeHtml(product.name)}</strong><span>${escapeHtml(product.category)} · ${formatPrice(product.price)}</span></div>
      <button class="admin-edit-product" data-id="${product.id}" type="button">Edit</button>
      <button class="admin-delete-product" data-id="${product.id}" type="button">Delete</button>
    </article>
  `).join("") || `<div class="admin-empty">No products available.</div>`;
}
function renderAdminOrders() {
  const orders = getStored(KEYS.orders, []);
  document.getElementById("adminOrderList").innerHTML = orders.length ? orders.map(order =>
    `<article class="admin-order-row"><div><strong>Order #${order.id}</strong><span>${order.date} · ${order.items.length} item(s)</span></div><strong>${formatPrice(order.total)}</strong></article>`
  ).join("") : `<div class="admin-empty">No completed orders yet.</div>`;
}

function openAccount() {
  const session = getStored(KEYS.session, null);
  if (session) {
    document.getElementById("accountTitle").textContent = `Hi, ${session.name}`;
    document.querySelector(".auth-tabs").hidden = true;
    document.getElementById("authForm").hidden = true;
    document.getElementById("accountLinks").hidden = false;
    document.getElementById("adminButton").hidden = session.role !== "admin";
  } else {
    document.querySelector(".auth-tabs").hidden = false;
    document.getElementById("authForm").hidden = false;
    document.getElementById("accountLinks").hidden = true;
  }
  document.getElementById("accountOverlay").classList.add("open");
  document.getElementById("accountOverlay").setAttribute("aria-hidden", "false");
}
function closeAccount() {
  document.getElementById("accountOverlay").classList.remove("open");
  document.getElementById("accountOverlay").setAttribute("aria-hidden", "true");
}

function setAuthMode(mode) {
  document.querySelectorAll(".auth-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.authMode === mode));
  const signup = mode === "signup";
  document.getElementById("nameField").hidden = !signup;
  document.getElementById("roleField").hidden = !signup;
  document.getElementById("authName").required = signup;
  document.getElementById("accountTitle").textContent = signup ? "Create your account" : "Welcome back";
  document.getElementById("authSubmit").textContent = signup ? "Sign up" : "Login";
}

function updateAuthUI() {
  const session = getStored(KEYS.session, null);
  document.getElementById("accountLabel").textContent = session ? session.name : "Account";
  document.getElementById("adminPanel").hidden = !(session && session.role === "admin");
  document.getElementById("adminCustomerCount").textContent = getStored(KEYS.users, []).filter(user => user.role === "customer").length;
  document.getElementById("adminProductCount").textContent = products.length;
    document.getElementById("adminCartCount").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  renderAdminProducts();
  renderAdminOrders();
}

function openProductEdit(product) {
  document.getElementById("editProductId").value = product.id;
  document.getElementById("editProductName").value = product.name;
  document.getElementById("editProductCategory").value = product.category;
  document.getElementById("editProductPrice").value = product.price;
  document.getElementById("editProductMrp").value = product.mrp;
  document.getElementById("editProductRating").value = product.rating;
  document.getElementById("editProductStock").value = product.stock ?? 0;
  document.getElementById("editProductImage").value = product.image;
  document.getElementById("editProductBadge").value = product.badge || "";
  document.getElementById("editProductDescription").value = product.description;
  document.getElementById("productEditOverlay").classList.add("open");
  document.getElementById("productEditOverlay").setAttribute("aria-hidden", "false");
}
function closeProductEdit() {
  document.getElementById("productEditOverlay").classList.remove("open");
  document.getElementById("productEditOverlay").setAttribute("aria-hidden", "true");
}

function renderWishlist() {
  const wished = products.filter(product => wishlist.includes(product.id));
  if (!wished.length) {
    productGrid.innerHTML = `<div class="no-results"><strong>Your wishlist is empty</strong><span>Tap the heart on a product to save it.</span></div>`;
    return;
  }
  document.getElementById("catalogTitle").textContent = "My Wishlist";
  renderProducts(wished);
}

function renderHomeCategoryTiles() {
  const tileContainer = document.getElementById("homeCategoryTiles");
  const categories = [
    ["All", "category-all.jpg"],
    ["Mobiles", "phone.jpg"],
    ["Fashion", "shirt.jpg"],
    ["Women", "women.jpg"],
    ["Men", "men.jpg"],
    ["Dresses", "dress.jpg"],
    ["Footwear", "footwear.jpg"],
    ["Accessories", "accessories.jpg"],
    ["Home Decor", "home-decor.jpg"],
    ["Furniture", "furniture.jpg"],
    ["Beauty", "face-cream.jpg"],
    ["Kids", "kids.jpg"],
    ["Electronics", "headphones.jpg"],
    ["Handbags", "handbags.jpg"]
  ];
  tileContainer.innerHTML = categories.map(([category, image]) => `
    <button class="home-category-tile" data-category="${category}" type="button">
      <img src="images/${image}" alt="${category}">
      <strong>${category}</strong>
    </button>
  `).join("");
}

document.querySelectorAll(".category-tile").forEach(button => button.addEventListener("click", () => setCategory(button.dataset.category)));
document.getElementById("homeCategoryTiles").addEventListener("click", event => {
  const tile = event.target.closest(".home-category-tile");
  if (!tile) return;
  setCategory(tile.dataset.category);
});
document.querySelectorAll(".offer-slide a[data-category]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    setCategory(link.dataset.category);
  });
});
document.querySelectorAll('input[name="price"], input[name="rating"]').forEach(input => input.addEventListener("change", applyFilters));
document.getElementById("sortSelect").addEventListener("change", applyFilters);
document.getElementById("clearFilters").addEventListener("click", () => {
  document.querySelector('input[name="price"][value="all"]').checked = true;
  document.querySelector('input[name="rating"][value="0"]').checked = true;
  document.getElementById("sortSelect").value = "featured";
  applyFilters();
});
document.getElementById("searchInput").addEventListener("input", event => {
  searchQuery = event.target.value.toLowerCase();
  applyFilters();
});
const headerSearchForm = document.getElementById("headerSearchForm");
if (headerSearchForm) {
  headerSearchForm.addEventListener("submit", event => {
    event.preventDefault();
    searchQuery = document.getElementById("searchInput").value.toLowerCase();
    applyFilters();
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    if (!searchQuery.replace(/\s+/g, "").trim()) {
      showToast("Showing all products");
    } else if (!productGrid.children.length || productGrid.querySelector(".no-results")) {
      showToast("No products found");
    } else {
      showToast("Search results updated");
    }
  });
}
document.getElementById("mobileFilterButton").addEventListener("click", () => document.getElementById("filters").classList.toggle("open"));

document.getElementById("wishlistButton").addEventListener("click", event => {
  event.currentTarget.dataset.open = event.currentTarget.dataset.open === "true" ? "false" : "true";
  if (event.currentTarget.dataset.open === "true") {
    renderWishlist();
  } else {
    document.getElementById("catalogTitle").textContent = activeCategory === "All" ? "Popular picks" : activeCategory;
    applyFilters();
  }
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
});

productGrid.addEventListener("click", event => {
  const wishlistButton = event.target.closest(".wishlist-toggle");
  const cardAddButton = event.target.closest(".card-add-cart");
  const cardButton = event.target.closest(".product-card-main");
  if (event.target.closest("#resetSearchResults")) {
    searchQuery = "";
    document.getElementById("searchInput").value = "";
    document.querySelector('input[name="price"][value="all"]').checked = true;
    document.querySelector('input[name="rating"][value="0"]').checked = true;
    setCategory("All");
    showToast("Search and filters cleared");
    return;
  }
  if (wishlistButton) toggleWishlist(Number(wishlistButton.dataset.id));
  if (cardAddButton) {
    const product = products.find(item => item.id === Number(cardAddButton.dataset.id));
    if (product) addToCart(product);
  }
  if (cardButton) openProduct(products.find(product => product.id === Number(cardButton.dataset.id)));
});
document.getElementById("productWishlist").addEventListener("click", () => selectedProduct && toggleWishlist(selectedProduct.id));
document.getElementById("closeProduct").addEventListener("click", closeProduct);
document.getElementById("backFromProduct").addEventListener("click", closeProduct);
document.getElementById("productOverlay").addEventListener("click", event => { if (event.target === event.currentTarget) closeProduct(); });
document.getElementById("productAddCart").addEventListener("click", () => {
  if (!selectedProduct) return;
  const needsSize = ["Fashion", "Dresses", "Footwear", "Women", "Men", "Kids"].includes(selectedProduct.category);
  if (needsSize && !selectedSize) {
    showToast("Please select a size");
    return;
  }
  addToCart({ ...selectedProduct, selectedSize }, detailQuantity);
});
document.getElementById("buyNowButton").addEventListener("click", () => {
  if (!selectedProduct) return;
  const needsSize = ["Fashion", "Dresses", "Footwear", "Women", "Men", "Kids"].includes(selectedProduct.category);
  if (needsSize && !selectedSize) {
    showToast("Please select a size");
    return;
  }
  const items = Array.from({ length: detailQuantity }, () => ({ ...selectedProduct, selectedSize, quantity: 1 }));
  openCheckout(items);
});

document.getElementById("detailQuantityMinus").addEventListener("click", () => {
  if (!selectedProduct) return;
  detailQuantity = Math.max(1, detailQuantity - 1);
  document.getElementById("detailQuantity").textContent = detailQuantity;
  document.getElementById("detailQuantityMinus").disabled = detailQuantity <= 1;
  document.getElementById("detailQuantityPlus").disabled = detailQuantity >= selectedProduct.stock;
});
document.getElementById("detailQuantityPlus").addEventListener("click", () => {
  if (!selectedProduct) return;
  detailQuantity = Math.min(selectedProduct.stock, detailQuantity + 1);
  document.getElementById("detailQuantity").textContent = detailQuantity;
  document.getElementById("detailQuantityMinus").disabled = false;
  document.getElementById("detailQuantityPlus").disabled = detailQuantity >= selectedProduct.stock;
});
document.getElementById("productSizeOptions").addEventListener("click", event => {
  const sizeButton = event.target.closest("button[data-size]");
  if (!sizeButton) return;
  selectedSize = sizeButton.dataset.size;
  document.querySelectorAll("#productSizeOptions button").forEach(button => {
    const active = button === sizeButton;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
});

document.getElementById("similarProductsGrid").addEventListener("click", event => {
  const card = event.target.closest(".similar-card-main");
  if (!card) return;
  const product = products.find(item => item.id === Number(card.dataset.id));
  if (product) openProduct(product);
});
document.getElementById("applyCoupon").addEventListener("click", applyCoupon);
document.getElementById("couponCode").addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    applyCoupon();
  }
});
document.getElementById("reviewForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!selectedProduct) return;
  const rating = Number(document.querySelector('input[name="reviewRating"]:checked')?.value || 0);
  const text = document.getElementById("reviewText").value.trim();
  if (!rating || !text) return;
  const session = getStored(KEYS.session, null);
  const reviews = getStored(KEYS.reviews, []);
  reviews.push({
    id: Date.now(),
    productId: selectedProduct.id,
    name: session ? session.name : "Verified shopper",
    rating,
    text,
    date: new Date().toLocaleDateString("en-IN")
  });
  saveStored(KEYS.reviews, reviews);
  event.currentTarget.reset();
  renderReviews(selectedProduct.id);
  applyFilters();
  showToast("Review posted");
});

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
drawerBackdrop.addEventListener("click", closeCart);
document.getElementById("cartItems").addEventListener("click", event => {
  const removeButton = event.target.closest(".remove-item");
  const minusButton = event.target.closest(".quantity-minus");
  const plusButton = event.target.closest(".quantity-plus");
  if (minusButton) {
    const item = cart[Number(minusButton.dataset.index)];
    if (item.quantity > 1) item.quantity -= 1;
    else cart.splice(Number(minusButton.dataset.index), 1);
    renderCart();
  }
  if (plusButton) {
    const item = cart[Number(plusButton.dataset.index)];
    if (item.quantity < Number(item.stock ?? 0)) item.quantity += 1;
    else showToast("Maximum stock reached");
    renderCart();
  }
  if (removeButton) {
    cart.splice(Number(removeButton.dataset.index), 1);
    renderCart();
  }
});
document.getElementById("checkoutButton").addEventListener("click", () => openCheckout(cart));

document.getElementById("addressForm").addEventListener("submit", event => {
  event.preventDefault();
  setCheckoutStep(1);
});
document.querySelectorAll('input[name="payment"]').forEach(option => {
  option.addEventListener("change", () => {
    const isUpi = document.querySelector('input[name="payment"]:checked').value === "UPI";
    document.getElementById("upiPayment").hidden = !isUpi;
  });
});
document.getElementById("paymentForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!pendingCheckout) pendingCheckout = cart.map(item => ({ ...item }));
  if (!pendingCheckout.length) return;
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const orders = getStored(KEYS.orders, []);
  const subtotal = pendingCheckout.reduce((sum, item) => sum + item.price, 0);
  const discount = getCouponDiscount(subtotal);
  const payable = Math.max(0, subtotal - discount);
  const order = {
    id: Date.now(),
    date: new Date().toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" }),
    items: pendingCheckout,
    subtotal,
    discount,
    total: payable,
    coupon: activeCoupon ? activeCoupon.code : null,
    status: payment === "UPI" ? "Payment to be verified" : "Shipped",
    address: {
      name: document.getElementById("addressName").value,
      phone: document.getElementById("addressPhone").value,
      line: document.getElementById("addressLine").value,
      city: document.getElementById("addressCity").value,
      pin: document.getElementById("addressPin").value
    },
    payment
  };
  orders.unshift(order);
  saveStored(KEYS.orders, orders);
  const boughtIds = new Set(pendingCheckout.map(item => item.id));
  pendingCheckout.forEach(boughtItem => {
    const productIndex = products.findIndex(product => product.id === boughtItem.id);
    if (productIndex >= 0) {
      products[productIndex].stock = Math.max(0, Number(products[productIndex].stock ?? 0) - 1);
    }
  });
  saveStored(KEYS.products, products);
  cart = cart.filter(item => !boughtIds.has(item.id));
  saveStored(KEYS.cart, cart);
  renderCart();
  setCheckoutStep(2);
  latestCheckoutOrder = order;
  const paymentText = payment === "UPI" ? "UPI payment is to be verified." : "Cash on delivery selected.";
  document.getElementById("confirmationText").textContent =
    `Order #${order.id} is confirmed and will be delivered to ${order.address.city}. ${paymentText}`;
  renderAdminOrders();
});
document.getElementById("closeCheckout").addEventListener("click", closeCheckout);
document.getElementById("checkoutOverlay").addEventListener("click", event => { if (event.target === event.currentTarget) closeCheckout(); });
document.getElementById("finishCheckout").addEventListener("click", () => {
  closeCheckout();
  openOrders();
});
document.getElementById("sendWhatsAppOrder").addEventListener("click", () => {
  if (!latestCheckoutOrder) return;
  const order = latestCheckoutOrder;
  const itemLines = order.items.map(item =>
    `- ${item.name} x ${item.quantity ?? 1} = Rs. ${item.price * (item.quantity ?? 1)}`
  ).join("\n");
  const address = `${order.address.name}, ${order.address.line}, ${order.address.city} - ${order.address.pin}, Phone: ${order.address.phone}`;
  const message =
    `Order #${order.id}\n\n` +
    `Items:\n${itemLines}\n\n` +
    `Total: Rs. ${order.total}\n` +
    `Address: ${address}\n` +
    `Payment: ${order.payment}${order.payment === "UPI" ? " (Payment to be verified)" : ""}`;
  window.open(`https://wa.me/91MYNUMBER?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

document.getElementById("accountButton").addEventListener("click", openAccount);
document.getElementById("closeAccount").addEventListener("click", closeAccount);
document.getElementById("accountOverlay").addEventListener("click", event => { if (event.target === event.currentTarget) closeAccount(); });
document.querySelectorAll(".auth-tab").forEach(tab => tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode)));
document.getElementById("authForm").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("authEmail").value.trim().toLowerCase();
  const password = document.getElementById("authPassword").value;
  const users = getStored(KEYS.users, []);
  const mode = document.querySelector(".auth-tab.active").dataset.authMode;
  if (mode === "signup") {
    const name = document.getElementById("authName").value.trim();
    if (!name || users.some(user => user.email === email)) {
      document.getElementById("authError").textContent = users.some(user => user.email === email) ? "This email is already registered." : "Please enter your name.";
      return;
    }
    const user = { id: Date.now(), name, email, password, role: document.getElementById("authRole").value };
    users.push(user);
    saveStored(KEYS.users, users);
    saveStored(KEYS.session, { id: user.id, name: user.name, email: user.email, role: user.role });
  } else {
    const user = users.find(item => item.email === email && item.password === password);
    if (!user) {
      document.getElementById("authError").textContent = "Incorrect email or password.";
      return;
    }
    saveStored(KEYS.session, { id: user.id, name: user.name, email: user.email, role: user.role });
  }
  closeAccount();
  updateAuthUI();
  showToast("Welcome to Shopifya");
});
document.getElementById("logoutButton").addEventListener("click", () => {
  localStorage.removeItem(KEYS.session);
  closeAccount();
  updateAuthUI();
});
document.getElementById("myOrdersButton").addEventListener("click", openOrders);
document.getElementById("closeOrders").addEventListener("click", closeOrders);
document.getElementById("ordersOverlay").addEventListener("click", event => { if (event.target === event.currentTarget) closeOrders(); });
document.getElementById("adminButton").addEventListener("click", () => {
  closeAccount();
  document.getElementById("adminPanel").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("adminProductList").addEventListener("click", event => {
  const edit = event.target.closest(".admin-edit-product");
  const remove = event.target.closest(".admin-delete-product");
  if (edit) {
    const product = products.find(item => item.id === Number(edit.dataset.id));
    if (product) openProductEdit(product);
  }
  if (remove) {
    const id = Number(remove.dataset.id);
    const product = products.find(item => item.id === id);
    if (product && window.confirm(`Delete "${product.name}"? Existing carts and orders will be kept.`)) {
      products = products.filter(item => item.id !== id);
      const deleted = getStored(KEYS.deletedProducts, []);
      if (!deleted.includes(id)) {
        deleted.push(id);
        saveStored(KEYS.deletedProducts, deleted);
      }
      saveStored(KEYS.products, products);
      applyFilters();
      updateAuthUI();
    }
  }
});
document.getElementById("closeProductEdit").addEventListener("click", closeProductEdit);
document.getElementById("productEditOverlay").addEventListener("click", event => { if (event.target === event.currentTarget) closeProductEdit(); });
document.getElementById("productEditForm").addEventListener("submit", event => {
  event.preventDefault();
  const id = Number(document.getElementById("editProductId").value);
  const index = products.findIndex(product => product.id === id);
  if (index < 0) return;
  products[index] = {
    ...products[index],
    name: document.getElementById("editProductName").value.trim(),
    category: document.getElementById("editProductCategory").value,
    price: Number(document.getElementById("editProductPrice").value),
    mrp: Number(document.getElementById("editProductMrp").value),
    rating: Number(document.getElementById("editProductRating").value),
    stock: Number(document.getElementById("editProductStock").value),
    image: document.getElementById("editProductImage").value.trim(),
    badge: document.getElementById("editProductBadge").value.trim(),
    description: document.getElementById("editProductDescription").value.trim()
  };
  saveStored(KEYS.products, products);
  applyFilters();
  updateAuthUI();
  closeProductEdit();
  showToast("Product updated");
});

document.getElementById("closeTopStrip").addEventListener("click", event => event.currentTarget.parentElement.remove());

document.addEventListener("invalid", event => {
  if (event.target.matches("input, textarea, select")) {
    event.target.setAttribute("aria-invalid", "true");
  }
}, true);

const assistantPanel = document.getElementById("assistantPanel");
const assistantMessages = document.getElementById("assistantMessages");

document.getElementById("assistantLauncher").addEventListener("click", () => {
  assistantPanel.classList.add("open");
  assistantPanel.setAttribute("aria-hidden", "false");
  document.getElementById("assistantInput").focus();
});
document.getElementById("closeAssistant").addEventListener("click", () => {
  assistantPanel.classList.remove("open");
  assistantPanel.setAttribute("aria-hidden", "true");
});

document.getElementById("assistantForm").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("assistantInput");
  const message = input.value.trim();
  if (!message) return;
  assistantMessages.insertAdjacentHTML("beforeend", `<div class="assistant-message user">${escapeHtml(message)}</div>`);
  input.value = "";

  const lower = message.toLowerCase();
  const categories = ["mobiles", "fashion", "home", "beauty", "electronics", "accessories", "women", "men", "dresses", "footwear", "handbags", "home decor", "furniture", "kids"];
  const category = categories.find(name => lower.includes(name)) || null;
  const budgetMatch = lower.match(/(?:rs\.?|rupees?|budget|under|below|within)?\s*(\d[\d,]*)/);
  const budget = budgetMatch ? Number(budgetMatch[1].replace(/,/g, "")) : null;

  let matches = products.filter(product => (!category || product.category.toLowerCase() === category) && (!budget || product.price <= budget));
  matches.sort((a, b) => getProductRating(b) - getProductRating(a));
  matches = matches.slice(0, 3);

  let reply;
  if (!category && !budget) {
    reply = "Tell me a category and budget, for example: <b>Mobiles under 10000</b> or <b>Beauty under 1000</b>.";
  } else if (!matches.length) {
    reply = `I couldn't find a ${category || "product"}${budget ? ` under ${formatPrice(budget)}` : ""}. Try a higher budget or a different category.`;
  } else {
    reply = `For ${category || "you"}${budget ? ` under ${formatPrice(budget)}` : ""}, I suggest:<br>` +
      matches.map(product => `<button class="assistant-product" data-id="${product.id}" type="button"><b>${escapeHtml(product.name)}</b><span>${formatPrice(product.price)}</span></button>`).join("");
  }
  assistantMessages.insertAdjacentHTML("beforeend", `<div class="assistant-message bot">${reply}</div>`);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
});

assistantMessages.addEventListener("click", event => {
  const suggestion = event.target.closest(".assistant-product");
  if (!suggestion) return;
  const product = products.find(item => item.id === Number(suggestion.dataset.id));
  if (product) openProduct(product);
});

const slides = [...document.querySelectorAll(".offer-slide")];
const dots = document.getElementById("bannerDots");
let slideIndex = 0;
dots.innerHTML = slides.map((_, index) => `<button class="${index === 0 ? "active" : ""}" data-index="${index}" aria-label="Show offer ${index + 1}" type="button"></button>`).join("");
function showSlide(index) {
  slideIndex = index;
  slides.forEach((slide, slidePosition) => slide.classList.toggle("active", slidePosition === index));
  [...dots.children].forEach((dot, dotPosition) => dot.classList.toggle("active", dotPosition === index));
}
dots.addEventListener("click", event => {
  const dot = event.target.closest("button");
  if (dot) showSlide(Number(dot.dataset.index));
});
window.setInterval(() => showSlide((slideIndex + 1) % slides.length), 4500);

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  closeProduct();
  closeCart();
  closeAccount();
  closeOrders();
  closeCheckout();
  closeProductEdit();
  assistantPanel.classList.remove("open");
  assistantPanel.setAttribute("aria-hidden", "true");
});

renderCart();
applyFilters();
updateAuthUI();
renderHomeCategoryTiles();
