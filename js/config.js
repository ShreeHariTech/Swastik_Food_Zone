/* =====================================================================
 * SWASTIK FOOD ZONE — SITE CONTENT
 * ---------------------------------------------------------------------
 * This is the ONLY file you need to edit to update the website content:
 * contact details, opening hours, menu items, prices, categories,
 * gallery photos and Instagram posts. See README.md for step-by-step help.
 *
 * IMAGES: use the short image name (e.g. "pizza-margherita"). The site
 * then loads assets/images/pizza-margherita-640.avif/.webp and -1280.*.
 * Create these with:  npm run image -- path/to/photo.jpg pizza-margherita
 * A full URL or path ending in .jpg/.png/.webp also works.
 * ===================================================================== */

window.SFZ_CONFIG = {
  business: {
    name: 'Swastik Food Zone',
    phone: '+918156073175', // used for click-to-call (no spaces)
    phoneDisplay: '+91 81560 73175',
    whatsapp: '918156073175', // country code + number, digits only
    whatsappMessage: 'Hello Swastik Food Zone! I would like to know more about your menu.',
    address: {
      line1: 'Shop No. 4, Lake View Complex',
      line2: 'Near Talav Gate',
      city: 'Junagadh',
      state: 'Gujarat',
      postalCode: '362001',
      country: 'India',
    },
    // Used for the embedded map and the "Get Directions" button.
    mapsQuery: 'Swastik Food Zone, Lake View Complex, Near Talav Gate, Junagadh, Gujarat 362001',
    instagram: {
      handle: 'swastik_food_zone.29',
      url: 'https://www.instagram.com/swastik_food_zone.29/',
    },
    hours: {
      days: 'Every day',
      open: '10:00', // 24-hour format, HH:MM
      // ⚠ Closing time not yet verified. Fill it in (e.g. '23:00') once
      // confirmed with the business — the site then shows the full hours
      // and a live "Open now / Closed" status. Leave '' to hide it.
      close: '',
    },
  },

  /* Shown as "Specialties" cards and as menu filter tabs (same order). */
  categories: [
    { id: 'pizza', name: 'Pizza', description: 'Golden, cheese-laden bases with classic and paneer-loaded toppings.', image: 'pizza-deluxe-veg' },
    { id: 'burgers', name: 'Burgers', description: 'Crispy veg patties, melted cheese and house sauces in soft buns.', image: 'burger-veggie' },
    { id: 'sandwiches', name: 'Sandwiches', description: 'Toasted, grilled and packed with fresh vegetables and paneer.', image: 'sandwich-pesto' },
    { id: 'pasta', name: 'Pasta', description: 'Silky white-sauce pasta tossed with herbs and vegetables.', image: 'pasta-white-sauce' },
    { id: 'snacks', name: 'Snacks', description: 'Golden fries and quick bites made for sharing.', image: 'fries-basket' },
    { id: 'desserts', name: 'Desserts', description: 'Rich chocolate treats to end on a sweet note.', image: 'dessert-cake' },
    { id: 'beverages', name: 'Beverages', description: 'Chilled coffees and cool sips for every mood.', image: 'iced-coffee' },
  ],

  /* MENU ITEMS
   * price: null  -> price is hidden and an "Ask for price" link is shown.
   * price: 249   -> shows ₹249. Only add prices verified with the business.
   * badge: 'Popular' | 'Bestseller' | 'Favourite' | 'Sweet Pick' | '' (optional)
   */
  currency: '₹',
  menu: [
    { name: 'Double Cheese Margherita', category: 'pizza', description: 'Rich tomato base, a double layer of mozzarella and fragrant herbs.', image: 'pizza-margherita', price: null, badge: 'Popular', veg: true },
    { name: 'Paneer Makhani Pizza', category: 'pizza', description: 'Velvety makhani sauce, soft paneer, cheese and warm spices.', image: 'pizza-paneer-makhani', price: null, badge: '', veg: true },
    { name: 'Deluxe Veg Pizza', category: 'pizza', description: 'Loaded with garden-fresh vegetables, herbs and melted cheese.', image: 'pizza-deluxe-veg', price: null, badge: '', veg: true },
    { name: 'Veg Cheese Burger', category: 'burgers', description: 'Crispy veg patty, creamy sauce, crisp lettuce and a slice of cheese.', image: 'burger-veg-cheese', price: null, badge: 'Favourite', veg: true },
    { name: 'Veg Special Club Burger', category: 'burgers', description: 'A double-decker veg patty stack with cheese and fresh vegetables.', image: 'burger-club', price: null, badge: '', veg: true },
    { name: 'Vegetable Grilled Sandwich', category: 'sandwiches', description: 'Fresh vegetables and melted cheese, grilled golden on toasted bread.', image: 'sandwich-grilled', price: null, badge: 'Popular', veg: true },
    { name: 'Paneer Tikka Sandwich', category: 'sandwiches', description: 'Spiced paneer tikka, crunchy vegetables and cheese, grilled to order.', image: 'sandwich-paneer-tikka', price: null, badge: '', veg: true },
    { name: 'Creamy White Veg Pasta', category: 'pasta', description: 'Penne in a smooth white sauce with herbs and tender vegetables.', image: 'pasta-white-sauce', price: null, badge: '', veg: true },
    { name: 'Peri Peri Fries', category: 'snacks', description: 'Crisp potato fries tossed in a fiery peri peri seasoning.', image: 'fries-peri-peri', price: null, badge: '', veg: true },
    { name: 'Chocolate Dessert', category: 'desserts', description: 'An indulgent, rich chocolate treat for every sweet tooth.', image: 'dessert-brownie', price: null, badge: 'Sweet Pick', veg: true },
    { name: 'Cold Coffee', category: 'beverages', description: 'Smooth, chilled coffee blended creamy — perfect any time of day.', image: 'cold-coffee', price: null, badge: '', veg: true },
  ],

  /* GALLERY — a 4-column bento grid (2 columns on phones).
   * shape: 'large' (2×2), 'tall' (1×2), 'wide' (2×1) or 'square' (1×1).
   * Tip: keep the total of tiles a multiple of 4 (large=4, tall=2, wide=2,
   * square=1) for a perfectly even grid — the current set adds up to 20.
   */
  gallery: [
    { image: 'pizza-woodfire', alt: 'Freshly baked pizza on a wooden board', shape: 'large' },
    { image: 'dessert-sundae', alt: 'Chocolate cookie sundae in a glass', shape: 'tall' },
    { image: 'burger-club', alt: 'Veg special club burger with fries', shape: 'square' },
    { image: 'oreo-shake', alt: 'Thick chocolate cookie shake', shape: 'tall' },
    { image: 'pizza-margherita', alt: 'Classic margherita pizza with basil', shape: 'square' },
    { image: 'sandwich-grilled', alt: 'Grilled vegetable sandwich with dips', shape: 'wide' },
    { image: 'fries-peri-peri', alt: 'Crispy peri peri fries', shape: 'wide' },
    { image: 'cold-coffee', alt: 'Creamy cold coffee', shape: 'tall' },
    { image: 'burger-veggie', alt: 'Veggie burger with fresh greens', shape: 'wide' },
    { image: 'dessert-brownie', alt: 'Chocolate dessert with sauce', shape: 'tall' },
  ],

  /* INSTAGRAM — real posts only.
   * mode 'embed'  : list post links; Instagram's official embed is used.
   *   posts: [{ url: 'https://www.instagram.com/p/XXXXXXXX/' }, ...]
   * mode 'manual' : your own photo + the link to the original post.
   *   posts: [{ url: 'https://www.instagram.com/p/XXXXXXXX/', image: 'pizza-margherita', alt: 'Margherita pizza' }, ...]
   * Leave posts empty to show a "Follow us" card instead.
   */
  instagram: {
    mode: 'embed',
    posts: [],
  },
};
