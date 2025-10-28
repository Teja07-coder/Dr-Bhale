import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import HeroBanner from '../components/HeroBanner';
import ServiceCard from '../components/ServiceCard';
import { getSpecialities } from '../services/api';
import { CLINIC_INFO } from '../utils/constants';

const OurSpecialities = () => {
  const [specialities, setSpecialities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await getSpecialities();
      setSpecialities(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  // Default services if API is not configured
  const defaultServices = [
    {
      id: 1,
      title: 'General Gynecology',
      description: 'Comprehensive gynecological care including routine check-ups, screening, and preventive care.',
      slug: 'general-gynecology',
    },
    {
      id: 2,
      title: 'Pregnancy Care',
      description: 'Prenatal and postnatal care with monitoring and support throughout your pregnancy journey.',
      slug: 'pregnancy-care',
    },
    {
      id: 3,
      title: 'Menopause Management',
      description: 'Expert care and treatment for managing menopause symptoms and health concerns.',
      slug: 'menopause-management',
    },
    {
      id: 4,
      title: 'Family Planning',
      description: 'Counseling and services for birth control, fertility planning, and reproductive health.',
      slug: 'family-planning',
    },
    {
      id: 5,
      title: 'Infertility Treatment',
      description: 'Advanced diagnostic and treatment options for couples facing fertility challenges.',
      slug: 'infertility-treatment',
    },
    {
      id: 6,
      title: 'Gynecological Surgery',
      description: 'Minimally invasive and advanced surgical procedures for various gynecological conditions.',
      slug: 'gynecological-surgery',
    },
  ];

  const services = specialities.length > 0 ? specialities : defaultServices;

  return (
    <>
      <Helmet>
        <title>Our Specialities - {CLINIC_INFO.name}</title>
        <meta
          name="description"
          content="Comprehensive gynecological services offered at Dr Bhale Gynaecology Clinic."
        />
      </Helmet>

      <HeroBanner
        title="Our Specialities"
        subtitle="Comprehensive gynecological care tailored to your needs"
      />

      <section className="section-padding">
        <div className="container-custom">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="mt-4 text-gray-600">Loading services...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <ServiceCard key={service.id || service.slug} service={service} />
              ))}
            </div>
          )}

          <div className="mt-12 bg-primary-50 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Have Questions About Our Services?
            </h3>
            <p className="text-gray-600 mb-6">
              Contact us to learn more about how we can help you.
            </p>
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="btn-primary inline-block"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default OurSpecialities;

