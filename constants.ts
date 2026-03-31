import { Item, User, Booking } from './types';

export const APP_NAME = "JOLLY CREATIONS";
export const CURRENCY = "ZMW";
export const DELIVERY_FEE = 900;
export const CONTACT_PHONE = "0977857155";

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@jkc.zm', role: 'ADMIN' },
  { id: '2', name: 'John Doe', email: 'john@example.com', role: 'CUSTOMER', phone: '0977857155' },
  { id: '3', name: 'Jane Staff', email: 'staff@jkc.zm', role: 'STAFF' },
];

export const EVENT_CATEGORIES = [
  { name: 'Wedding', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Chilanga Mulilo', image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Tea Party', image: 'https://images.unsplash.com/photo-1558559384-d65287b469c4?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Birthday Party', image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Baby Shower', image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Graduation', image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Corporate Meeting', image: 'https://images.unsplash.com/photo-1515169067750-d51a73b05121?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Charity Event', image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Engagement Party', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Fashion Show', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Product Launch', image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Cultural Festival', image: 'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Dinner Party', image: 'https://images.unsplash.com/photo-1530103862676-de3c9a59af57?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Themed Party', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Music Festival', image: 'https://images.unsplash.com/photo-1459749411177-8c4750bb0e5f?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Team Building', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Anniversary', image: 'https://images.unsplash.com/photo-1519225421980-715cb0202128?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Award Ceremony', image: 'https://images.unsplash.com/photo-1475721027767-4d529c14e559?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Sports Gala', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Braii Chill Out', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Concert', image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Annual Ball', image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Gala', image: 'https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Workshop', image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop' },
  // 15 New Event Types
  { name: 'Kitchen Party', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Matebeto', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Gender Reveal', image: 'https://images.unsplash.com/photo-1519225421980-715cb0202128?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Retirement Party', image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Art Exhibition', image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Book Launch', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Film Screening', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Pop-up Shop', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Networking Mixer', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Religious Gathering', image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=1000&auto=format&fit=crop' },
  { name: 'School Reunion', image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Holiday Party', image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Cocktail Hour', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Outdoor Cinema', image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1000&auto=format&fit=crop' },
  { name: 'Picnic Event', image: 'https://images.unsplash.com/photo-1526401485004-46910ecc8e51?q=80&w=1000&auto=format&fit=crop' }
];

export const EVENT_TYPES = EVENT_CATEGORIES.map(c => c.name);

export const INVENTORY: Item[] = [
  {
    id: 'v1',
    name: 'Lusaka CBD Premium Hall',
    category: 'VENUE',
    description: 'A luxurious 500-guest capacity hall located in the heart of Lusaka. Perfect for weddings and corporate galas. Features modern lighting and elegant draping.',
    price: 15000,
    capacity: 500,
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop',
    location: 'Lusaka CBD',
    features: ['Air Conditioning', 'VIP Lounge', 'Stage', 'Lighting System']
  },
  {
    id: 'v2',
    name: 'Luxury Outdoor Resort',
    category: 'VENUE',
    description: 'Scenic outdoor venue featuring lush gardens, boat cruise access, and zip lines. Ideal for summer weddings and outdoor parties.',
    price: 25000,
    capacity: 1000,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop',
    location: 'Lusaka Outskirts',
    features: ['Zip Line', 'Boat Cruise', 'Gazebos', 'Swimming Pool']
  },
  {
    id: 'v13',
    name: 'Mulungushi International Conference Centre',
    category: 'VENUE',
    description: 'World-class conference facilities with multiple halls for massive international summits and corporate gatherings.',
    price: 35000,
    capacity: 2500,
    image: 'https://images.unsplash.com/photo-1561532325-7d5231a2dede?q=80&w=1000&auto=format&fit=crop',
    location: 'Lusaka, Zambia',
    features: ['International Standards', 'Breakout Rooms', 'Catering', 'High Security']
  },
  {
    id: 'v14',
    name: 'Taj Pamodzi Hotel',
    category: 'VENUE',
    description: 'Experience 5-star luxury and hospitality. Elegant ballrooms perfect for high-profile weddings and diplomatic events.',
    price: 30000,
    capacity: 600,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000&auto=format&fit=crop',
    location: 'Lusaka, Zambia',
    features: ['5-Star Service', 'Luxury Suites', 'Fine Dining', 'Poolside Area']
  },
  {
    id: 'v15',
    name: 'Escape to Nature Resort',
    category: 'VENUE',
    description: 'A tranquil getaway surrounded by raw nature. Perfect for rustic weddings, team building, and retreats.',
    price: 12000,
    capacity: 300,
    image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1000&auto=format&fit=crop',
    location: 'Lusaka Outskirts',
    features: ['Nature Trails', 'Camping', 'Bonfire Pits', 'Rustic Halls']
  },
  {
    id: 'v16',
    name: 'Radisson Blu Hotel',
    category: 'VENUE',
    description: 'Contemporary design meets African hospitality. Known for its stylish pool deck events and modern conference rooms.',
    price: 28000,
    capacity: 450,
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1000&auto=format&fit=crop',
    location: 'Lusaka, Zambia',
    features: ['Modern Architecture', 'Pool Deck', 'High-Speed WiFi', 'International Cuisine']
  },
  {
    id: 'v17',
    name: 'Chaminuka Nature Resort',
    category: 'VENUE',
    description: 'Event spaces set within a private game reserve. Guests can enjoy art, wildlife, and luxury in one place.',
    price: 40000,
    capacity: 200,
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1000&auto=format&fit=crop',
    location: 'Chisamba, Zambia',
    features: ['Wildlife Viewing', 'Art Gallery', 'Luxury Lodge', 'Cheese Tasting']
  },
  {
    id: 'v18',
    name: 'Twalumba Resorts',
    category: 'VENUE',
    description: 'A blend of cultural heritage and modern comfort. Spacious grounds ideal for traditional ceremonies like Chilanga Mulilo.',
    price: 15000,
    capacity: 800,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000&auto=format&fit=crop',
    location: 'Lusaka West',
    features: ['Cultural Theme', 'Large Grounds', 'Chalets', 'Local Cuisine']
  },
  {
    id: 'v19',
    name: 'Tiffany\'s Canyon',
    category: 'VENUE',
    description: 'Breathtaking canyon views and turquoise waters. The ultimate backdrop for scenic photography and exclusive parties.',
    price: 20000,
    capacity: 300,
    image: 'https://images.unsplash.com/photo-1499750310159-5254f4128c6c?q=80&w=1000&auto=format&fit=crop',
    location: 'Kafue Road',
    features: ['Water Activities', 'Picnic Spots', 'Scenic Views', 'Boat Rides']
  },
  {
    id: 'v20',
    name: 'Walvis Bay Beach – Namibia',
    category: 'VENUE',
    description: 'Destination wedding package. Pristine beaches and dune landscapes for a truly unique international event experience.',
    price: 55000,
    capacity: 150,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop',
    location: 'Namibia',
    features: ['Beachfront', 'Desert Dunes', 'Luxury Villa', 'Destination Package']
  },
  {
    id: 'v21',
    name: 'Capetown Resort',
    category: 'VENUE',
    description: 'Luxury coastal resort in South Africa available for booking through JKC. Table Mountain views and vineyard tours included.',
    price: 60000,
    capacity: 200,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?q=80&w=1000&auto=format&fit=crop',
    location: 'Cape Town, SA',
    features: ['Ocean View', 'Vineyards', '5-Star Luxury', 'Concierge Service']
  },
  {
    id: 'v22',
    name: 'Serene Lake Resort',
    category: 'VENUE',
    description: 'Calm waters and lush greenery define this relaxing venue. Ideal for retreats and intimate garden weddings.',
    price: 18000,
    capacity: 250,
    image: 'https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?q=80&w=1000&auto=format&fit=crop',
    location: 'Kariba',
    features: ['Lakefront', 'Fishing', 'Cottages', 'Sunset Cruises']
  },
  {
    id: 'v23',
    name: 'The Victoria Falls Hotel',
    category: 'VENUE',
    description: 'Historic luxury with a view of the world-famous Victoria Falls. Unmatched elegance for international destination weddings.',
    price: 75000,
    capacity: 300,
    image: 'https://images.unsplash.com/photo-1580974852861-d382858dd25a?q=80&w=1000&auto=format&fit=crop',
    location: 'Livingstone, Zambia',
    features: ['Falls View', 'Historic Landmark', 'High Tea', 'Luxury Spa']
  },
  {
    id: 'v24',
    name: 'Avani Victoria Falls Resort',
    category: 'VENUE',
    description: 'Vibrant and contemporary resort right at the edge of the falls. Perfect for lively celebrations and corporate retreats.',
    price: 45000,
    capacity: 500,
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1000&auto=format&fit=crop',
    location: 'Livingstone, Zambia',
    features: ['Direct Falls Access', 'Wildlife on Grounds', 'Large Pool', 'Themed Dinners']
  },
  {
    id: 'v3',
    name: 'Royal Palm Gardens',
    category: 'VENUE',
    description: 'Exquisite garden venue with royal marquee setups.',
    price: 18000,
    capacity: 400,
    image: 'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=1000&auto=format&fit=crop',
    location: 'Roma Park'
  },
  {
    id: 'v4',
    name: 'The Golden Peacock Hall',
    category: 'VENUE',
    description: 'Gold-themed indoor hall for premium banquets.',
    price: 22000,
    capacity: 600,
    image: 'https://images.unsplash.com/photo-1505944357481-8a71c37e8784?q=80&w=1000&auto=format&fit=crop',
    location: 'Olympia'
  },
  {
    id: 'v5',
    name: 'Sunset Lake Pavilion',
    category: 'VENUE',
    description: 'Waterfront pavilion perfect for sunset weddings.',
    price: 28000,
    capacity: 350,
    image: 'https://images.unsplash.com/photo-1520342868574-5fa3804e551c?q=80&w=1000&auto=format&fit=crop',
    location: 'Silverest'
  },
  {
    id: 'e1',
    name: 'Tiffany Chairs (Gold)',
    category: 'EQUIPMENT',
    description: 'Elegant gold Tiffany chairs for premium events. Adds a touch of class to any wedding or formal gathering.',
    price: 50,
    stock: 300,
    image: 'https://images.unsplash.com/photo-1516223725307-6f76b9182f7c?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'e2',
    name: 'Plastic Chairs',
    category: 'EQUIPMENT',
    description: 'Standard durable plastic chairs with covers available. Perfect for large gatherings and outdoor events.',
    price: 10,
    stock: 500,
    image: 'https://images.unsplash.com/photo-1506459225024-1428097a7e18?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'e3',
    name: 'Chaffing Dishes',
    category: 'EQUIPMENT',
    description: 'Stainless steel chaffing dishes for buffet service. Keeps food warm and presentable.',
    price: 150,
    stock: 45,
    image: 'https://images.unsplash.com/photo-1574966740793-27515c0e0b3c?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'e4',
    name: 'Jumping Castle (Large)',
    category: 'EQUIPMENT',
    description: 'Large colorful bouncy castle for kids parties. Guaranteed fun for ages 3-12.',
    price: 1500,
    stock: 4,
    image: 'https://images.unsplash.com/photo-1626248316744-8dfd058c4953?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'e5',
    name: 'Trampoline',
    category: 'EQUIPMENT',
    description: 'Safe enclosure trampoline with safety nets. Great for active kids.',
    price: 1200,
    stock: 4,
    image: 'https://images.unsplash.com/photo-1563409236302-8442b5e644df?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'p1',
    name: 'Full Birthday Package',
    category: 'PACKAGE',
    description: 'Includes 1 Castle, 1 Trampoline, 50 Kids Chairs, 5 Tables. The ultimate party solution.',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1530103862676-de3c9a59af57?q=80&w=2070&auto=format&fit=crop',
    features: ['Setup Included', '5 Hours']
  },
  {
    id: 's1',
    name: 'VIP Security Detail',
    category: 'SERVICE',
    description: 'Professional security personnel for event safety. Uniformed and trained for crowd control.',
    price: 500,
    image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=1000&auto=format&fit=crop'
  }
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b101',
    userId: '2',
    userName: 'John Doe',
    items: [{...INVENTORY[2], quantity: 2, startDate: '2023-11-01', endDate: '2023-11-01'}],
    totalAmount: 300,
    status: 'CONFIRMED',
    dateCreated: '2023-10-25',
    eventDate: '2023-11-01',
    isDelivery: true,
    paymentMethod: 'MOBILE_MONEY',
    paymentStatus: 'PAID'
  },
  {
    id: 'b102',
    userId: '2',
    userName: 'John Doe',
    items: [{...INVENTORY[0], quantity: 1, startDate: '2023-12-15', endDate: '2023-12-15'}],
    totalAmount: 15000,
    status: 'PENDING',
    dateCreated: '2023-10-28',
    eventDate: '2023-12-15',
    isDelivery: false,
    paymentMethod: 'TRANSFER',
    paymentStatus: 'UNPAID'
  }
];

export const TESTIMONIALS = [
  { id: 1, text: "Absolutely amazing service! The jumping castles were clean and delivered on time. The kids loved it!", author: "Chanda M." },
  { id: 2, text: "The CBD venue was perfect for our corporate gala. Highly recommended for professional events in Lusaka.", author: "Kunda L." },
  { id: 3, text: "Professional team and great equipment. The Tiffany chairs transformed our wedding reception.", author: "Mutale B." }
];
