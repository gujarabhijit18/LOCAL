import { useState, useRef, useEffect } from 'react';
import { Menu, X, Phone, Mail, Building, ChevronDown, MapPin, Image, BookOpen, HelpCircle, LogIn, UserPlus } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { isAuthenticated, user, logout } = useAuthStore();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    {
      name: 'Home',
      path: '/',
      icon: null
    },
    {
      name: 'About',
      icon: null,
      dropdown: [
        { name: 'Our Mission', path: '/about#mission' },
        { name: 'Team', path: '/about#team' },
        { name: 'History', path: '/about#history' },
        { name: 'Achievements', path: '/about#achievements' }
      ]
    },
    {
      name: 'Programs',
      icon: <BookOpen className="w-4 h-4" />,
      dropdown: [
        { name: 'Workshops', path: '/workshops' },
        { name: 'Courses', path: '/courses' },
        { name: 'Projects', path: '/projects' },
        { name: 'Events', path: '/events' }
      ]
    },
    {
      name: 'Resources',
      icon: <Image className="w-4 h-4" />,
      dropdown: [
        { name: 'Gallery', path: '/gallery' },
        { name: 'Videos', path: '/videos' },
        { name: 'Publications', path: '/publications' },
        { name: 'Downloads', path: '/downloads' }
      ]
    },
    {
      name: 'Locations',
      icon: <MapPin className="w-4 h-4" />,
      dropdown: [
        { name: 'All Centers', path: '/locations' },
        { name: 'Mumbai', path: '/locations/mumbai' },
        { name: 'Delhi', path: '/locations/delhi' },
        { name: 'Bangalore', path: '/locations/bangalore' }
      ]
    },
    {
      name: 'Contact',
      icon: <HelpCircle className="w-4 h-4" />,
      dropdown: [
        { name: 'Get in Touch', path: '/contact' },
        { name: 'Support', path: '/support' },
        { name: 'FAQ', path: '/faq' }
      ]
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDropdownToggle = (name: string) => {
    setDropdownOpen(dropdownOpen === name ? null : name);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b-4 border-gov-blue shadow-xl">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-12 h-12 bg-gov-blue rounded-lg">
              <Building className="w-8 h-8 text-white" />
            </div>
            <Link to="/" className="flex-shrink-0">
              <div className="flex flex-col">
                <span className="text-gov-blue font-bold text-xl lg:text-2xl leading-tight">
                  Youth Theatre
                </span>
                <span className="text-gov-gray text-sm lg:text-base">
                  Development Program
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center space-x-1" ref={dropdownRef}>
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                {link.dropdown ? (
                  <button
                    onClick={() => handleDropdownToggle(link.name)}
                    className={`flex items-center px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      dropdownOpen === link.name
                        ? 'bg-gov-blue text-white shadow-md'
                        : 'text-gray-700 hover:bg-gov-light hover:text-white hover:shadow-md'
                    }`}
                  >
                    {link.icon && <span className="mr-2">{link.icon}</span>}
                    {link.name}
                    <ChevronDown className={`ml-2 w-4 h-4 transition-transform duration-200 ${
                      dropdownOpen === link.name ? 'rotate-180' : ''
                    }`} />
                  </button>
                ) : (
                  <Link
                    to={link.path}
                    className={`px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      isActive(link.path)
                        ? 'bg-gov-blue text-white shadow-md transform scale-105'
                        : 'text-gray-700 hover:bg-gov-light hover:text-white hover:shadow-md'
                    }`}
                  >
                    {link.icon && <span className="mr-2">{link.icon}</span>}
                    {link.name}
                  </Link>
                )}

                {/* Dropdown Menu */}
                {link.dropdown && dropdownOpen === link.name && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-2xl border border-gov-light/20 overflow-hidden">
                    <div className="py-2">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="block px-4 py-3 text-sm text-gray-700 hover:bg-gov-light hover:text-white transition-colors duration-200"
                          onClick={() => setDropdownOpen(null)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center text-gray-600 hover:text-gov-blue transition-colors">
                <Phone className="w-4 h-4 mr-2" />
                <span className="font-medium">+91 98765 43210</span>
              </div>
              <div className="flex items-center text-gray-600 hover:text-gov-blue transition-colors">
                <Mail className="w-4 h-4 mr-2" />
                <span className="font-medium">info@youththeatre.org</span>
              </div>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-3">
              {isAuthenticated ? (
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-700">
                    {user?.name}
                  </span>
                  <button
                    onClick={logout}
                    className="px-4 py-2 bg-red-50 text-red-600 rounded-lg font-semibold hover:bg-red-100 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link
                    to="/login"
                    className="flex items-center px-4 py-2 text-gov-blue font-semibold hover:bg-gov-light/10 rounded-lg transition-colors"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="flex items-center px-4 py-2 bg-gov-blue text-white rounded-lg font-semibold hover:bg-gov-light transition-colors"
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-3 rounded-lg text-gray-700 hover:text-gov-blue hover:bg-gov-light/10 focus:outline-none focus:ring-2 focus:ring-gov-blue transition-all duration-200"
            >
              {isOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="xl:hidden bg-white border-t-2 border-gov-light shadow-lg">
          <div className="px-4 py-6 space-y-2">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.dropdown ? (
                  <div className="space-y-2">
                    <div className="flex items-center px-4 py-3 text-gov-blue font-semibold">
                      {link.icon && <span className="mr-2">{link.icon}</span>}
                      {link.name}
                    </div>
                    <div className="ml-4 space-y-1">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="block px-4 py-2 text-sm text-gray-600 hover:bg-gov-light hover:text-white transition-colors duration-200"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className={`block px-4 py-3 rounded-lg text-base font-semibold transition-all duration-200 ${
                      isActive(link.path)
                        ? 'bg-gov-blue text-white shadow-md'
                        : 'text-gray-700 hover:bg-gov-light hover:text-white'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.icon && <span className="mr-2">{link.icon}</span>}
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-6 mt-6 border-t-2 border-gov-light space-y-4">
              <div className="flex items-center px-4 text-gray-600">
                <Phone className="w-5 h-5 mr-3 text-gov-blue" />
                <span className="font-medium">+91 98765 43210</span>
              </div>
              <div className="flex items-center px-4 text-gray-600">
                <Mail className="w-5 h-5 mr-3 text-gov-blue" />
                <span className="font-medium">info@youththeatre.org</span>
              </div>

              {/* Mobile Auth */}
              {isAuthenticated ? (
                <div className="px-4 space-y-3">
                  <div className="flex items-center text-gray-700 font-medium">
                    <span>{user?.name}</span>
                  </div>
                  <button
                    onClick={logout}
                    className="w-full px-4 py-3 bg-red-50 text-red-600 rounded-lg font-semibold hover:bg-red-100 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="px-4 space-y-3">
                  <Link
                    to="/login"
                    className="block w-full px-4 py-3 text-center text-gov-blue font-semibold bg-gov-light/10 rounded-lg hover:bg-gov-light/20 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="block w-full px-4 py-3 text-center bg-gov-blue text-white rounded-lg font-semibold hover:bg-gov-light transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
