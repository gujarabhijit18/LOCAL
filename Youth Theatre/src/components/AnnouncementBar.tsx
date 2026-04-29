import { useState, useEffect } from 'react';
import { X, Bell, Calendar, Award } from 'lucide-react';

interface Announcement {
  id: string;
  type: 'notice' | 'course' | 'update';
  message: string;
  link?: string;
  linkText?: string;
  priority: 'high' | 'medium' | 'low';
}

const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [currentAnnouncement, setCurrentAnnouncement] = useState(0);

  const announcements: Announcement[] = [
    {
      id: '1',
      type: 'notice',
      message: '🎭 National Youth Theatre Festival 2024 - Registrations Open!',
      link: '/workshops',
      linkText: 'Register Now',
      priority: 'high'
    },
    {
      id: '2',
      type: 'course',
      message: '📚 New Advanced Acting Workshop starting next month in Mumbai',
      link: '/courses',
      linkText: 'Learn More',
      priority: 'medium'
    },
    {
      id: '3',
      type: 'update',
      message: '🏆 Congratulations to our winners at the State Theatre Competition!',
      priority: 'low'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAnnouncement((prev) => (prev + 1) % announcements.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [announcements.length]);

  const announcement = announcements[currentAnnouncement];

  if (!isVisible) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'notice':
        return <Bell className="w-4 h-4" />;
      case 'course':
        return <Calendar className="w-4 h-4" />;
      case 'update':
        return <Award className="w-4 h-4" />;
      default:
        return <Bell className="w-4 h-4" />;
    }
  };

  const getBgColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'medium':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'low':
        return 'bg-green-50 border-green-200 text-green-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  return (
    <div className={`relative border-b ${getBgColor(announcement.priority)}`}>
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1">
            <div className="flex items-center space-x-2">
              {getIcon(announcement.type)}
              <span className="text-sm font-medium">{announcement.message}</span>
            </div>
            
            {announcement.link && (
              <a
                href={announcement.link}
                className="inline-flex items-center text-sm font-semibold underline hover:no-underline ml-4"
              >
                {announcement.linkText}
              </a>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {/* Indicators */}
            <div className="hidden sm:flex items-center space-x-2">
              {announcements.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentAnnouncement(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    index === currentAnnouncement
                      ? 'bg-current w-6'
                      : 'bg-current/40 hover:bg-current/60'
                  }`}
                  aria-label={`Go to announcement ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setIsVisible(false)}
              className="p-1 rounded-full hover:bg-current/10 transition-colors"
              aria-label="Close announcement"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
