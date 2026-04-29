import { courses } from '../data/courses';
import { GraduationCap, Award, Clock, Users, BookOpen, CheckCircle, AlertCircle } from 'lucide-react';

const Courses = () => {
  const upcomingCourses = courses.filter(course => course.comingSoon);
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gov-blue to-gov-light-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Government Certified Courses</h1>
          <p className="text-xl max-w-3xl">
            Advance your theatre education with our government-recognized certification programs. 
            Build a professional career in performing arts with comprehensive curriculum and industry exposure.
          </p>
        </div>
      </div>

      {/* Government Notice */}
      <section className="py-8 bg-yellow-50 border-b-4 border-yellow-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <AlertCircle className="w-6 h-6 text-yellow-600 mr-3 flex-shrink-0" />
            <div>
              <p className="text-yellow-800 font-semibold">
                Government Recognition: All courses are approved by the Ministry of Culture, Government of India
              </p>
              <p className="text-yellow-700 text-sm mt-1">
                Registration for 2024-25 batch starting soon. Youth Theatre College coming in 2025.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Courses */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Upcoming Courses</h2>
            <p className="text-xl text-gray-600">Government-certified programs starting soon</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingCourses.map((course) => (
              <div key={course.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-semibold rounded-full mb-3">
                        COMING SOON
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{course.title}</h3>
                      <p className="text-gray-600">{course.description}</p>
                    </div>
                    <div className="w-16 h-16 bg-gov-light-blue/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-8 h-8 text-gov-blue" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 text-gray-400 mr-2" />
                      <span className="text-gray-600">{course.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <Award className="w-5 h-5 text-gray-400 mr-2" />
                      <span className="text-gray-600">{course.certification}</span>
                    </div>
                    <div className="flex items-center">
                      <BookOpen className="w-5 h-5 text-gray-400 mr-2" />
                      <span className="text-gray-600">{course.level}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-5 h-5 text-gray-400 mr-2" />
                      <span className="text-gray-600">Limited Seats</span>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h4 className="font-semibold text-gray-900 mb-3">What You'll Learn:</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Comprehensive theatre arts education</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Practical training and performance opportunities</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Industry exposure and networking</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Government-recognized certification</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 p-4 bg-gov-blue rounded-lg text-white">
                    <p className="font-semibold mb-2">Registration Opens: June 2024</p>
                    <p className="text-sm text-gray-100">Join our waiting list to get notified first</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Youth Theatre College */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Youth Theatre College - 2025</h2>
            <p className="text-xl text-gray-600">India's premier institution for theatre education and performing arts</p>
          </div>

          <div className="bg-gov-blue rounded-lg p-8 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-6">Coming in 2025</h3>
                <p className="text-lg mb-6 text-gray-100">
                  We are establishing India's first dedicated youth theatre college, offering comprehensive 
                  degree programs in performing arts, theatre management, and cultural studies.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Bachelor & Master Programs</h4>
                      <p className="text-gray-100 text-sm">Full-time degree programs in theatre arts</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Expert Faculty</h4>
                      <p className="text-gray-100 text-sm">Industry professionals and theatre veterans</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold">State-of-the-Art Facilities</h4>
                      <p className="text-gray-100 text-sm">Modern theatres, studios, and production facilities</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white/20 rounded-lg p-6">
                  <h4 className="font-semibold mb-3">Proposed Programs:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      B.A. Theatre Arts
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      M.A. Theatre Studies
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      B.A. Stage Management
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      M.F.A. Directing
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <GraduationCap className="w-16 h-16" />
                </div>
                <h4 className="text-xl font-semibold mb-4">Be the First to Know</h4>
                <p className="text-gray-100 mb-6">
                  Join our priority list for early admission information and special benefits for founding students.
                </p>
                <button className="px-8 py-3 bg-white text-gov-blue font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                  Join Priority List
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certification Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Government Certification Benefits</h2>
            <p className="text-xl text-gray-600">Advantages of our government-recognized programs</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="w-16 h-16 bg-gov-light-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-gov-blue" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">National Recognition</h3>
              <p className="text-gray-600 text-center">
                Certificates recognized across India and valid for government job applications and higher education.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="w-16 h-16 bg-gov-light-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-gov-blue" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Industry Acceptance</h3>
              <p className="text-gray-600 text-center">
                Widely accepted by theatre companies, film industry, and educational institutions across India.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="w-16 h-16 bg-gov-light-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8 text-gov-blue" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Higher Education</h3>
              <p className="text-gray-600 text-center">
                Eligible for admission to advanced programs in universities and international institutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Admission Process</h2>
            <p className="text-xl text-gray-600">Simple and transparent admission procedure</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gov-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Application</h3>
              <p className="text-gray-600">Submit online application with required documents</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gov-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Audition</h3>
              <p className="text-gray-600">Attend audition and interview session</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gov-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Selection</h3>
              <p className="text-gray-600">Merit-based selection and offer letter</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gov-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Enrollment</h3>
              <p className="text-gray-600">Complete enrollment and begin your journey</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gov-blue rounded-lg p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Need More Information?</h2>
            <p className="text-lg mb-6 text-gray-100">
              Our academic counselors are here to help you choose the right program
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <h3 className="font-semibold mb-2">Call Us</h3>
                <p className="text-gray-100">+91 98765 43210</p>
                <p className="text-sm text-gray-200">Mon-Fri, 9 AM - 6 PM</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Email Us</h3>
                <p className="text-gray-100">courses@youththeatre.org</p>
                <p className="text-sm text-gray-200">Response within 24 hours</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Visit Us</h3>
                <p className="text-gray-100">NCPA, Mumbai</p>
                <p className="text-sm text-gray-200">By appointment only</p>
              </div>
            </div>
            <button className="px-8 py-3 bg-white text-gov-blue font-semibold rounded-lg hover:bg-gray-100 transition-colors">
              Schedule a Counseling Session
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
