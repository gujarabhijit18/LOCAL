import { Link } from 'react-router-dom';
import { workshops } from '../data/workshops';
import { projects } from '../data/projects';
import { testimonials } from '../data/testimonials';
import Hero from '../components/Hero';
import GovernmentNotice from '../components/GovernmentNotice';
import WorkshopCard from '../components/WorkshopCard';
import ProjectCard from '../components/ProjectCard';
import TestimonialCard from '../components/TestimonialCard';
import VideoEmbed from '../components/VideoEmbed';

const Home = () => {
  const upcomingWorkshops = workshops.slice(0, 3);
  const featuredProjects = projects.slice(0, 3);
  const featuredTestimonials = testimonials.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Government Notice */}
      <GovernmentNotice />

      {/* About Section */}
      <section className="gov-section bg-gov-light-gray">
        <div className="gov-container">
          <div className="text-center mb-12">
            <h2 className="gov-4xl md:gov-5xl gov-heading mb-4">
              About Youth Theatre Development Program
            </h2>
            <div className="w-24 h-1 bg-gov-blue mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="gov-lg gov-text mb-6">
                The Youth Theatre Development Program is a government-recognized initiative dedicated to 
                nurturing young talent across India through comprehensive theatre education and performance opportunities.
              </p>
              <p className="gov-lg gov-text mb-6">
                Since our inception, we have trained over 10,000 young artists, conducted 500+ workshops, 
                and produced 100+ theatrical performances that address social issues and celebrate cultural diversity.
              </p>
              <Link
                to="/about"
                className="gov-button-primary"
              >
                Learn More About Us
              </Link>
            </div>
            <div className="bg-gray-200 rounded-lg h-96">
              <img
                src="/api/placeholder/600/400"
                alt="Youth Theatre Performance"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Past Work Section */}
      <section className="gov-section bg-white">
        <div className="gov-container">
          <div className="text-center mb-12">
            <h2 className="gov-4xl md:gov-5xl gov-heading mb-4">
              Our Past Work
            </h2>
            <p className="gov-xl gov-gray max-w-3xl mx-auto">
              Explore our portfolio of theatrical productions, workshops, and community engagement projects
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/projects"
              className="gov-button-secondary"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Workshops */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Upcoming Workshops
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our intensive workshops conducted by industry experts across major cities
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingWorkshops.map((workshop) => (
              <WorkshopCard key={workshop.id} workshop={workshop} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/workshops"
              className="inline-flex items-center px-6 py-3 bg-gov-blue text-white font-medium rounded-lg hover:bg-gov-light-blue transition-colors"
            >
              View All Workshops
            </Link>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Watch Our Performances
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the magic of youth theatre through our curated video collection
            </p>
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
          
          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-flex items-center px-6 py-3 border-2 border-gov-blue text-gov-blue font-medium rounded-lg hover:bg-gov-blue hover:text-white transition-colors"
            >
              Explore Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Participants Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from young artists whose lives have been transformed through our programs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
