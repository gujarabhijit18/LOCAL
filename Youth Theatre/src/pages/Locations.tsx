import { cities } from '../data/cities';
import VideoEmbed from '../components/VideoEmbed';
import MapEmbed from '../components/MapEmbed';
import { MapPin, Users, Building, Play } from 'lucide-react';

const Locations = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gov-blue to-gov-light-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Locations</h1>
          <p className="text-xl max-w-3xl">
            Discover the cities where we conduct our workshops and explore why each location 
            offers unique opportunities for theatre education and cultural development.
          </p>
        </div>
      </div>

      {/* Cities Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Workshop Cities</h2>
            <p className="text-xl text-gray-600">We bring theatre education to major cultural hubs across India</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cities.map((city) => (
              <div key={city.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                {/* City Image */}
                <div className="h-48 bg-gray-200 relative">
                  <img
                    src={city.image}
                    alt={city.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-bold">{city.name}</h3>
                  </div>
                </div>

                {/* City Info */}
                <div className="p-6">
                  <p className="text-gray-700 mb-4">{city.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-gov-blue mr-2 mt-1 flex-shrink-0" />
                      <span className="text-gray-600 text-sm">{city.whyWorkshopHere}</span>
                    </div>
                  </div>

                  {/* View Details Button */}
                  <button className="w-full bg-gov-blue text-white py-2 px-4 rounded-lg hover:bg-gov-light-blue transition-colors font-medium">
                    Explore {city.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured City - Mumbai */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Location: Mumbai</h2>
            <p className="text-xl text-gray-600">The financial capital and heart of India's theatre scene</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* City Info */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Mumbai?</h3>
              <p className="text-lg text-gray-700 mb-6">
                Mumbai, the city of dreams, is India's entertainment capital and home to a thriving 
                theatre culture. With world-class venues, a diverse population, and a rich artistic heritage, 
                it provides the perfect ecosystem for young theatre artists to learn and grow.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <Building className="w-6 h-6 text-gov-blue mr-3" />
                  <div>
                    <h4 className="font-semibold text-gray-900">World-Class Venues</h4>
                    <p className="text-gray-600">NCPA, Prithvi Theatre, and many more</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Users className="w-6 h-6 text-gov-blue mr-3" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Diverse Community</h4>
                    <p className="text-gray-600">Multi-cultural audience and participants</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Play className="w-6 h-6 text-gov-blue mr-3" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Industry Access</h4>
                    <p className="text-gray-600">Proximity to film and entertainment industry</p>
                  </div>
                </div>
              </div>

              <div className="bg-gov-blue rounded-lg p-6 text-white">
                <h4 className="text-lg font-semibold mb-3">Upcoming Workshops in Mumbai</h4>
                <ul className="space-y-2 text-gray-100">
                  <li>• Introduction to Street Theatre - June 15</li>
                  <li>• Advanced Acting Techniques - July 20</li>
                  <li>• Theatre Management - August 10</li>
                  <li>• Contemporary Dance - September 5</li>
                </ul>
              </div>
            </div>

            {/* Video and Map */}
            <div className="space-y-8">
              <VideoEmbed 
                videoUrl="https://youtube.com/watch?v=mumbai-demo" 
                title="Mumbai Theatre Scene" 
              />
              <MapEmbed 
                mapUrl="https://maps.google.com/?q=Mumbai+India" 
                title="Mumbai City Map" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* City Statistics */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Reach Across India</h2>
            <p className="text-xl text-gray-600">Growing presence and impact in major cultural centers</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-gov-blue mb-2">5+</div>
              <div className="text-gray-600">Major Cities</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gov-blue mb-2">25+</div>
              <div className="text-gray-600">Venues</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gov-blue mb-2">500+</div>
              <div className="text-gray-600">Workshops</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gov-blue mb-2">10,000+</div>
              <div className="text-gray-600">Participants</div>
            </div>
          </div>
        </div>
      </section>

      {/* Expansion Plans */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Coming Soon to More Cities</h2>
            <p className="text-xl text-gray-600">We're expanding our reach to bring theatre education to more young people</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 bg-gov-light-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-gov-blue" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Pune</h3>
              <p className="text-gray-600 mb-4">Cultural hub with growing theatre scene</p>
              <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-semibold rounded-full">
                Coming Soon
              </span>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 bg-gov-light-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-gov-blue" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Hyderabad</h3>
              <p className="text-gray-600 mb-4">Rich cultural heritage and modern arts scene</p>
              <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-semibold rounded-full">
                Coming Soon
              </span>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 bg-gov-light-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-gov-blue" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Chandigarh</h3>
              <p className="text-gray-600 mb-4">Planned city with strong cultural infrastructure</p>
              <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-semibold rounded-full">
                Coming Soon
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Venues */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Partner Venues</h2>
            <p className="text-xl text-gray-600">Prestigious institutions that host our workshops</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'National Centre for Performing Arts, Mumbai',
              'National School of Drama, Delhi',
              'Rangashankara, Bangalore',
              'Academy of Fine Arts, Kolkata',
              'Music Academy, Chennai',
              'Prithvi Theatre, Mumbai',
              'Siri Fort Auditorium, Delhi',
              'Kamani Auditorium, Delhi'
            ].map((venue, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-6 text-center">
                <Building className="w-8 h-8 text-gov-blue mx-auto mb-3" />
                <p className="text-gray-700 font-medium">{venue}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Locations;
