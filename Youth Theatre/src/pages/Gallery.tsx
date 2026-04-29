import { useState } from 'react';
import VideoEmbed from '../components/VideoEmbed';
import { Play, Grid, List } from 'lucide-react';

const Gallery = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState<'all' | 'videos' | 'photos'>('all');

  // Sample video data
  const videos = [
    {
      id: '1',
      title: 'Street Voices - Mumbai Performance',
      url: 'https://youtube.com/watch?v=demo1',
      thumbnail: '/api/placeholder/400/300',
      description: 'Powerful street theatre addressing urban youth issues',
      year: '2023'
    },
    {
      id: '2',
      title: 'Rural Theatre Initiative Documentary',
      url: 'https://youtube.com/watch?v=demo2',
      thumbnail: '/api/placeholder/400/300',
      description: 'Bringing theatre education to rural Maharashtra',
      year: '2023'
    },
    {
      id: '3',
      title: 'National Youth Theatre Festival Highlights',
      url: 'https://youtube.com/watch?v=demo3',
      thumbnail: '/api/placeholder/400/300',
      description: 'Annual festival showcasing young talent',
      year: '2024'
    },
    {
      id: '4',
      title: 'Digital Storytelling Workshop Showcase',
      url: 'https://youtube.com/watch?v=demo4',
      thumbnail: '/api/placeholder/400/300',
      description: 'Exploring theatre and digital media intersection',
      year: '2024'
    },
    {
      id: '5',
      title: 'Heritage Play Series - Episode 1',
      url: 'https://youtube.com/watch?v=demo5',
      thumbnail: '/api/placeholder/400/300',
      description: 'Theatrical adaptations of Indian folk tales',
      year: '2024'
    },
    {
      id: '6',
      title: 'Contemporary Dance Showcase',
      url: 'https://youtube.com/watch?v=demo6',
      thumbnail: '/api/placeholder/400/300',
      description: 'Modern dance performances blending styles',
      year: '2024'
    }
  ];

  // Sample photo data
  const photos = [
    {
      id: '1',
      src: '/api/placeholder/400/300',
      title: 'Workshop in Progress',
      category: 'Workshop',
      year: '2024'
    },
    {
      id: '2',
      src: '/api/placeholder/400/300',
      title: 'Stage Performance',
      category: 'Performance',
      year: '2024'
    },
    {
      id: '3',
      src: '/api/placeholder/400/300',
      title: 'Rehearsal Session',
      category: 'Rehearsal',
      year: '2023'
    },
    {
      id: '4',
      src: '/api/placeholder/400/300',
      title: 'Group Performance',
      category: 'Performance',
      year: '2024'
    },
    {
      id: '5',
      src: '/api/placeholder/400/300',
      title: 'Training Session',
      category: 'Workshop',
      year: '2023'
    },
    {
      id: '6',
      src: '/api/placeholder/400/300',
      title: 'Festival Opening',
      category: 'Festival',
      year: '2024'
    },
    {
      id: '7',
      src: '/api/placeholder/400/300',
      title: 'Behind the Scenes',
      category: 'Backstage',
      year: '2024'
    },
    {
      id: '8',
      src: '/api/placeholder/400/300',
      title: 'Award Ceremony',
      category: 'Event',
      year: '2023'
    }
  ];

  const filteredContent = filter === 'all' 
    ? [...videos, ...photos]
    : filter === 'videos' 
    ? videos 
    : photos;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gov-blue to-gov-light-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Gallery</h1>
          <p className="text-xl max-w-3xl">
            Explore our collection of performances, workshops, and events through videos and photographs. 
            Witness the journey of young artists as they transform through theatre education.
          </p>
        </div>
      </div>

      {/* Filter and View Controls */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Filter */}
            <div className="flex items-center gap-4">
              <span className="text-gray-700 font-medium">Filter:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === 'all'
                      ? 'bg-gov-blue text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All ({videos.length + photos.length})
                </button>
                <button
                  onClick={() => setFilter('videos')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === 'videos'
                      ? 'bg-gov-blue text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Videos ({videos.length})
                </button>
                <button
                  onClick={() => setFilter('photos')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === 'photos'
                      ? 'bg-gov-blue text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Photos ({photos.length})
                </button>
              </div>
            </div>

            {/* View Mode */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-gov-blue text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-gov-blue text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredContent.map((item) => {
                if ('url' in item) {
                  // Video item
                  return (
                    <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                      <div className="relative aspect-video bg-gray-200">
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-16 h-16 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                          >
                            <Play className="w-8 h-8 text-gov-blue ml-1" />
                          </a>
                        </div>
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-red-600 text-white text-sm font-semibold rounded-full">
                            VIDEO
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                        <p className="text-gray-500 text-xs">{item.year}</p>
                      </div>
                    </div>
                  );
                } else {
                  // Photo item
                  return (
                    <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                      <div className="relative aspect-square bg-gray-200">
                        <img
                          src={item.src}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full">
                            PHOTO
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                        <div className="flex justify-between text-sm text-gray-500">
                          <span>{item.category}</span>
                          <span>{item.year}</span>
                        </div>
                      </div>
                    </div>
                  );
                }
              })}
            </div>
          ) : (
            <div className="space-y-6">
              {filteredContent.map((item) => {
                if ('url' in item) {
                  // Video item in list view
                  return (
                    <div key={item.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="md:w-1/3">
                          <div className="relative aspect-video bg-gray-200 rounded-lg overflow-hidden">
                            <img
                              src={item.thumbnail}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                              >
                                <Play className="w-6 h-6 text-gov-blue ml-1" />
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="md:w-2/3">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <span className="inline-block px-3 py-1 bg-red-600 text-white text-sm font-semibold rounded-full mb-2">
                                VIDEO
                              </span>
                              <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                              <p className="text-gray-600 mb-2">{item.description}</p>
                              <p className="text-gray-500 text-sm">{item.year}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                } else {
                  // Photo item in list view
                  return (
                    <div key={item.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="md:w-1/3">
                          <div className="relative aspect-square bg-gray-200 rounded-lg overflow-hidden">
                            <img
                              src={item.src}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                        <div className="md:w-2/3">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <span className="inline-block px-3 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full mb-2">
                                PHOTO
                              </span>
                              <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                              <div className="flex gap-4 text-sm text-gray-500">
                                <span>{item.category}</span>
                                <span>{item.year}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }
              })}
            </div>
          )}
        </div>
      </section>

      {/* Featured Videos Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Videos</h2>
            <p className="text-xl text-gray-600">Our most popular and impactful performances</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <VideoEmbed 
              videoUrl="https://youtube.com/watch?v=demo1" 
              title="Street Voices - Mumbai Performance" 
            />
            <VideoEmbed 
              videoUrl="https://youtube.com/watch?v=demo2" 
              title="Rural Theatre Initiative Documentary" 
            />
          </div>
        </div>
      </section>

      {/* Storage Information */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gov-blue rounded-lg p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">Media Library Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-3">Video Content</h3>
                <ul className="space-y-2 text-gray-100">
                  <li>• 50+ GB of workshop recordings</li>
                  <li>• Performance videos from past 5 years</li>
                  <li>• Tutorial and training content</li>
                  <li>• Interview and documentary footage</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">Photo Archives</h3>
                <ul className="space-y-2 text-gray-100">
                  <li>• 10,000+ high-resolution photos</li>
                  <li>• Event coverage and behind-the-scenes</li>
                  <li>• Participant and trainer portraits</li>
                  <li>• Venue and production documentation</li>
                </ul>
              </div>
            </div>
            <p className="mt-6 text-sm text-gray-100">
              Note: All media content is stored externally and streamed through our content delivery network 
              to ensure optimal performance and accessibility.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
