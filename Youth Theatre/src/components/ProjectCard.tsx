import { useState } from 'react';
import type { Project } from '../types';
import { Play, Calendar, Eye, ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

const ProjectCard = ({ project, featured = false }: ProjectCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'play':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'workshop':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'festival':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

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
          <div className="bg-gov-blue text-white px-3 py-1 rounded-full text-xs font-bold">
            Featured
          </div>
        </div>
      )}

      {/* Image/Video */}
      <div className="relative h-64 overflow-hidden bg-gray-100">
        <img
          src={project.image}
          alt={project.title}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Loading Skeleton */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse"></div>
        )}

        {/* Video Play Button */}
        {project.videoUrl && (
          <div className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-16 h-16 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300 border-2 border-white/50"
            >
              <Play className="w-8 h-8 text-gov-blue ml-1" />
            </a>
          </div>
        )}

        {/* Type Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize border ${getTypeColor(project.type)}`}>
            {project.type}
          </span>
        </div>

        {/* Year Badge */}
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-lg shadow-lg border border-gov-blue/20">
            <div className="flex items-center text-sm">
              <Calendar className="w-3 h-3 mr-1 text-gov-blue" />
              <span className="font-semibold text-gray-900">{project.year}</span>
            </div>
          </div>
        </div>

        {/* Quick Stats Overlay */}
        <div className={`absolute bottom-4 left-4 right-4 flex items-center justify-between transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="flex items-center space-x-3 text-white text-sm">
            <div className="flex items-center">
              <Eye className="w-4 h-4 mr-1" />
              <span>1.2k views</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-gov-blue transition-colors flex-1">
            {project.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-3 py-1 bg-gov-light/10 text-gov-blue text-xs rounded-full font-medium">
            {project.type}
          </span>
          <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
            {project.year}
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            {project.videoUrl && (
              <span className="text-xs text-gov-blue font-medium flex items-center">
                <Play className="w-3 h-3 mr-1" />
                Video Available
              </span>
            )}
          </div>
          
          <button className="inline-flex items-center px-4 py-2 bg-gov-blue text-white rounded-lg font-semibold hover:bg-gov-light transition-all duration-300 group">
            View Project
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Hover Effect Border */}
      <div className={`absolute inset-0 border-2 border-gov-blue rounded-2xl transition-opacity duration-300 pointer-events-none ${
        isHovered ? 'opacity-100' : 'opacity-0'
      }`}></div>
    </div>
  );
};

export default ProjectCard;
