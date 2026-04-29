import { Award, Users, Calendar, Target, BookOpen, Heart } from 'lucide-react';

const About = () => {
  const achievements = [
    { icon: Users, label: 'Young Artists Trained', value: '10,000+' },
    { icon: Calendar, label: 'Workshops Conducted', value: '500+' },
    { icon: Target, label: 'Productions Staged', value: '100+' },
    { icon: Award, label: 'Awards Won', value: '25+' }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Passion for Arts',
      description: 'We believe in the transformative power of theatre to inspire, educate, and empower young minds.'
    },
    {
      icon: Users,
      title: 'Inclusivity',
      description: 'We welcome participants from all backgrounds, creating a diverse and vibrant artistic community.'
    },
    {
      icon: BookOpen,
      title: 'Excellence',
      description: 'We maintain the highest standards in theatre education and performance training.'
    },
    {
      icon: Target,
      title: 'Social Impact',
      description: 'We use theatre as a medium for social change and community development.'
    }
  ];

  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & Director',
      experience: '25+ years in theatre and education',
      image: '/api/placeholder/200/200'
    },
    {
      name: 'Priya Sharma',
      role: 'Artistic Director',
      experience: '20+ years in contemporary theatre',
      image: '/api/placeholder/200/200'
    },
    {
      name: 'Anand Patel',
      role: 'Program Coordinator',
      experience: '15+ years in arts administration',
      image: '/api/placeholder/200/200'
    },
    {
      name: 'Meera Krishnan',
      role: 'Senior Trainer',
      experience: '18+ years in performing arts',
      image: '/api/placeholder/200/200'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gov-blue to-gov-light-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
          <p className="text-xl max-w-3xl">
            Empowering young talent through theatre education and performance opportunities across India since 2010
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-700 mb-4">
                To provide comprehensive theatre education and performance opportunities to young people across India, 
                fostering creativity, confidence, and social awareness through the transformative power of the performing arts.
              </p>
              <p className="text-lg text-gray-700">
                We strive to make theatre accessible to all, regardless of background or economic status, and to 
                create a nurturing environment where young artists can discover and develop their unique voices.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-lg text-gray-700 mb-4">
                To establish India's leading youth theatre institution that serves as a catalyst for cultural 
                development, social change, and artistic excellence.
              </p>
              <p className="text-lg text-gray-700">
                We envision a future where every young person has the opportunity to experience the transformative 
                power of theatre and where youth voices are heard and valued in shaping our society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-xl text-gray-600">Making a difference in young lives across India</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-gov-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-3xl font-bold text-gov-blue mb-2">{achievement.value}</div>
                <div className="text-gray-600">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide our work</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gov-light-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-gov-blue" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Leadership Team</h2>
            <p className="text-xl text-gray-600">Experienced professionals dedicated to youth development</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-gov-blue font-medium mb-2">{member.role}</p>
                <p className="text-sm text-gray-600">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Government Recognition */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gov-blue rounded-lg p-8 text-white">
            <h2 className="text-3xl font-bold mb-6">Government Recognition</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Official Recognition</h3>
                <ul className="space-y-2 text-gray-100">
                  <li>• Registered under Ministry of Culture, Government of India</li>
                  <li>• Recognized by National School of Drama</li>
                  <li>• Accredited by Sangeet Natak Akademi</li>
                  <li>• Member of UNESCO International Theatre Institute</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Certifications</h3>
                <ul className="space-y-2 text-gray-100">
                  <li>• ISO 9001:2015 Certified Organization</li>
                  <li>• Government-Approved Training Institution</li>
                  <li>• National Cultural Heritage Organization</li>
                  <li>• Youth Development Program Certification</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
