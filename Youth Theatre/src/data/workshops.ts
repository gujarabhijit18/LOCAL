import type { Workshop } from '../types';

export const workshops: Workshop[] = [
  {
    id: '1',
    title: 'Introduction to Street Theatre',
    description: 'Learn the fundamentals of street theatre performance and community engagement through interactive exercises.',
    date: '2024-06-15',
    time: '10:00 AM - 5:00 PM',
    city: 'Mumbai',
    venue: 'National Centre for Performing Arts',
    trainer: 'Rajesh Kumar',
    price: 1500,
    image: '/api/placeholder/400/300',
    mapUrl: 'https://maps.google.com/?q=NCPA+Mumbai',
    nearbyHotels: ['Taj Mahal Palace', 'The Oberoi Mumbai', 'Trident Nariman Point'],
    nearbyCafes: ['Cafe Coffee Day', 'Starbucks', 'Leopold Cafe'],
    transport: {
      busStand: 'Maharashtra State Bus Stand, 2 km',
      railwayStation: 'Chhatrapati Shivaji Terminus, 3 km',
      airport: 'Chhatrapati Shivaji International Airport, 25 km'
    }
  },
  {
    id: '2',
    title: 'Contemporary Dance Workshop',
    description: 'Explore modern dance techniques and choreography for theatrical performances.',
    date: '2024-06-22',
    time: '9:00 AM - 4:00 PM',
    city: 'Delhi',
    venue: 'National School of Drama',
    trainer: 'Priya Sharma',
    price: 2000,
    image: '/api/placeholder/400/300',
    mapUrl: 'https://maps.google.com/?q=National+School+of+Drama+Delhi',
    nearbyHotels: ['The Imperial New Delhi', 'ITC Maurya', 'Taj Palace'],
    nearbyCafes: ['Cha Bar', 'The Garden Cafe', 'Dilli Haat Food Court'],
    transport: {
      busStand: 'Kashmere Gate ISBT, 5 km',
      railwayStation: 'New Delhi Railway Station, 4 km',
      airport: 'Indira Gandhi International Airport, 18 km'
    }
  },
  {
    id: '3',
    title: 'Acting for Camera',
    description: 'Master the art of screen acting with professional techniques and practical exercises.',
    date: '2024-07-05',
    time: '11:00 AM - 6:00 PM',
    city: 'Bangalore',
    venue: 'Rangashankara Theatre',
    trainer: 'Anand Patel',
    price: 1800,
    image: '/api/placeholder/400/300',
    mapUrl: 'https://maps.google.com/?q=Rangashankara+Bangalore',
    nearbyHotels: ['The Oberoi Bangalore', 'ITC Gardenia', 'Taj West End'],
    nearbyCafes: ['Cafe Coffee Day', 'Arbor Brewing Company', 'Toit'],
    transport: {
      busStand: 'Kempegowda Bus Station, 8 km',
      railwayStation: 'Bangalore City Railway Station, 6 km',
      airport: 'Kempegowda International Airport, 35 km'
    }
  },
  {
    id: '4',
    title: 'Playwriting Masterclass',
    description: 'Develop your scriptwriting skills with focus on character development and dialogue.',
    date: '2024-07-12',
    time: '10:00 AM - 5:00 PM',
    city: 'Kolkata',
    venue: 'Academy of Fine Arts',
    trainer: 'Sanjay Roy',
    price: 1200,
    image: '/api/placeholder/400/300',
    mapUrl: 'https://maps.google.com/?q=Academy+of+Fine+Arts+Kolkata',
    nearbyHotels: ['The Oberoi Grand', 'Taj Bengal', 'ITC Sonar'],
    nearbyCafes: ['Flurys', 'Indian Coffee House', 'The Coffee Shop'],
    transport: {
      busStand: 'Esplanade Bus Stand, 1 km',
      railwayStation: 'Howrah Railway Station, 5 km',
      airport: 'Netaji Subhash Chandra Bose Airport, 20 km'
    }
  },
  {
    id: '5',
    title: 'Voice Modulation Training',
    description: 'Strengthen your vocal abilities for theatre and public speaking.',
    date: '2024-07-20',
    time: '9:00 AM - 3:00 PM',
    city: 'Chennai',
    venue: 'Music Academy',
    trainer: 'Meera Krishnan',
    price: 1000,
    image: '/api/placeholder/400/300',
    mapUrl: 'https://maps.google.com/?q=Music+Academy+Chennai',
    nearbyHotels: ['Taj Coromandel', 'The Park Chennai', 'ITC Grand Chola'],
    nearbyCafes: ['Amethyst', 'Cafe Coffee Day', 'Filter Coffee House'],
    transport: {
      busStand: 'Koyambedu Bus Stand, 8 km',
      railwayStation: 'Chennai Central, 3 km',
      airport: 'Chennai International Airport, 15 km'
    }
  }
];
