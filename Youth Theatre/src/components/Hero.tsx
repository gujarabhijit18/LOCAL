import { ArrowRight, Play, Users, Award, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: "/api/placeholder/1920/1080",
      title: "Youth Theatre Performance",
      description: "Empowering young talent across India"
    },
    {
      image: "/api/placeholder/1920/1080", 
      title: "Cultural Development",
      description: "Preserving and promoting Indian culture"
    },
    {
      image: "/api/placeholder/1920/1080",
      title: "National Workshops", 
      description: "Training the next generation"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-gov-blue via-gov-blue to-gov-dark-blue">
      {/* Sliding Background Images */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gov-blue/95 via-gov-blue/85 to-gov-dark-blue/95"></div>
          </div>
        ))}
      </div>

      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Slide Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 border border-white/30"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 border border-white/30"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white w-8' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      {/* Government Header */}
      <div className="absolute top-0 left-0 right-0 w-full bg-white/10 backdrop-blur-sm border-b border-white/20 z-30">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between text-white text-sm">
            <div className="flex items-center space-x-6">
              <span className="font-semibold">🇮🇳 Government of India</span>
              <span className="hidden md:block">|</span>
              <span className="hidden md:block">Ministry of Culture</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="hidden lg:block">Last Updated: {new Date().toLocaleDateString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 w-full max-w-screen-2xl mx-auto pt-20">
        {/* Badge */}
        <div className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-8 border border-white/30 animate-pulse">
          <Award className="w-5 h-5 mr-3" />
          <span className="bg-gradient-to-r from-white to-gov-light bg-clip-text text-transparent">
            National Youth Development Program
          </span>
        </div>

        {/* Main Heading */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-4 leading-tight tracking-tight">
            <span className="block bg-gradient-to-r from-white via-gov-light to-white bg-clip-text text-transparent animate-gradient">
              Youth Theatre
            </span>
            <span className="block text-4xl md:text-5xl lg:text-6xl mt-2 text-gov-light font-semibold">
              Development Program
            </span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-gov-light to-white mx-auto rounded-full"></div>
        </div>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl lg:text-3xl mb-12 max-w-5xl mx-auto text-gov-light leading-relaxed font-light">
          Empowering young talent through <span className="font-semibold text-white">theatre education</span>, 
          <span className="font-semibold text-white"> performance opportunities</span>, and 
          <span className="font-semibold text-white">cultural development</span> across India
        </p>
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <Users className="w-8 h-8 mx-auto mb-3 text-gov-light" />
            <div className="text-3xl font-bold mb-1">50,000+</div>
            <div className="text-sm text-gov-light">Youth Empowered</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <MapPin className="w-8 h-8 mx-auto mb-3 text-gov-light" />
            <div className="text-3xl font-bold mb-1">28</div>
            <div className="text-sm text-gov-light">States & UTs</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <Award className="w-8 h-8 mx-auto mb-3 text-gov-light" />
            <div className="text-3xl font-bold mb-1">100+</div>
            <div className="text-sm text-gov-light">Awards Won</div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
          <Link
            to="/workshops"
            className="group relative inline-flex items-center px-10 py-5 bg-white text-gov-blue font-bold rounded-xl hover:bg-gov-light transition-all duration-500 shadow-2xl hover:shadow-3xl transform hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              Register for Workshop
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-gov-light to-gov-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Link>
          <Link
            to="/courses"
            className="group relative inline-flex items-center px-10 py-5 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-gov-blue transition-all duration-500 shadow-2xl hover:shadow-3xl transform hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              Explore Courses
              <ArrowRight className="ml-3 w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300" />
            </span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Link>
        </div>

        {/* Video Section */}
        <div className="flex flex-col items-center space-y-4">
          <button className="group flex items-center gap-4 text-white hover:text-gov-light transition-all duration-300">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all duration-300 border-2 border-white/30 group-hover:border-gov-light">
              <Play className="w-10 h-10 text-white group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-left">
              <span className="text-xl font-semibold block">Watch Our Story</span>
              <span className="text-sm text-gov-light">3 min overview</span>
            </div>
          </button>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 w-full">
        <svg className="w-full h-24 text-white" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V60Z" fill="currentColor"/>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
