import { AlertCircle, X } from 'lucide-react';
import { useState } from 'react';

const GovernmentNotice = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-yellow-50 border-b-4 border-yellow-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <AlertCircle className="w-5 h-5 text-yellow-600 mr-3 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-yellow-800">
                <span className="font-semibold">Government Notice:</span> 
                <span className="ml-2">
                  Registration for Government Certified Courses starting soon. Youth Theatre College coming in 2025. 
                  <a href="/courses" className="underline font-medium hover:text-yellow-900 ml-1">
                    Learn more →
                  </a>
                </span>
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="ml-4 text-yellow-600 hover:text-yellow-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GovernmentNotice;
