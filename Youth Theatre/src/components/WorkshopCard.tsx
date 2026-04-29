import { useState } from 'react';
import type { Workshop } from '../types';
import { Calendar, MapPin, Users, Clock, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface WorkshopCardProps {
  workshop: Workshop;
  featured?: boolean;
}

const WorkshopCard = ({ workshop, featured = false }: WorkshopCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 ${
        featured ? 'ring-2 ring-gov-blue ring-offset-2' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-gov-blue text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
            <Star className="w-3 h-3 mr-1" />
            Featured
          </div>
        </div>
      )}

      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={workshop.image}
          alt={workshop.title}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Loading Skeleton */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse"></div>
        )}

        {/* Price Badge */}
        <div className="absolute top-4 left-4 z-10">
          <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg border border-gov-blue/20">
            <span className="text-lg font-bold text-gov-blue">₹{workshop.price}</span>
          </div>
        </div>

        {/* Overlay on Hover */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}></div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-gov-blue transition-colors flex-1">
            {workshop.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
          {workshop.description}
        </p>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
            <Calendar className="w-4 h-4 mr-2 text-gov-blue flex-shrink-0" />
            <span className="truncate">{workshop.date}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
            <Clock className="w-4 h-4 mr-2 text-gov-blue flex-shrink-0" />
            <span className="truncate">{workshop.time}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
            <MapPin className="w-4 h-4 mr-2 text-gov-blue flex-shrink-0" />
            <span className="truncate">{workshop.city}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
            <Users className="w-4 h-4 mr-2 text-gov-blue flex-shrink-0" />
            <span className="truncate">{workshop.trainer}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            <div className="flex items-center text-xs text-gray-500">
              <Users className="w-3 h-3 mr-1" />
              <span>Max 30</span>
            </div>
          </div>
          
          <Link
            to={`/workshops/${workshop.id}`}
            className="inline-flex items-center px-4 py-2 bg-gov-blue text-white rounded-lg font-semibold hover:bg-gov-light transition-all duration-300 group"
          >
            View Details
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Hover Effect Border */}
      <div className={`absolute inset-0 border-2 border-gov-blue rounded-2xl transition-opacity duration-300 pointer-events-none ${
        isHovered ? 'opacity-100' : 'opacity-0'
      }`}></div>
    </div>
  );
};

export default WorkshopCard;
