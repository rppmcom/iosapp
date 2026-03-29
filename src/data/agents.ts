export interface Agent {
  id: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  bio: string;
  specialties: string[];
  yearsExperience: number;
  totalSales: number;
  avatarColor: string;
  initials: string;
}

export const agents: Agent[] = [
  {
    id: '1',
    name: 'Alexandra Rivera',
    title: 'Senior Luxury Property Specialist',
    phone: '+1 (305) 555-0142',
    email: 'a.rivera@rppm.com',
    bio: 'Alexandra has over 15 years of experience in Miami\'s luxury real estate market. A consistent top producer, she has closed over $200M in sales and specializes in waterfront estates, luxury condos, and investment properties. Her deep market knowledge and personalized approach have earned her a loyal clientele of high-net-worth individuals.',
    specialties: ['Waterfront Estates', 'Luxury Condos', 'Investment Properties', 'New Developments'],
    yearsExperience: 15,
    totalSales: 200,
    avatarColor: '#2A5298',
    initials: 'AR',
  },
  {
    id: '2',
    name: 'Marcus Thompson',
    title: 'Commercial & Residential Advisor',
    phone: '+1 (305) 555-0198',
    email: 'm.thompson@rppm.com',
    bio: 'Marcus brings a unique dual expertise in both commercial and residential real estate. With 12 years in the Miami market, he has facilitated transactions ranging from downtown commercial spaces to premier residential communities. His analytical approach and negotiation skills consistently deliver exceptional results for clients.',
    specialties: ['Commercial Properties', 'Residential Luxury', '1031 Exchanges', 'Buyer Representation'],
    yearsExperience: 12,
    totalSales: 150,
    avatarColor: '#1B3A6B',
    initials: 'MT',
  },
  {
    id: '3',
    name: 'Sofia Mendez',
    title: 'Rental & Relocation Specialist',
    phone: '+1 (305) 555-0276',
    email: 's.mendez@rppm.com',
    bio: 'Sofia is RPPM\'s premier relocation and rental specialist, helping clients find their perfect home in Miami for over 8 years. Known for her warm, attentive service and intimate knowledge of every neighborhood, she makes the process of finding your ideal rental or transitional home seamless and stress-free.',
    specialties: ['Corporate Relocation', 'Luxury Rentals', 'Neighborhood Guidance', 'Tenant Representation'],
    yearsExperience: 8,
    totalSales: 80,
    avatarColor: '#C9A84C',
    initials: 'SM',
  },
];
