export type ServiceIconKey = 'plane' | 'clock' | 'route' | 'compass' | 'briefcase' | 'heart';

export type FleetCategory = 'Hatchback' | 'Sedan' | 'MPV';

export const site = {
  name: 'Av Drive Travels India Limited',
  tagline: 'Tour, Taxi & Travel Services · Indore, MP',
  url: 'https://av-drivetravels.netlify.app',
  phone: '+91 94072 61018',
  whatsapp: '919407261018',
  address: 'Indore, MP',
  hours: 'Open 24 hours',
  description:
    'Chauffeur-driven cabs, airport transfers, outstation rides, and custom tour packages from Indore across India — reliable, comfortable, and available 24/7.'
};

export function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || site.url;
  return raw.replace(/\/+$/, '');
}

export const fleetRateNote =
  'Base outstation per-km rates shown. Minimum daily km, driver allowance, toll, parking, and state taxes apply as per route.';

export const stats = [
  { value: '24/7', label: 'Booking & dispatch' },
  { value: '100%', label: 'Chauffeur-driven' },
  { value: 'Pan India', label: 'Indore & beyond' }
];

export const services: Array<{
  title: string;
  badge: string;
  icon: ServiceIconKey;
  description: string;
}> = [
  {
    title: 'Airport transfers',
    badge: 'Flight tracking',
    icon: 'plane',
    description: 'Punctual airport pickups and drops with flight-schedule coordination and clean AC cabs.'
  },
  {
    title: 'Local rentals',
    badge: 'Flexible hours',
    icon: 'clock',
    description: 'Hourly and full-day city travel for shopping, meetings, hospital visits, and family errands.'
  },
  {
    title: 'Outstation cabs',
    badge: 'One-way & round trip',
    icon: 'route',
    description: 'Comfortable interstate and highway rides with experienced, route-familiar chauffeurs.'
  },
  {
    title: 'Tour packages',
    badge: 'Custom itineraries',
    icon: 'compass',
    description: 'Curated weekend, heritage, and pilgrimage tours tailored to your group size and dates.'
  },
  {
    title: 'Corporate travel',
    badge: 'Priority dispatch',
    icon: 'briefcase',
    description: 'Dependable executive sedans and MPVs for client pickups, conferences, and office movement.'
  },
  {
    title: 'Wedding transport',
    badge: 'Event shuttles',
    icon: 'heart',
    description: 'Coordinated guest pickups, family vehicles, and multi-car movement for wedding venues.'
  }
];

export const fleet: Array<{
  name: string;
  category: FleetCategory;
  seats: string;
  luggage: string;
  ac: string;
  price: string;
  image: string;
  description: string;
}> = [
  {
    name: 'Honda Amaze',
    category: 'Sedan',
    seats: '4 Seater',
    luggage: '3 Bags',
    ac: 'AC Cabin',
    price: 'From ₹14/km',
    image: '/vehicles/honda-amaze.jpg',
    description: 'Refined compact sedan ideal for airport transfers, city rides, and executive travel.'
  },
  {
    name: 'Maruti Wagon R',
    category: 'Hatchback',
    seats: '4 Seater',
    luggage: '2 Bags',
    ac: 'AC Cabin',
    price: 'From ₹12/km',
    image: '/vehicles/wagonR.jpg',
    description: 'Practical, budget-friendly hatchback for daily city commutes and short intercity drops.'
  },
  {
    name: 'Maruti Swift Dzire',
    category: 'Sedan',
    seats: '4 Seater',
    luggage: '3 Bags',
    ac: 'AC Cabin',
    price: 'From ₹12/km',
    image: '/vehicles/maruti-swift-dzire.jpg',
    description: 'Trusted all-rounder sedan for family trips, business visits, and comfortable highway runs.'
  },
  {
    name: 'Maruti Ertiga',
    category: 'MPV',
    seats: '6-7 Seater',
    luggage: '4-5 Bags',
    ac: 'Dual AC',
    price: 'From ₹13/km',
    image: '/vehicles/marutisuzuki-ertiga.jpg',
    description: 'Spacious family MPV with flexible seating and generous boot room for outstation journeys.'
  },
  {
    name: 'Innova Crysta & Hycross',
    category: 'MPV',
    seats: '6-7 Seater',
    luggage: '5-6 Bags',
    ac: 'Dual AC',
    price: 'From ₹18/km',
    image: '/vehicles/Toyota-Innova-Crysta.jpg',
    description: 'Premium long-distance MPV built for multi-day tours, VIP transfers, and group comfort.'
  },
  {
    name: 'Hyundai Aura',
    category: 'Sedan',
    seats: '4 Seater',
    luggage: '3 Bags',
    ac: 'AC Cabin',
    price: 'From ₹12/km',
    image: '/vehicles/hyundai_aura.jpg',
    description: 'Smooth, quiet sedan well suited for airport pickups, city schedules, and highway travel.'
  }
];

export const packages: Array<{
  title: string;
  duration: string;
  price: string;
  recommendedVehicle: string;
  details: string;
  highlights: string[];
}> = [
  {
    title: 'Weekend hill & heritage escape',
    duration: '2 Days · 1 Night',
    price: 'Custom quote',
    recommendedVehicle: 'Swift Dzire / Ertiga',
    details: 'Ideal for refreshing short getaways from Indore to Mandu, Maheshwar, Pachmarhi, or nearby hill retreats.',
    highlights: ['Doorstep pickup & drop', 'Hill-experienced chauffeur', 'Flexible sightseeing stops']
  },
  {
    title: 'Golden triangle tour',
    duration: '5 Days · 4 Nights',
    price: 'Custom quote',
    recommendedVehicle: 'Honda Amaze / Innova Crysta',
    details: 'Explore Delhi, Agra, and Jaipur in a private AC cab with comfortable intercity transfers and local sightseeing.',
    highlights: ['Dedicated AC vehicle', 'Intercity & monument transfers', 'Custom pace & hotel drops']
  },
  {
    title: 'Jyotirlinga & pilgrimage circuit',
    duration: '3–7 Days',
    price: 'Custom quote',
    recommendedVehicle: 'Maruti Ertiga / Innova Crysta',
    details: 'Peaceful spiritual journeys covering Ujjain Mahakaleshwar, Omkareshwar, and regional temple circuits.',
    highlights: ['Early-morning darshan pickups', 'Senior-friendly travel pace', 'Spacious family seating']
  },
  {
    title: 'Corporate & business travel bundle',
    duration: 'Hourly / Daily',
    price: 'Custom quote',
    recommendedVehicle: 'Honda Amaze / Innova Hycross',
    details: 'Streamlined city and outstation cab support for client visits, conferences, site inspections, and office teams.',
    highlights: ['On-time executive pickups', 'Multi-stop daily availability', 'Quick WhatsApp coordination']
  }
];

export const benefits = [
  'Sanitized, regularly serviced AC fleet',
  'Verified drivers with strong highway and city route knowledge',
  'Clear per-km and package quotes shared upfront before dispatch',
  'Flexible one-way drops, round trips, and multi-day itineraries',
  '24/7 booking desk via phone call and instant WhatsApp support'
];

export const testimonials = [
  {
    quote: 'Their early-morning airport pickup in Indore was right on time and the cab was spotless from start to finish.',
    name: 'Verified Family Traveler',
    trip: 'Airport Transfer · Swift Dzire'
  },
  {
    quote: 'We booked an Innova for a five-day family and temple tour. The driver knew every route and kept the ride smooth.',
    name: 'Group Tour Organizer',
    trip: 'Ujjain–Omkareshwar Tour · Innova Crysta'
  },
  {
    quote: 'Clear rates shared upfront on WhatsApp with zero confusion. Booking for our visiting office guests was effortless.',
    name: 'Corporate Travel Coordinator',
    trip: 'Business City Rental · Honda Amaze'
  }
];

export const faqs = [
  {
    question: 'How do I book a cab or tour package?',
    answer: 'Fill out the enquiry form on this site, call us directly, or message on WhatsApp with your pickup city, travel date, and passenger count for a quick quote.'
  },
  {
    question: 'Do you provide one-way drops, round trips, and airport transfers?',
    answer: 'Yes. We operate 24/7 for Indore and Pan-India airport transfers, local hourly rentals, one-way intercity drops, and multi-day outstation round trips.'
  },
  {
    question: 'How is outstation cab fare calculated?',
    answer: 'Outstation trips are billed on the vehicle per-km rate with standard minimum daily km, driver allowance, toll, parking, and state entry taxes shared clearly before confirmation.'
  },
  {
    question: 'Can I request a specific car model for my trip?',
    answer: 'Yes. You can choose from hatchbacks, sedans, or 6–7 seater MPVs like Ertiga and Innova Crysta based on your group size, luggage, and route.'
  },
  {
    question: 'Are early-morning or late-night pickups available?',
    answer: 'Yes. Our booking and dispatch desk runs 24 hours a day to support late-night flight arrivals and early-morning departures.'
  },
  {
    question: 'Can I reschedule or modify my booking plan?',
    answer: 'Yes. Simply call or message our WhatsApp desk ahead of your scheduled pickup time and our team will help adjust your vehicle or itinerary.'
  }
];

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/fleet', label: 'Fleet' },
  { href: '/packages', label: 'Packages' },
  { href: '/contact', label: 'Contact' }
];