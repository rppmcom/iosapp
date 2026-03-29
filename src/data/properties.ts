export interface Property {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  price: number;
  type: 'For Sale' | 'For Rent';
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  description: string;
  features: string[];
  agentId: string;
  imageColor: string; // placeholder color for image
  tag?: string;
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'Luxury Waterfront Villa',
    address: '142 Harbour Drive',
    city: 'Miami',
    state: 'FL',
    price: 2850000,
    type: 'For Sale',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4200,
    description:
      'Stunning waterfront estate with panoramic bay views. This exquisite property features an open-concept layout, gourmet kitchen, resort-style pool, and private dock. Premium finishes throughout with floor-to-ceiling windows that flood every room with natural light.',
    features: [
      'Private Dock',
      'Resort Pool',
      'Gourmet Kitchen',
      'Smart Home System',
      'Wine Cellar',
      '3-Car Garage',
    ],
    agentId: '1',
    imageColor: '#2A5298',
    tag: 'Featured',
  },
  {
    id: '2',
    title: 'Modern Downtown Penthouse',
    address: '550 Brickell Ave, PH-01',
    city: 'Miami',
    state: 'FL',
    price: 1650000,
    type: 'For Sale',
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2800,
    description:
      'Sky-high living at its finest. This full-floor penthouse offers 360-degree city and ocean views, private rooftop terrace, chef\'s kitchen, and concierge building amenities. Perfect for the discerning buyer seeking the ultimate urban lifestyle.',
    features: [
      'Private Rooftop',
      'Concierge Service',
      'Valet Parking',
      'Gym & Spa',
      'City Views',
      'Smart Home',
    ],
    agentId: '2',
    imageColor: '#1B3A6B',
    tag: 'New Listing',
  },
  {
    id: '3',
    title: 'Coral Gables Family Estate',
    address: '88 Palermo Avenue',
    city: 'Coral Gables',
    state: 'FL',
    price: 1200000,
    type: 'For Sale',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3500,
    description:
      'Elegant Mediterranean-style estate in the prestigious Coral Gables neighborhood. Set on a lush 0.5-acre lot with mature tropical landscaping, this home features arched entryways, travertine floors, and a spacious backyard perfect for entertaining.',
    features: [
      'Mediterranean Style',
      'Large Backyard',
      'Pool & Spa',
      'Formal Dining',
      'Home Office',
      'Guest Suite',
    ],
    agentId: '1',
    imageColor: '#C9A84C',
    tag: 'Price Reduced',
  },
  {
    id: '4',
    title: 'Brickell City Apartment',
    address: '1200 Brickell Bay Drive, #1405',
    city: 'Miami',
    state: 'FL',
    price: 5500,
    type: 'For Rent',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1450,
    description:
      'Sophisticated apartment in the heart of Brickell financial district. Stunning bay views, modern finishes, open floor plan, and access to world-class building amenities. Steps from top restaurants, shops, and the metro.',
    features: [
      'Bay Views',
      'Rooftop Pool',
      'Fitness Center',
      'Doorman',
      'In-Unit Laundry',
      'Pet Friendly',
    ],
    agentId: '3',
    imageColor: '#27AE60',
  },
  {
    id: '5',
    title: 'Coconut Grove Townhouse',
    address: '342 Grand Avenue',
    city: 'Coconut Grove',
    state: 'FL',
    price: 875000,
    type: 'For Sale',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2100,
    description:
      'Charming townhouse nestled in the bohemian neighborhood of Coconut Grove. Walking distance to the waterfront, boutique shops, and renowned dining. Features a private courtyard, updated kitchen, and lush tropical garden.',
    features: [
      'Private Courtyard',
      'Tropical Garden',
      'Hardwood Floors',
      'Updated Kitchen',
      'Walk to Waterfront',
      '2-Car Garage',
    ],
    agentId: '2',
    imageColor: '#8E44AD',
  },
  {
    id: '6',
    title: 'Wynwood Loft Studio',
    address: '176 NW 25th Street, #301',
    city: 'Miami',
    state: 'FL',
    price: 2800,
    type: 'For Rent',
    bedrooms: 1,
    bathrooms: 1,
    sqft: 950,
    description:
      'Industrial-chic loft in the heart of Miami\'s vibrant Wynwood Arts District. Exposed brick walls, polished concrete floors, and 14-foot ceilings create a unique live-work space perfect for creatives.',
    features: [
      'Exposed Brick',
      'High Ceilings',
      'Arts District',
      'Rooftop Access',
      'Secure Parking',
      'Bike Storage',
    ],
    agentId: '3',
    imageColor: '#E67E22',
  },
];

export const formatPrice = (price: number, type: 'For Sale' | 'For Rent'): string => {
  if (type === 'For Rent') {
    return `$${price.toLocaleString()}/mo`;
  }
  if (price >= 1000000) {
    return `$${(price / 1000000).toFixed(2)}M`;
  }
  return `$${price.toLocaleString()}`;
};
