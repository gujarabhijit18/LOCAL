import { useState } from 'react';
import { workshops } from '../data/workshops';
import WorkshopCard from '../components/WorkshopCard';
import { Filter, Search, Calendar } from 'lucide-react';

const Workshops = () => {
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const cities = ['all', ...Array.from(new Set(workshops.map(w => w.city)))];
  
  const filteredWorkshops = workshops.filter(workshop => {
    const matchesCity = cityFilter === 'all' || workshop.city === cityFilter;
    const matchesSearch = workshop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workshop.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workshop.trainer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCity && matchesSearch;
  });

  const cityCounts = cities.reduce((acc, city) => {
    acc[city] = city === 'all' 
      ? workshops.length 
      : workshops.filter(w => w.city === city).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gov-blue to-gov-light-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Workshops</h1>
          <p className="text-xl max-w-3xl">
            Join our intensive workshops conducted by industry experts across major cities. 
            Learn various aspects of theatre from acting to direction, from scriptwriting to stage management.
          </p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search workshops by title, trainer, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue focus:border-transparent"
              />
            </div>

            {/* City Filter */}
            <div className="flex items-center gap-4">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Filter by City:</span>
              <div className="flex flex-wrap gap-2">
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => setCityFilter(city)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      cityFilter === city
                        ? 'bg-gov-blue text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {city === 'all' ? 'All Cities' : city} ({cityCounts[city]})
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Count */}
      <section className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredWorkshops.length}</span> workshop{filteredWorkshops.length !== 1 ? 's' : ''}
              {cityFilter !== 'all' && ` in ${cityFilter}`}
            </p>
            <div className="flex items-center text-gray-600">
              <Calendar className="w-4 h-4 mr-2" />
              <span>Updated regularly with new workshops</span>
            </div>
          </div>
        </div>
      </section>

      {/* Workshops Grid */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredWorkshops.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No workshops found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search or filter criteria to find more workshops.
              </p>
              <button
                onClick={() => {
                  setCityFilter('all');
                  setSearchTerm('');
                }}
                className="px-6 py-2 bg-gov-blue text-white rounded-lg hover:bg-gov-light-blue transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredWorkshops.map((workshop) => (
                <WorkshopCard key={workshop.id} workshop={workshop} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Workshop Types */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Workshop Categories</h2>
            <p className="text-xl text-gray-600">Explore different types of theatre workshops we offer</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-purple-50 rounded-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-purple-500 rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Acting</h3>
              <p className="text-gray-600">Fundamental to advanced acting techniques</p>
            </div>
            
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Direction</h3>
              <p className="text-gray-600">Learn the art of theatrical direction</p>
            </div>
            
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-green-500 rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Writing</h3>
              <p className="text-gray-600">Scriptwriting and play development</p>
            </div>
            
            <div className="text-center p-6 bg-orange-50 rounded-lg">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-orange-500 rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Technical</h3>
              <p className="text-gray-600">Stage management and technical skills</p>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Info */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gov-blue rounded-lg p-8 text-white">
            <h2 className="text-3xl font-bold mb-6">How to Register</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Choose Workshop</h3>
                <p className="text-gray-100">Browse our workshops and select the one that interests you</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Fill Registration Form</h3>
                <p className="text-gray-100">Complete the registration form with your details</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Confirm & Pay</h3>
                <p className="text-gray-100">Confirm your registration and complete the payment</p>
              </div>
            </div>
            <div className="text-center mt-8">
              <p className="text-lg mb-4">Need help with registration? Call us at +91 98765 43210</p>
              <button className="px-8 py-3 bg-white text-gov-blue font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Workshops;
