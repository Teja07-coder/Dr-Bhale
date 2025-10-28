import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowRight } from 'react-icons/fi';
import HeroBanner from '../components/HeroBanner';
import ServiceCard from '../components/ServiceCard';
import DoctorCard from '../components/DoctorCard';
import BlogCard from '../components/BlogCard';
import { getSpecialities, getDoctors, getBlogPosts } from '../services/api';
import { CLINIC_INFO } from '../utils/constants';

const Home = () => {
  const [specialities, setSpecialities] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const [specs, docs, posts] = await Promise.all([
        getSpecialities(),
        getDoctors(),
        getBlogPosts(3),
      ]);
      setSpecialities(specs.slice(0, 4));
      setDoctors(docs.slice(0, 2));
      setBlogPosts(posts);
    };

    fetchData();
  }, []);

  return (
    <>
      <Helmet>
        <title>Home - {CLINIC_INFO.name}</title>
        <meta
          name="description"
          content="Expert gynecological care and women's health services at Dr Bhale Gynaecology Clinic."
        />
      </Helmet>

      {/* Hero Section */}
      <HeroBanner
        title="Expert Women's Healthcare"
        subtitle="Your trusted partner in gynecological care and women's health"
        buttonText="Book Appointment"
        buttonLink="/appointment"
      />

      {/* Specialities Section */}
      {specialities.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Specialities
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Comprehensive gynecological care tailored to your needs
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {specialities.map((service) => (
                <ServiceCard key={service.id || service.slug} service={service} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/specialities" className="btn-secondary inline-flex items-center">
                View All Specialities <FiArrowRight className="ml-2" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Welcome to {CLINIC_INFO.name}
              </h2>
              <p className="text-gray-600 mb-4">
                We are dedicated to providing exceptional gynecological care with
                a focus on women's health and well-being.
              </p>
              <p className="text-gray-600 mb-6">
                Our team of experienced professionals offers comprehensive services
                tailored to meet your individual needs.
              </p>
              <Link to="/about" className="btn-primary inline-flex items-center">
                Learn More <FiArrowRight className="ml-2" />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://via.placeholder.com/600x400?text=Clinic+Interior"
                alt="Clinic Interior"
                className="rounded-lg shadow-lg"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/600x400?text=Clinic';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      {doctors.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Expert Doctors
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Meet our experienced team of healthcare professionals
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {doctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/doctors" className="btn-secondary inline-flex items-center">
                View All Doctors <FiArrowRight className="ml-2" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Blog Section */}
      {blogPosts.length > 0 && (
        <section className="section-padding">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Latest from Our Blog
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Stay informed with our health tips and updates
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <BlogCard key={post.id || post.slug} post={post} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/blog" className="btn-secondary inline-flex items-center">
                Read All Posts <FiArrowRight className="ml-2" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default Home;

