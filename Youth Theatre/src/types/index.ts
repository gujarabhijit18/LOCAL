export interface Workshop {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  city: string;
  venue: string;
  trainer: string;
  price: number;
  image: string;
  mapUrl: string;
  nearbyHotels: string[];
  nearbyCafes: string[];
  transport: {
    busStand: string;
    railwayStation: string;
    airport: string;
  };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  year: number;
  type: 'play' | 'workshop' | 'festival';
  image: string;
  videoUrl?: string;
}

export interface City {
  id: string;
  name: string;
  description: string;
  whyWorkshopHere: string;
  image: string;
  videoUrl?: string;
  mapUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  certification: string;
  level: string;
  comingSoon?: boolean;
}
