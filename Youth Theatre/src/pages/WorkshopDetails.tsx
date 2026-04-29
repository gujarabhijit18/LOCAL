import { useParams, Link } from 'react-router-dom';
import { workshops } from '../data/workshops';
import MapEmbed from '../components/MapEmbed';
import { Calendar, Clock, MapPin, Users, Phone, Car, Train, Plane, Hotel, Coffee } from 'lucide-react';

const WorkshopDetails = () => {
  const { id } = useParams<{ id: string }>();
  const workshop = workshops.find(w => w.id === id);

  if (!workshop) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Workshop Not Found</h1>
          <p className="text-gray-600 mb-8">The workshop you're looking for doesn't exist.</p>
          <Link
            to="/workshops"
            className="px-6 py-3 bg-gov-blue text-white rounded-lg hover:bg-gov-light-blue transition-colors"
          >
            Back to Workshops
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-gov-blue/90 to-gov-light-blue/90">
        <img
          src={workshop.image}
          alt={workshop.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gov-blue/90 to-gov-light-blue/90"></div>
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{workshop.title}</h1>
            <div className="flex flex-wrap justify-center gap-4 text-lg">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                {workshop.city}
              </div>
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                {workshop.date}
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                {workshop.time}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Workshop Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Workshop</h2>
                <p className="text-lg text-gray-700 mb-6">{workshop.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">What You'll Learn</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="text-gov-blue mr-2">•</span>
                        Fundamental theatre techniques and principles
                      </li>
                      <li className="flex items-start">
                        <span className="text-gov-blue mr-2">•</span>
                        Character development and performance skills
                      </li>
                      <li className="flex items-start">
                        <span className="text-gov-blue mr-2">•</span>
                        Stage presence and confidence building
                      </li>
                      <li className="flex items-start">
                        <span className="text-gov-blue mr-2">•</span>
                        Collaborative performance techniques
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Workshop Highlights</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="text-gov-blue mr-2">•</span>
                        Hands-on practical sessions
                      </li>
                      <li className="flex items-start">
                        <span className="text-gov-blue mr-2">•</span>
                        Individual attention from trainer
                      </li>
                      <li className="flex items-start">
                        <span className="text-gov-blue mr-2">•</span>
                        Certificate of completion
                      </li>
                      <li className="flex items-start">
                        <span className="text-gov-blue mr-2">•</span>
                        Performance opportunity
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Trainer Info */}
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Workshop Trainer</h2>
                <div className="flex items-center space-x-6">
                  <div className="w-24 h-24 bg-gray-200 rounded-full">
                    <img
                      src="/api/placeholder/200/200"
                      alt={workshop.trainer}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{workshop.trainer}</h3>
                    <p className="text-gray-600 mb-2">Senior Theatre Instructor</p>
                    <p className="text-gray-700">
                      Expert with over 15 years of experience in theatre education and performance. 
                      Specialized in contemporary theatre techniques and youth development.
                    </p>
                  </div>
                </div>
              </div>

              {/* Venue Details */}
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Venue Information</h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-gov-blue mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Address</h3>
                      <p className="text-gray-700">{workshop.venue}</p>
                      <p className="text-gray-700">{workshop.city}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 text-gov-blue mr-2" />
                      <span className="text-gray-700">{workshop.time}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 text-gov-blue mr-2" />
                      <span className="text-gray-700">{workshop.date}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-5 h-5 text-gov-blue mr-2" />
                      <span className="text-gray-700">Max 25 participants</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Registration Card */}
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-gov-blue mb-2">₹{workshop.price}</div>
                  <p className="text-gray-600">Per Participant</p>
                </div>
                
                <button className="w-full bg-gov-blue text-white py-3 px-6 rounded-lg hover:bg-gov-light-blue transition-colors font-medium mb-4">
                  Register Now
                </button>
                
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">Limited seats available</p>
                  <p className="text-sm text-gray-600">Call: +91 98765 43210</p>
                </div>
              </div>

              {/* Quick Info */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">7 Hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Certificate:</span>
                    <span className="font-medium">Yes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Materials:</span>
                    <span className="font-medium">Included</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Level:</span>
                    <span className="font-medium">Beginner</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Workshop Location</h2>
          <MapEmbed mapUrl={workshop.mapUrl} title={workshop.venue} />
        </div>
      </section>

      {/* Nearby Facilities */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Hotels */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Hotel className="w-6 h-6 text-gov-blue mr-2" />
                Nearby Hotels
              </h3>
              <ul className="space-y-3">
                {workshop.nearbyHotels.map((hotel, index) => (
                  <li key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">{hotel}</span>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(hotel + ' ' + workshop.city)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gov-blue hover:text-gov-light-blue text-sm"
                    >
                      Get Directions
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cafes */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Coffee className="w-6 h-6 text-gov-blue mr-2" />
                Nearby Cafes & Restaurants
              </h3>
              <ul className="space-y-3">
                {workshop.nearbyCafes.map((cafe, index) => (
                  <li key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">{cafe}</span>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(cafe + ' ' + workshop.city)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gov-blue hover:text-gov-light-blue text-sm"
                    >
                      Get Directions
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Transportation */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Transportation Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Car className="w-8 h-8 text-gov-blue mr-3" />
                <h3 className="text-lg font-semibold text-gray-900">Bus Stand</h3>
              </div>
              <p className="text-gray-700">{workshop.transport.busStand}</p>
              <p className="text-sm text-gray-600 mt-2">Auto-rickshaws and taxis available</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Train className="w-8 h-8 text-gov-blue mr-3" />
                <h3 className="text-lg font-semibold text-gray-900">Railway Station</h3>
              </div>
              <p className="text-gray-700">{workshop.transport.railwayStation}</p>
              <p className="text-sm text-gray-600 mt-2">Local trains and metro connectivity</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Plane className="w-8 h-8 text-gov-blue mr-3" />
                <h3 className="text-lg font-semibold text-gray-900">Airport</h3>
              </div>
              <p className="text-gray-700">{workshop.transport.airport}</p>
              <p className="text-sm text-gray-600 mt-2">Airport shuttle and prepaid taxis</p>
            </div>
          </div>

          {/* Cab Services */}
          <div className="mt-8 bg-gov-blue rounded-lg p-6 text-white">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Phone className="w-6 h-6 mr-2" />
              Cab Services
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">Ride-Hailing Apps</h4>
                <ul className="space-y-1 text-gray-100">
                  <li>• Ola: Available 24/7</li>
                  <li>• Uber: Available 24/7</li>
                  <li>• Rapido: Bike taxis available</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Local Taxi Services</h4>
                <ul className="space-y-1 text-gray-100">
                  <li>• City Taxis: +91 98765 11111</li>
                  <li>• Radio Cabs: +91 98765 22222</li>
                  <li>• Prepaid Booth: Available at stations</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back Button */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/workshops"
            className="inline-flex items-center px-6 py-3 border-2 border-gov-blue text-gov-blue font-medium rounded-lg hover:bg-gov-blue hover:text-white transition-colors"
          >
            ← Back to Workshops
          </Link>
        </div>
      </section>
    </div>
  );
};

export default WorkshopDetails;
