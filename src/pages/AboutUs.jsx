import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import HeroBanner from '../components/HeroBanner';
import DoctorCard from '../components/DoctorCard';
import { getDoctors } from '../services/api';
import { CLINIC_INFO } from '../utils/constants';

const AboutUs = () => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const docs = await getDoctors();
      setDoctors(docs);
    };

    fetchData();
  }, []);

  return (
    <>
      <Helmet>
        <title>About Us - {CLINIC_INFO.name}</title>
        <meta
          name="description"
          content="Learn about Dr Bhale Gynaecology Clinic and our commitment to women's health."
        />
      </Helmet>

      <HeroBanner
        title="About Dr Bhale"
        subtitle="Dedicated to excellence in women's healthcare"
      />

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <div className="prose prose-lg text-gray-600 space-y-4">
              <p>
                Dr Bhale Gynaecology Clinic was established with a mission to provide
                compassionate, expert care for women at every stage of life. We believe
                in a holistic approach to women's health, combining medical expertise
                with personalized attention.
              </p>
              <p>
                Our clinic is equipped with modern facilities and advanced medical
                technology to ensure the best possible care for our patients. We are
                committed to maintaining the highest standards of medical practice
                while fostering a warm, welcoming environment.
              </p>
              <p>
                At our clinic, every patient is treated with dignity, respect, and
                understanding. We take the time to listen to your concerns and provide
                comprehensive care tailored to your individual needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h3>
              <p className="text-gray-600">
                To provide exceptional gynecological care with compassion,
                expertise, and respect for every patient.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">👁️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Our Vision</h3>
              <p className="text-gray-600">
                To be the leading women's health clinic, recognized for excellence
                in patient care and medical innovation.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">💎</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Our Values</h3>
              <p className="text-gray-600">
                Integrity, compassion, excellence, and patient-centered care guide
                everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            Education & Experience
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="border-l-4 border-primary-600 pl-6">
                <h3 className="text-xl font-bold text-gray-900">MBBS</h3>
                <p className="text-gray-600">Top Medical University</p>
                <p className="text-sm text-gray-500">1995 - 1999</p>
              </div>
              <div className="border-l-4 border-primary-600 pl-6">
                <h3 className="text-xl font-bold text-gray-900">MD - Obstetrics & Gynecology</h3>
                <p className="text-gray-600">Post Graduate Medical Institute</p>
                <p className="text-sm text-gray-500">2001 - 2004</p>
              </div>
              <div className="border-l-4 border-primary-600 pl-6">
                <h3 className="text-xl font-bold text-gray-900">Senior Consultant</h3>
                <p className="text-gray-600">Leading Hospital Network</p>
                <p className="text-sm text-gray-500">2004 - 2020</p>
              </div>
              <div className="border-l-4 border-primary-600 pl-6">
                <h3 className="text-xl font-bold text-gray-900">Private Practice</h3>
                <p className="text-gray-600">{CLINIC_INFO.name}</p>
                <p className="text-sm text-gray-500">2020 - Present</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {doctors.length > 0 && (
        <section className="section-padding bg-primary-600 text-white">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Schedule Your Visit?
            </h2>
            <p className="text-xl text-gray-100 mb-8">
              Book an appointment with our expert team today.
            </p>
            <Link to="/appointment" className="btn-secondary bg-white text-primary-600 border-white">
              Book Appointment
            </Link>
          </div>
        </section>
      )}
    </>
  );
};

export default AboutUs;

