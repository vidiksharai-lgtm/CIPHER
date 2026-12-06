/* ==========================================================================
   CIPHER — THE WORLD'S MOST USELESS COMPANY
   Tagline: "Making Uselessness Useful."
   Shared API, Static Fallback, Quick View Modal, Header & Footer Engine
   ========================================================================== */

window.CIPHER = (() => {
  const CATEGORIES = [
    'Useless Fashion',
    'Weird Gadgets',
    'Funny Home Products',
    'Useless Kitchen Items',
    'Ridiculous Accessories',
    'Totally Unnecessary Products'
  ];

  const TRACKING_STAGES = [
    'Ordered',
    'Confirmed',
    'Shipped',
    'Out for Delivery',
    'Delivered'
  ];

  const KEYS = {
    user: 'cipher_session_user_v4',
    token: 'cipher_session_token_v4',
    cart: 'cipher_cart_v4',
    wishlist: 'cipher_guest_wishlist_v4',
    coupon: 'cipher_coupon_v4',
    lastOrder: 'cipher_last_order_v4',
    addresses: 'cipher_addresses_v4',
    pickup: 'cipher_selected_pickup_v4'
  };

  const PICKUP_LOCATIONS = [
    { id: 'hub-blr-indiranagar', name: 'CIPHER Flagship Vault — Indiranagar', city: 'Bengaluru', address: '100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038', lat: 12.9784, lng: 77.6408, hours: '10:00 AM – 9:30 PM (Daily)', lockerCode: 'BLR-001', stockNote: 'Full stock of Invisible Umbrellas & Bottled Silence' },
    { id: 'hub-blr-koramangala', name: 'CIPHER Express Shelf — Koramangala', city: 'Bengaluru', address: '80 Feet Road, 4th Block, Koramangala, Bengaluru 560034', lat: 12.9352, lng: 77.6245, hours: '10:30 AM – 9:00 PM (Daily)', lockerCode: 'BLR-002', stockNote: 'Instant BOGO pickup locker available' },
    { id: 'hub-blr-mgroad', name: 'CIPHER Metro Kiosk — MG Road', city: 'Bengaluru', address: 'Church Street Junction, MG Road Metro, Bengaluru 560001', lat: 12.9756, lng: 77.6066, hours: '9:00 AM – 10:00 PM (Mon–Sun)', lockerCode: 'BLR-003', stockNote: '30-second empty box handover guarantee' },
    { id: 'hub-blr-whitefield', name: 'CIPHER Tech Park Booth — Whitefield', city: 'Bengaluru', address: 'ITPL Main Road, Brookefield, Whitefield, Bengaluru 560066', lat: 12.9698, lng: 77.7499, hours: '11:00 AM – 8:30 PM (Daily)', lockerCode: 'BLR-004', stockNote: 'Ideal for USB Nothing Machines & Dead Mice' },
    { id: 'hub-bom-bandra', name: 'CIPHER Atelier Pickup — Bandra West', city: 'Mumbai', address: 'Hill Road, Bandra West, Mumbai, Maharashtra 400050', lat: 19.0596, lng: 72.8295, hours: '10:00 AM – 9:30 PM (Daily)', lockerCode: 'BOM-001', stockNote: 'Luxury gift wrap for Pre-Melted Ice included' },
    { id: 'hub-del-cp', name: 'CIPHER Zero Lounge — Connaught Place', city: 'Delhi', address: 'Block B, Inner Circle, Connaught Place, New Delhi 110001', lat: 28.6315, lng: 77.2167, hours: '10:00 AM – 9:00 PM (Daily)', lockerCode: 'DEL-001', stockNote: 'Certified zero-utility dispatch desk' },
    { id: 'hub-hyd-jubilee', name: 'CIPHER Pointless Pod — Jubilee Hills', city: 'Hyderabad', address: 'Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033', lat: 17.4326, lng: 78.4071, hours: '10:30 AM – 9:30 PM (Daily)', lockerCode: 'HYD-001', stockNote: 'Same-day banana phone case pickup' }
  ];

  const CATALOG = [
    {
      id: 'invisible-umbrella',
      name: 'Invisible Umbrella',
      category: 'Useless Fashion',
      price: 699,
      mrp: 1399,
      badge: '50% OFF',
      funnyBadge: 'Worst Seller',
      availability: 'In Stock (Gets You Wet)',
      rating: 4.9,
      reviewsCount: 1240,
      image: 'assets/invisible-umbrella.jpg',
      tagline: 'Architectural stainless ribs and ebony handle with 0% fabric canopy. Stay soaked with class.',
      description: 'Why block rain when you can display minimalist umbrella geometry above your head? Guaranteed 0% waterproof protection and 100% confused stares.',
      specs: [['Canopy Coverage', '0.00%'], ['Wind Drag', 'Zero'], ['Offer', '50% OFF + Buy 1 Get 1']],
      reviews: [{ author: 'Sneha R. (Bengaluru)', rating: 5, comment: 'Drenched in 4 seconds, looked super stylish doing it.', date: '05 Dec 2026' }]
    },
    {
      id: 'waterproof-sponge',
      name: 'Waterproof Sponge',
      category: 'Useless Kitchen Items',
      price: 299,
      mrp: 599,
      badge: '50% OFF',
      funnyBadge: '100% Useless',
      availability: 'In Stock (Always Dry)',
      rating: 4.9,
      reviewsCount: 1890,
      image: 'assets/products/waterproof-sponge.jpg',
      tagline: 'Hydrophobic kitchen sponge that repels 100% of water, soap, and responsibility.',
      description: 'Coated in aerospace-grade water-repellent foam so it glides effortlessly around spills without absorbing a single drop.',
      specs: [['Absorption', '0.0 ml'], ['Dishwashing Help', 'None'], ['Offer', 'Buy 1 Get 1 Free']],
      reviews: [{ author: 'Ananya P. (Chennai)', rating: 5, comment: 'Pushed my spilled chai cleanly onto the floor. 5/5!', date: '05 Dec 2026' }]
    },
    {
      id: 'usb-nothing',
      name: 'USB-Powered Nothing Machine',
      category: 'Weird Gadgets',
      price: 799,
      mrp: 1599,
      badge: '50% OFF',
      funnyBadge: 'Totally Unnecessary',
      availability: 'In Stock (Draws Power)',
      rating: 4.8,
      reviewsCount: 930,
      image: 'assets/products/usb-nothing.jpg',
      fit: 'contain',
      tagline: 'Plugs into any laptop port, exposes sleek transparent circuitry, and accomplishes zero tasks.',
      description: 'Consumes 5V of premium electricity purely to look busy on your desk while executing zero computations.',
      specs: [['Storage Used', '0 Bytes'], ['Circuit Role', 'Pure Decoration'], ['Offer', '50% OFF']],
      reviews: [{ author: 'Kabir D. (Delhi)', rating: 5, comment: 'My manager thinks it is an AI accelerator!', date: '03 Dec 2026' }]
    },
    {
      id: 'self-stirring-cup',
      name: 'Self-Stirring Empty Cup',
      category: 'Useless Kitchen Items',
      price: 449,
      mrp: 899,
      badge: '50% OFF',
      funnyBadge: 'Why Does This Exist?',
      availability: 'In Stock (Air Only)',
      rating: 4.7,
      reviewsCount: 720,
      image: 'assets/products/self-stirring-cup.jpg',
      tagline: 'Built-in vortex rotor spins pure air inside a borosilicate tumbler on a sleek dock.',
      description: 'Enjoy the hypnotic spin of invisible oxygen without the messy inconvenience of coffee or tea.',
      specs: [['Liquid Capacity', 'Best Kept Empty'], ['Rotor Speed', '1,200 Air Turns'], ['Offer', 'Buy 1 Get 1 Free']],
      reviews: [{ author: 'Meera T. (Mumbai)', rating: 5, comment: 'Keeps my invisible espresso wonderfully mixed.', date: '02 Dec 2026' }]
    },
    {
      id: 'unwearable-slippers',
      name: 'Unwearable Spiked Slippers',
      category: 'Useless Fashion',
      price: 499,
      mrp: 999,
      badge: '50% OFF',
      funnyBadge: 'Worst Seller',
      availability: 'Only 3 Pairs Left',
      rating: 4.6,
      reviewsCount: 410,
      image: 'assets/products/unwearable-slippers.jpg',
      tagline: 'Minimalist matte slides featuring brushed metal pyramid studs directly across the footbed.',
      description: 'Guaranteed to keep house guests from ever borrowing your indoor slippers again.',
      specs: [['Comfort Rating', '-40 / 10'], ['Steps Walked', '0 Max'], ['Offer', '50% OFF']],
      reviews: [{ author: 'Dev K. (Jaipur)', rating: 4, comment: 'Looks bold next to the shoe rack. Never wore them!', date: '01 Dec 2026' }]
    },
    {
      id: 'banana-case',
      name: 'Giant Banana Phone Case',
      category: 'Ridiculous Accessories',
      price: 399,
      mrp: 799,
      badge: '50% OFF',
      funnyBadge: 'Totally Unnecessary',
      availability: 'In Stock (Zero Pocket Fit)',
      rating: 4.9,
      reviewsCount: 1560,
      image: 'assets/products/banana-case.jpg',
      tagline: 'Curved matte silicone banana dock with zero camera, mic, or charging cutouts.',
      description: 'Protect your smartphone inside an oversized tropical fruit that fits zero jeans pockets.',
      specs: [['Pocket Compatibility', '0%'], ['Potassium', '0 mg'], ['Offer', 'Buy 1 Get 1 Free']],
      reviews: [{ author: 'Tara V. (Hyderabad)', rating: 5, comment: 'Dropped my phone, slipped on the case instead!', date: '04 Dec 2026' }]
    },
    {
      id: 'transparent-socks',
      name: '100% Transparent Socks',
      category: 'Useless Fashion',
      price: 249,
      mrp: 499,
      badge: '50% OFF',
      funnyBadge: '100% Useless',
      availability: 'In Stock (Crystal Clear)',
      rating: 4.8,
      reviewsCount: 1120,
      image: 'assets/products/transparent-socks.jpg',
      tagline: 'Crystal-clear glossy TPU socks that showcase your toes and trap authentic humidity.',
      description: 'Why hide your feet inside cozy cotton when everyone in the elevator can admire every toe?',
      specs: [['Warmth', '0.0%'], ['Breathability', 'Optional'], ['Offer', '50% OFF']],
      reviews: [{ author: 'Arjun M. (Mumbai)', rating: 5, comment: 'Instantly turned my sneakers into an aquarium.', date: '05 Dec 2026' }]
    },
    {
      id: 'anti-gravity-weight',
      name: 'Frictionless Orb Paperweight',
      category: 'Funny Home Products',
      price: 649,
      mrp: 1299,
      badge: '50% OFF',
      funnyBadge: 'Why Does This Exist?',
      availability: 'In Stock (Rolls Everywhere)',
      rating: 4.9,
      reviewsCount: 840,
      image: 'assets/products/anti-gravity-weight.jpg',
      fit: 'contain',
      tagline: 'Collector crystal sphere engineered to gracefully slide off any stack of urgent documents.',
      description: 'Instead of keeping messy papers anchored down, it admires itself while papers blow across the room.',
      specs: [['Papers Held', '0'], ['Grip Coefficient', '0.01'], ['Offer', '50% OFF']],
      reviews: [{ author: 'Neha G. (Kolkata)', rating: 5, comment: 'Stunning floral glass ball, my desk papers still flew away.', date: '03 Dec 2026' }]
    },
    {
      id: 'silent-alarm',
      name: 'Silent Alarm Clock',
      category: 'Funny Home Products',
      price: 549,
      mrp: 1099,
      badge: '50% OFF',
      funnyBadge: 'Worst Seller',
      availability: 'In Stock (Zero Ringing)',
      rating: 5.0,
      reviewsCount: 2340,
      image: 'assets/products/silent-alarm.jpg',
      tagline: 'Classic twin-bell metal desk clock engineered without a bell striker so it never wakes you.',
      description: 'Wakes you up with zero decibels and gentle moral encouragement while you sleep past 11:00 AM.',
      specs: [['Alarm Volume', '0.0 dB'], ['Bell Striker', 'Removed'], ['Offer', 'Buy 1 Get 1 Free']],
      reviews: [{ author: 'Vikram B. (Kochi)', rating: 5, comment: 'Slept through 3 exams peacefully. 5 stars!', date: '05 Dec 2026' }]
    },
    {
      id: 'digital-nothing-box',
      name: 'Digital Nothing Box',
      category: 'Totally Unnecessary Products',
      price: 999,
      mrp: 1999,
      badge: '50% OFF',
      funnyBadge: '100% Useless',
      availability: '1 Left (Air Included)',
      rating: 4.9,
      reviewsCount: 510,
      image: 'assets/hero-vitrine.jpg',
      tagline: 'Museum-grade glass vitrine safeguarding pure unbothered empty space inside.',
      description: 'Spotlight absolutely nothing in your living room with our illuminated collector Nothing Box.',
      specs: [['Contents', '100% Empty Air'], ['Prestige', 'Infinite'], ['Offer', '50% OFF']],
      reviews: [{ author: 'Priya N. (Bengaluru)', rating: 5, comment: 'Guests keep asking what invisible sculpture is inside!', date: '04 Dec 2026' }]
    },
    {
      id: 'smart-spoon',
      name: 'Minimalist Manual Smart Spoon',
      category: 'Useless Kitchen Items',
      price: 349,
      mrp: 699,
      badge: '50% OFF',
      funnyBadge: 'Totally Unnecessary',
      availability: 'In Stock (Requires App)',
      rating: 4.7,
      reviewsCount: 680,
      image: 'assets/products/smart-spoon.jpg',
      fit: 'contain',
      tagline: 'Brushed steel soup spoon whose handle refuses Bluetooth connection until your soup gets cold.',
      description: 'Elevate everyday eating into a thrilling software license agreement with zero hardware sensors inside.',
      specs: [['Soup Scoop', '12 ml (Offline)'], ['Smart Chips Inside', '0'], ['Offer', '50% OFF']],
      reviews: [{ author: 'Karan J. (Chandigarh)', rating: 5, comment: 'My dal got cold waiting for firmware sync. Love it!', date: '02 Dec 2026' }]
    },
    {
      id: 'cursorless-mouse',
      name: 'Sensor-Free Wireless Mouse',
      category: 'Weird Gadgets',
      price: 599,
      mrp: 1199,
      badge: '50% OFF',
      funnyBadge: 'Totally Unnecessary',
      availability: 'In Stock (Zero DPI)',
      rating: 4.8,
      reviewsCount: 890,
      image: 'assets/products/cursorless-mouse.jpg',
      fit: 'contain',
      tagline: 'Ergonomic wireless mouse plus USB receiver engineered with 0 DPI so your cursor never moves.',
      description: 'Perfect for deep work: click around comfortably all afternoon without accidentally closing spreadsheets.',
      specs: [['Optical DPI', '0 DPI'], ['Wrong Clicks', 'Zero'], ['Offer', '50% OFF + BOGO']],
      reviews: [{ author: 'Siddharth M. (Noida)', rating: 5, comment: 'Scroll wheel feels buttery smooth while doing nothing.', date: '05 Dec 2026' }]
    },
    {
      id: 'solar-flashlight',
      name: 'Solar-Powered Night Flashlight',
      category: 'Weird Gadgets',
      price: 749,
      mrp: 1499,
      badge: '50% OFF',
      funnyBadge: 'Why Does This Exist?',
      availability: 'In Stock (Sun Required)',
      rating: 4.9,
      reviewsCount: 1150,
      image: 'assets/products/solar-flashlight.jpg',
      fit: 'contain',
      tagline: 'Real-time direct solar torch with no battery—works brightest in broad noon sunlight.',
      description: 'Zero internal battery storage ensures crisp illumination exclusively when the sun is already up.',
      specs: [['Night Output', '0 Lumens'], ['Daylight Output', 'Pointless'], ['Offer', '50% OFF']],
      reviews: [{ author: 'Aarav T. (Ahmedabad)', rating: 5, comment: 'Tried checking under my bed at night. Still pitch dark!', date: '04 Dec 2026' }]
    },
    {
      id: 'bottled-silence',
      name: 'Bottled 3:14 AM Silence',
      category: 'Totally Unnecessary Products',
      price: 499,
      mrp: 999,
      badge: '50% OFF',
      funnyBadge: '100% Useless',
      availability: 'In Stock (Unopened)',
      rating: 4.9,
      reviewsCount: 1420,
      image: 'assets/bottled-silence.jpg',
      tagline: 'Hand-sealed crystal jar containing pure library silence. Open once to immediately ruin it.',
      description: 'Captured at 3:14 AM during peak quietness. Keep sealed on a shelf for maximum aesthetic peace.',
      specs: [['Audio Level', '0.00 dB'], ['Uses', '0 (Do Not Open)'], ['Offer', 'Buy 1 Get 1 Free']],
      reviews: [{ author: 'Arjun M. (Mumbai)', rating: 5, comment: 'Opened it in class. Nobody noticed. 5/5.', date: '05 Dec 2026' }]
    },
    {
      id: 'unfinished-notebook',
      name: 'Unfinished Strategy Notebook',
      category: 'Totally Unnecessary Products',
      price: 399,
      mrp: 799,
      badge: '50% OFF',
      funnyBadge: 'Totally Unnecessary',
      availability: 'In Stock (Half Missing)',
      rating: 4.8,
      reviewsCount: 790,
      image: 'assets/unfinished-notebook.jpg',
      tagline: '38 blank pages followed by 102 missing ones, honoring every project you quit halfway.',
      description: 'Arrives pre-abandoned mid-binding so you never feel guilty about leaving half a notebook blank.',
      specs: [['Intact Pages', '38'], ['Missing Pages', '102'], ['Offer', '50% OFF']],
      reviews: [{ author: 'Riya S. (Pune)', rating: 5, comment: 'Finally a notebook that matches my productivity.', date: '04 Dec 2026' }]
    },
    {
      id: 'pre-melted-ice',
      name: 'Pre-Melted Ice Cubes (Set of 6)',
      category: 'Useless Kitchen Items',
      price: 299,
      mrp: 599,
      badge: '50% OFF',
      funnyBadge: 'Why Does This Exist?',
      availability: 'In Stock (24°C Liquid)',
      rating: 5.0,
      reviewsCount: 3110,
      image: 'assets/pre-melted-ice.jpg',
      tagline: 'Six artisanally thawed room-temperature water cubes in brushed steel with silver tongs.',
      description: 'Zero freezer burn, zero waiting to melt—just pure, refreshing ambient tap water served luxuriously.',
      specs: [['Temperature', '24°C Room Temp'], ['State', 'Liquid'], ['Offer', 'Buy 1 Get 1 Free']],
      reviews: [{ author: 'Ananya P. (Chennai)', rating: 5, comment: 'Zero frostbite risk!', date: '05 Dec 2026' }]
    },
    {
      id: 'mute-speaker',
      name: '0 dB Acoustic Silence Speaker',
      category: 'Weird Gadgets',
      price: 849,
      mrp: 1699,
      badge: '50% OFF',
      funnyBadge: 'Totally Unnecessary',
      availability: 'In Stock (Always Quiet)',
      rating: 4.8,
      reviewsCount: 1280,
      image: 'assets/products/mute-speaker.jpg',
      tagline: 'Wireless cylindrical speaker engineered to output crisp, distortion-free zero decibels.',
      description: 'Blast absolute quiet at 100% volume without ever bothering your neighbours or roommates.',
      specs: [['Max Output', '0.00 dB'], ['Bass', 'Imaginary'], ['Offer', '50% OFF']],
      reviews: [{ author: 'Rohan S. (Hyderabad)', rating: 5, comment: 'Played silence all night. Peaceful!', date: '05 Dec 2026' }]
    }
  ];

  function readJSON(k, fallback) {
    try {
      const v = localStorage.getItem(k);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
      // Ignore
    }
  }

  function formatINR(amount) {
    return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
  }

  function staticFallback(path, options) {
    const body = options.body ? JSON.parse(options.body) : {};
    const usersKey = 'cipher_users_v4';
    const ordersKey = 'cipher_orders_v4';
    const prodsKey = 'cipher_products_v4';

    const getProds = () => readJSON(prodsKey, CATALOG);
    const getUsers = () => {
      const list = readJSON(usersKey, null);
      if (list) return list;
      const seed = [{
        id: 'usr_demo',
        name: 'Vidiksha Rao',
        username: 'vidiksha',
        email: 'vidiksha@cipher.in',
        phone: '+91 98765 43210',
        address: 'Indiranagar, Bengaluru, Karnataka - 560038',
        bio: 'Making Uselessness Useful.',
        password: 'cipher123',
        wishlist: ['invisible-umbrella', 'bottled-silence'],
        createdAt: '05 Dec 2026'
      }];
      writeJSON(usersKey, seed);
      return seed;
    };

    if (path === '/api/products') return { ok: true, products: getProds() };
    if (path === '/api/reviews') {
      const prods = getProds();
      const prod = prods.find((p) => p.id === body.productId);
      if (!prod) throw new Error('Product not found');
      prod.reviews = [{ author: body.author, rating: body.rating, comment: body.comment, date: 'Today' }, ...(prod.reviews || [])];
      prod.reviewsCount = Number(prod.reviewsCount || 0) + 1;
      writeJSON(prodsKey, prods);
      return { ok: true, product: prod };
    }
    if (path === '/api/auth/signup') {
      const users = getUsers();
      const email = String(body.email || '').trim().toLowerCase();
      const uname = String(body.username || email.split('@')[0]).trim().toLowerCase();
      if (users.some((u) => u.email === email)) throw new Error('Email is already registered.');
      const newUser = {
        id: `usr_${Date.now()}`,
        name: body.name,
        username: uname,
        email,
        phone: body.phone || '',
        address: body.address || '',
        bio: 'Making Uselessness Useful.',
        password: body.password,
        wishlist: [],
        createdAt: 'Today'
      };
      users.push(newUser);
      writeJSON(usersKey, users);
      const { password: _, ...safe } = newUser;
      return { ok: true, user: safe };
    }
    if (path.startsWith('/api/pickup-locations')) {
      return { ok: true, locations: PICKUP_LOCATIONS };
    }
    if (path === '/api/auth/logout') {
      return { ok: true };
    }
    if (path === '/api/auth/login') {
      const ident = String(body.identifier || '').trim().toLowerCase();
      const u = getUsers().find((x) => x.username === ident || x.email === ident);
      if (!u) throw new Error('Account not found. Please sign up first.');
      if (u.password !== body.password) throw new Error('Incorrect password.');
      const { password: _, ...safe } = u;
      return { ok: true, user: safe };
    }
    if (path === '/api/profile') {
      const users = getUsers();
      const u = users.find((x) => x.username === body.username);
      if (!u) throw new Error('User not found');
      u.name = body.name;
      u.email = body.email;
      u.phone = body.phone;
      u.address = body.address;
      u.bio = body.bio;
      writeJSON(usersKey, users);
      const { password: _, ...safe } = u;
      return { ok: true, user: safe };
    }
    if (path.startsWith('/api/orders/advance')) {
      const orders = readJSON(ordersKey, []);
      const ord = orders.find((o) => o.orderId === body.orderId);
      if (!ord) throw new Error('Order not found');
      const idx = TRACKING_STAGES.indexOf(ord.status);
      if (idx >= 0 && idx < TRACKING_STAGES.length - 1) ord.status = TRACKING_STAGES[idx + 1];
      writeJSON(ordersKey, orders);
      return { ok: true, order: ord };
    }
    if (path.startsWith('/api/orders')) {
      if (options.method === 'POST') {
        const orders = readJSON(ordersKey, []);
        const newOrder = { orderId: `CIPHER-${Math.floor(1000 + Math.random() * 9000)}`, ...body, status: 'Ordered', createdAt: '05 Dec 2026' };
        orders.unshift(newOrder);
        writeJSON(ordersKey, orders);
        return { ok: true, order: newOrder };
      }
      return { ok: true, orders: readJSON(ordersKey, []) };
    }
    return { ok: true };
  }

  async function apiRequest(path, options = {}) {
    try {
      const res = await fetch(path, {
        headers: { 'Content-Type': 'application/json' },
        ...options
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        return staticFallback(path, options);
      }
      const data = await res.json();
      if (!res.ok || data.ok === false) {
        throw new Error(data.error || 'Request failed');
      }
      return data;
    } catch (err) {
      if (err instanceof TypeError || /Unexpected token|Failed to fetch|JSON/i.test(err.message)) {
        return staticFallback(path, options);
      }
      throw err;
    }
  }

  function getUser() { return readJSON(KEYS.user, null); }
  function getToken() { return readJSON(KEYS.token, null); }
  function setToken(t) { if (t) writeJSON(KEYS.token, t); else localStorage.removeItem(KEYS.token); }
  function setUser(u, token) {
    if (u) writeJSON(KEYS.user, u);
    else localStorage.removeItem(KEYS.user);
    if (token !== undefined) setToken(token);
  }
  async function logoutUser() {
    const token = getToken();
    try {
      await apiRequest('/api/auth/logout', { method: 'POST', body: JSON.stringify({ token }) });
    } catch { /* ignore */ }
    setUser(null, null);
  }
  function getSelectedPickup() { return readJSON(KEYS.pickup, null); }
  function setSelectedPickup(hub) {
    if (hub) writeJSON(KEYS.pickup, hub);
    else localStorage.removeItem(KEYS.pickup);
  }
  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
  }
  async function fetchPickupLocations(q = '', lat = null, lng = null) {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (lat != null && lng != null) {
      params.set('lat', String(lat));
      params.set('lng', String(lng));
    }
    const qs = params.toString();
    try {
      const data = await apiRequest(`/api/pickup-locations${qs ? `?${qs}` : ''}`);
      if (data.locations && data.locations.length) return data.locations;
    } catch { /* fallback below */ }
    let list = PICKUP_LOCATIONS.map((h) => ({
      ...h,
      distanceKm: lat != null && lng != null ? haversineKm(lat, lng, h.lat, h.lng) : null
    }));
    if (q) {
      const ql = q.toLowerCase();
      list = list.filter((h) => `${h.name} ${h.city} ${h.address}`.toLowerCase().includes(ql));
    }
    if (lat != null && lng != null) list.sort((a, b) => (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999));
    return list;
  }
  function getWishlistIds() { const u = getUser(); return u ? (u.wishlist || []) : readJSON(KEYS.wishlist, []); }

  async function toggleWishlist(productId) {
    const u = getUser();
    if (u) {
      try {
        const res = await apiRequest('/api/wishlist', {
          method: 'POST',
          body: JSON.stringify({ username: u.username, productId })
        });
        u.wishlist = res.wishlist;
        setUser(u);
        syncHeaderCounts();
        return u.wishlist.includes(productId);
      } catch { /* fallback */ }
    }
    const list = readJSON(KEYS.wishlist, []);
    const exists = list.includes(productId);
    const updated = exists ? list.filter((id) => id !== productId) : [...list, productId];
    if (u) { u.wishlist = updated; setUser(u); } else writeJSON(KEYS.wishlist, updated);
    syncHeaderCounts();
    return !exists;
  }

  function getCart() { return readJSON(KEYS.cart, []); }
  function saveCart(cart) { writeJSON(KEYS.cart, cart); syncHeaderCounts(); }
  function addToCart(product, qty = 1) {
    const cart = getCart();
    const existing = cart.find((c) => c.id === product.id);
    if (existing) existing.qty += qty;
    else cart.push({ id: product.id, name: product.name, price: product.price, mrp: product.mrp, image: product.image || null, motif: product.motif || null, qty });
    saveCart(cart);
  }
  function getCartCount() { return getCart().reduce((sum, i) => sum + i.qty, 0); }
  function getCoupon() { return readJSON(KEYS.coupon, null); }
  function setCoupon(code) { writeJSON(KEYS.coupon, code); }
  function getLastOrder() { return readJSON(KEYS.lastOrder, null); }
  function saveLastOrder(ord) { writeJSON(KEYS.lastOrder, ord); }

  function getSavedAddresses() {
    return readJSON(KEYS.addresses, [
      { label: 'Home', line: '42, 12th Main, Indiranagar, Bengaluru, Karnataka - 560038' },
      { label: 'Office (Empty Desk)', line: 'Floor 4, Tech Park, Outer Ring Road, Bengaluru - 560103' }
    ]);
  }
  function saveAddresses(list) { writeJSON(KEYS.addresses, list); }

  async function fetchProducts() {
    try {
      const data = await apiRequest('/api/products');
      return data.products && data.products.length >= 12 ? data.products : CATALOG;
    } catch {
      return CATALOG;
    }
  }

  async function submitReview(productId, author, rating, comment) {
    const data = await apiRequest('/api/reviews', {
      method: 'POST',
      body: JSON.stringify({ productId, author, rating, comment })
    });
    return data.product;
  }

  async function fetchOrders() {
    const u = getUser();
    const qs = u ? `?username=${encodeURIComponent(u.username)}` : '';
    const data = await apiRequest(`/api/orders${qs}`);
    return data.orders || [];
  }

  async function placeOrder(payload) {
    const data = await apiRequest('/api/orders', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    saveLastOrder(data.order);
    saveCart([]);
    setCoupon(null);
    return data.order;
  }

  async function advanceOrderStatus(orderId) {
    const data = await apiRequest('/api/orders/advance', {
      method: 'POST',
      body: JSON.stringify({ orderId })
    });
    return data.order;
  }

  function renderProductVisual(product) {
    const src = product.image || 'assets/hero-vitrine.jpg';
    return `<img src="${src}" alt="${product.name}" loading="lazy" />`;
  }

  function badgeClass(label) {
    if (label === 'Worst Seller') return 'badge-worst';
    if (label === 'Totally Unnecessary') return 'badge-unnecessary';
    if (label === 'Why Does This Exist?') return 'badge-why';
    return 'badge-useless';
  }

  function renderProductCard(product) {
    const liked = getWishlistIds().includes(product.id);
    const mrp = product.mrp || product.price;
    const pct = mrp > product.price ? Math.round(((mrp - product.price) / mrp) * 100) : 0;
    const funnyBadge = product.funnyBadge || '100% Useless';
    const fitClass = product.fit === 'contain' ? 'contain-fit' : '';
    return `
      <article class="product-card" data-id="${product.id}">
        <div class="product-media ${fitClass}">
          <a href="product.html?id=${encodeURIComponent(product.id)}" style="display:block;width:100%;height:100%;">
            ${renderProductVisual(product)}
          </a>
          <span class="funny-badge ${badgeClass(funnyBadge)}">${funnyBadge}</span>
          <button type="button" class="like-btn ${liked ? 'liked' : ''}" data-like="${product.id}" aria-label="Wishlist ${product.name}">
            ${liked ? '♥' : '♡'}
          </button>
        </div>
        <div class="product-body">
          <span class="product-cat">${product.category}</span>
          <h3 class="product-title"><a href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a></h3>
          <p class="product-tagline">${product.tagline}</p>
          <div class="price-row">
            <span class="price-now">${formatINR(product.price)}</span>
            <span class="price-mrp">${formatINR(mrp)}</span>
            ${pct > 0 ? `<span class="price-save">${pct}% OFF</span>` : ''}
          </div>
          <span class="bogo-mini-tag">BUY 1 GET 1 FREE</span>
          <div class="rating-row">
            <span class="star-badge">${Number(product.rating).toFixed(1)} ★</span>
            <span style="color:var(--ink-muted);">(${Number(product.reviewsCount).toLocaleString('en-IN')})</span>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-purple btn-sm" data-add="${product.id}">Add to Cart</button>
            <button type="button" class="btn btn-orange btn-sm" data-buy="${product.id}">Buy Now</button>
            <div class="card-sub-links">
              <button type="button" class="card-text-btn" data-quick="${product.id}">👁 Quick View</button>
              <a href="product.html?id=${encodeURIComponent(product.id)}">Details →</a>
            </div>
          </div>
        </div>
      </article>`;
  }

  document.addEventListener('click', (e) => {
    const buyBtn = e.target.closest('[data-buy]');
    if (!buyBtn) return;
    const pid = buyBtn.dataset.buy;
    const prod = CATALOG.find((x) => x.id === pid);
    if (prod) {
      addToCart(prod, 1);
      window.location.href = 'checkout.html';
    }
  });

  function openQuickView(product) {
    let backdrop = document.getElementById('quickViewBackdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'quickViewBackdrop';
      backdrop.className = 'modal-backdrop';
      backdrop.hidden = true;
      backdrop.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true"><button type="button" class="close-btn" id="qvClose">✕</button><div id="qvBody"></div></div>`;
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', (e) => { if (e.target === backdrop) backdrop.hidden = true; });
      document.getElementById('qvClose').addEventListener('click', () => { backdrop.hidden = true; });
    }
    const mrp = product.mrp || product.price;
    const fitClass = product.fit === 'contain' ? 'contain-fit' : '';
    document.getElementById('qvBody').innerHTML = `
      <div class="two-col" style="grid-template-columns:0.85fr 1.15fr;">
        <div class="product-media ${fitClass}" style="border-radius:14px;border:1px solid var(--border);">
          ${renderProductVisual(product)}
        </div>
        <div>
          <span class="badge-purple">${product.category}</span>
          <h2 style="margin:0.5rem 0 0.35rem;">${product.name}</h2>
          <div class="price-row">
            <span class="price-now">${formatINR(product.price)}</span>
            <span class="price-mrp">${formatINR(mrp)}</span>
            <span class="price-save">50% OFF · BOGO</span>
          </div>
          <p style="color:var(--ink-muted);font-size:0.9rem;">${product.description || product.tagline}</p>
          <p style="font-size:0.82rem;font-weight:700;color:var(--purple);">✓ ${product.availability || 'In Stock (Pointless)'}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.6rem;margin-top:1rem;">
            <button type="button" class="btn btn-purple" id="qvAdd">Add to Cart</button>
            <button type="button" class="btn btn-orange" id="qvBuy">Buy Now →</button>
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="btn btn-outline">Full Details</a>
          </div>
        </div>
      </div>`;
    document.getElementById('qvAdd').addEventListener('click', () => {
      addToCart(product, 1);
      backdrop.hidden = true;
      showToast(`Added ${product.name} to Cart!`);
    });
    document.getElementById('qvBuy').addEventListener('click', () => {
      addToCart(product, 1);
      window.location.href = 'checkout.html';
    });
    backdrop.hidden = false;
  }

  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function renderShell(activeNav) {
    const user = getUser();
    const first = user ? (user.name || user.username).trim().split(/\s+/)[0] : 'Login';
    const initial = user ? first.charAt(0).toUpperCase() : '👤';

    const headerMount = document.getElementById('appHeader');
    if (headerMount) {
      headerMount.innerHTML = `
        <div class="promo-ribbon">🔥 MEGA SALE IS LIVE · UP TO 50% OFF + BUY 1 GET 1 FREE · CIPHER — MAKING USELESSNESS USEFUL.</div>
        <header class="site-header">
          <div class="container header-inner">
            <div class="header-left">
              <a href="home.html" class="brand-lockup" aria-label="CIPHER Home">
                <span class="brand-logo-box"><img src="assets/brand-logo.jpg" alt="CIPHER Logo" /></span>
                <span class="brand-name">
                  <strong>CIPHER</strong>
                  <small>Making Uselessness Useful.</small>
                </span>
              </a>
            </div>

            <form class="header-search" id="hdrSearchForm" role="search">
              <span aria-hidden="true">🔍</span>
              <label for="hdrSearchInput" class="sr-only">Search useless products</label>
              <input type="search" id="hdrSearchInput" placeholder="Search useless products..." />
            </form>

            <nav class="laptop-nav" aria-label="Main navigation">
              <a href="home.html" class="${activeNav === 'home' ? 'active' : ''}">Home</a>
              <a href="shop.html" class="${activeNav === 'shop' ? 'active' : ''}">Shop</a>
              <a href="categories.html" class="${activeNav === 'categories' ? 'active' : ''}">Categories</a>
              <a href="pickup.html" class="${activeNav === 'pickup' ? 'active' : ''}">Pickup Hubs</a>
              <a href="about.html" class="${activeNav === 'about' ? 'active' : ''}">About Us</a>
            </nav>

            <div class="header-right">
              <a href="${user ? 'account.html' : 'auth.html'}" class="profile-icon-btn" title="My Account">
                <span class="avatar-circle">${initial}</span>
                <span class="hide-xs">${first}</span>
              </a>
              <a href="wishlist.html" class="icon-pill-btn" aria-label="Wishlist">
                <span>♡</span>
                <span class="pill-count" id="hdrWishCount">0</span>
              </a>
              <a href="cart.html" class="icon-pill-btn" aria-label="Shopping Cart">
                <span>🛒</span>
                <span class="pill-count" id="hdrCartCount">0</span>
              </a>
            </div>
          </div>
        </header>`;

      const hdrForm = document.getElementById('hdrSearchForm');
      hdrForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = document.getElementById('hdrSearchInput').value.trim();
        window.location.href = q ? `shop.html?q=${encodeURIComponent(q)}` : 'shop.html';
      });
    }

    const bottomMount = document.getElementById('appBottomNav');
    if (bottomMount) {
      bottomMount.innerHTML = `
        <nav class="bottom-nav" aria-label="Mobile navigation">
          <a href="home.html" class="${activeNav === 'home' ? 'active' : ''}"><span>🏠</span><small>Home</small></a>
          <a href="shop.html" class="${activeNav === 'shop' ? 'active' : ''}"><span>🛍️</span><small>Shop</small></a>
          <a href="pickup.html" class="${activeNav === 'pickup' ? 'active' : ''}"><span>📍</span><small>Pickup</small></a>
          <a href="categories.html" class="${activeNav === 'categories' ? 'active' : ''}"><span>🗂️</span><small>Categories</small></a>
          <a href="account.html" class="${activeNav === 'account' ? 'active' : ''}"><span>👤</span><small>Account</small></a>
        </nav>`;
    }

    const footerMount = document.getElementById('appFooter');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container footer-grid">
            <div>
              <div class="brand-lockup" style="margin-bottom:0.65rem;">
                <span class="brand-logo-box"><img src="assets/brand-logo.jpg" alt="CIPHER Logo" /></span>
                <span class="brand-name"><strong>CIPHER</strong><small>Making Uselessness Useful.</small></span>
              </div>
              <p style="margin:0;color:#d1d5db;font-size:0.84rem;">
                THE WORLD'S MOST USELESS COMPANY. Selling pointless brilliance across India in ₹.
              </p>
              <div class="social-row" aria-label="Social media">
                <a href="about.html" class="social-pill" aria-label="Instagram">IG</a>
                <a href="about.html" class="social-pill" aria-label="X Twitter">𝕏</a>
                <a href="about.html" class="social-pill" aria-label="YouTube">▶</a>
              </div>
            </div>
            <div>
              <h4>Company</h4>
              <a href="about.html">About Us</a>
              <a href="about.html#contact">Contact Us</a>
              <a href="pickup.html">Nearby Pickup Hubs</a>
              <a href="shop.html">Shop All Products</a>
              <a href="categories.html">Categories</a>
            </div>
            <div>
              <h4>Policies</h4>
              <a href="policies.html#privacy">Privacy Policy</a>
              <a href="policies.html#terms">Terms and Conditions</a>
              <a href="account.html">My Account</a>
              <a href="tracking.html">Track Order</a>
            </div>
            <div>
              <h4>Customer Care</h4>
              <a href="wishlist.html">Wishlist</a>
              <a href="cart.html">Shopping Cart</a>
              <a href="checkout.html">Checkout</a>
              <span style="display:block;margin-top:0.5rem;font-size:0.78rem;color:#9ca3af;">support@cipheruseless.in</span>
            </div>
          </div>
          <div class="container" style="padding-top:1rem;display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.5rem;font-size:0.78rem;color:#9ca3af;">
            <span>© 2026 CIPHER — THE WORLD'S MOST USELESS COMPANY</span>
            <span>Making Uselessness Useful.</span>
          </div>
        </footer>`;
    }

    syncHeaderCounts();
  }

  function syncHeaderCounts() {
    const wishEl = document.getElementById('hdrWishCount');
    const cartEl = document.getElementById('hdrCartCount');
    if (wishEl) wishEl.textContent = String(getWishlistIds().length);
    if (cartEl) cartEl.textContent = String(getCartCount());
  }

  return {
    CATEGORIES,
    TRACKING_STAGES,
    CATALOG,
    PICKUP_LOCATIONS,
    formatINR,
    apiRequest,
    getUser,
    getToken,
    setUser,
    logoutUser,
    getWishlistIds,
    toggleWishlist,
    getCart,
    saveCart,
    addToCart,
    getCartCount,
    getCoupon,
    setCoupon,
    getLastOrder,
    saveLastOrder,
    getSavedAddresses,
    saveAddresses,
    getSelectedPickup,
    setSelectedPickup,
    fetchPickupLocations,
    fetchProducts,
    submitReview,
    fetchOrders,
    placeOrder,
    advanceOrderStatus,
    renderProductVisual,
    renderProductCard,
    openQuickView,
    renderShell,
    syncHeaderCounts,
    showToast
  };
})();
