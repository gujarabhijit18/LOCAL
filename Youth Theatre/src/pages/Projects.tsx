import { useState } from 'react';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { Filter } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState<'all' | 'play' | 'workshop' | 'festival'>('all');

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.type === filter);

  const typeCounts = {
    all: projects.length,
    play: projects.filter(p => p.type === 'play').length,
    workshop: projects.filter(p => p.type === 'workshop').length,
    festival: projects.filter(p => p.type === 'festival').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gov-blue to-gov-light-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Projects</h1>
          <p className="text-xl max-w-3xl">
            Explore our portfolio of theatrical productions, workshops, and community engagement projects 
            that showcase the talent and creativity of young artists across India
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center">
              <Filter className="w-5 h-5 text-gray-600 mr-2" />
              <span className="text-gray-700 font-medium">Filter by Type:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(typeCounts).map(([type, count]) => (
                <button
                  key={type}
                  onClick={() => setFilter(type as any)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === type
                      ? 'bg-gov-blue text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)} ({count})
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No projects found for this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Project Impact</h2>
            <p className="text-xl text-gray-600">The reach and influence of our theatrical initiatives</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-gov-blue mb-2">100+</div>
              <div className="text-gray-600">Total Productions</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gov-blue mb-2">50+</div>
              <div className="text-gray-600">Cities Covered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gov-blue mb-2">1M+</div>
              <div className="text-gray-600">Audience Reached</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gov-blue mb-2">5000+</div>
              <div className="text-gray-600">Young Artists</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Projects</h2>
            <p className="text-xl text-gray-600">Our most impactful and celebrated theatrical works</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-64 bg-gray-200">
                <img
                  src="/api/placeholder/600/400"
                  alt="Street Voices"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Street Voices - Mumbai</h3>
                <p className="text-gray-700 mb-4">
                  A groundbreaking street theatre production that addressed urban youth issues and sparked 
                  conversations about social change across Mumbai's communities. This project reached over 
                  50,000 people and inspired similar initiatives in other cities.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">Social Impact</span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Community Engagement</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Award Winning</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-64 bg-gray-200">
                <img
                  src="/api/placeholder/600/400"
                  alt="Rural Theatre Initiative"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Rural Theatre Initiative</h3>
                <p className="text-gray-700 mb-4">
                  An ambitious program that brought theatre education to rural communities across Maharashtra, 
                  training over 2,000 young people and establishing 25 community theatre groups that continue 
                  to create and perform locally relevant content.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">Education</span>
                  <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">Rural Development</span>
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">Sustainable</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
