import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import HeroBanner from '../components/HeroBanner';
import DoctorCard from '../components/DoctorCard';
import { getDoctors } from '../services/api';
import { CLINIC_INFO } from '../utils/constants';

const OurDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await getDoctors();
      setDoctors(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  // Default doctor data if API is not configured
  const defaultDoctor = {
    id: 1,
    name: 'Dr. Bhale',
    qualification: 'MBBS, MD - Obstetrics & Gynecology',
    specialization: 'Gynecologist',
    experience: '15+ Years',
    education: 'MD from Top Medical University, Fellowship in High-Risk Pregnancy',
    consultation_hours: 'Monday to Saturday: 9:00 AM - 6:00 PM',
    bio: 'With over 15 years of experience in gynecology, Dr. Bhale is dedicated to providing compassionate and expert care to women at every stage of life.',
  };

  const displayDoctors = doctors.length > 0 ? doctors : [defaultDoctor];

  return (
    <>
      <Helmet>
        <title>Our Doctors - {CLINIC_INFO.name}</title>
        <meta
          name="description"
          content="Meet our expert team of gynecologists at Dr Bhale Gynaecology Clinic."
        />
      </Helmet>

      <HeroBanner
        title="Our Expert Doctors"
        subtitle="Experienced professionals dedicated to your health"
      />

      <section className="section-padding">
        <div className="container-custom">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="mt-4 text-gray-600">Loading doctor information...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {displayDoctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          )}

          <div className="mt-12 bg-gray-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Consultation Hours
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Monday - Friday</h4>
                <p className="text-gray-600">9:00 AM - 6:00 PM</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Saturday</h4>
                <p className="text-gray-600">9:00 AM - 2:00 PM</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Sunday</h4>
                <p className="text-gray-600">Closed</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OurDoctors;

