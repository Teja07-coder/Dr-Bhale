import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend } from 'react-icons/fi';
import HeroBanner from '../components/HeroBanner';
import FormInput from '../components/FormInput';
import { submitContactForm } from '../services/api';
import { CLINIC_INFO, WORKING_HOURS } from '../utils/constants';

const ContactUs = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    try {
      const result = await submitContactForm({
        ...data,
        created_at: new Date().toISOString(),
      });

      if (result.success) {
        setSubmitStatus({
          type: 'success',
          message: 'Thank you for contacting us! We will get back to you soon.',
        });
        reset();
      } else {
        setSubmitStatus({
          type: 'error',
          message: 'Failed to send message. Please try again or call us directly.',
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'An error occurred. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - {CLINIC_INFO.name}</title>
        <meta
          name="description"
          content="Get in touch with Dr Bhale Gynaecology Clinic. We're here to help with all your healthcare needs."
        />
      </Helmet>

      <HeroBanner
        title="Contact Us"
        subtitle="We're here to help with all your healthcare needs"
      />

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <FiPhone className="text-primary-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-900">Phone</h3>
                  </div>
                </div>
                <p className="text-gray-600">
                  <a href={`tel:${CLINIC_INFO.phone}`} className="hover:text-primary-600">
                    {CLINIC_INFO.phone}
                  </a>
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <FiMail className="text-primary-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-900">Email</h3>
                  </div>
                </div>
                <p className="text-gray-600">
                  <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-primary-600">
                    {CLINIC_INFO.email}
                  </a>
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <FiMapPin className="text-primary-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Address</h3>
                    <p className="text-gray-600">{CLINIC_INFO.address}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <FiClock className="text-primary-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Working Hours</h3>
                    <div className="space-y-1 text-gray-600">
                      {WORKING_HOURS.map((schedule, index) => (
                        <div key={index} className="text-sm">
                          <span className="font-medium">{schedule.day}: </span>
                          {schedule.time}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                
                {submitStatus.message && (
                  <div
                    className={`p-4 rounded-md mb-6 ${
                      submitStatus.type === 'success'
                        ? 'bg-green-50 text-green-800'
                        : 'bg-red-50 text-red-800'
                    }`}
                  >
                    {submitStatus.message}
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormInput
                      label="Name"
                      name="name"
                      placeholder="Your full name"
                      register={register}
                      error={errors.name}
                      required
                    />
                    <FormInput
                      label="Email"
                      name="email"
                      type="email"
                      placeholder="your.email@example.com"
                      register={register}
                      error={errors.email}
                      required
                    />
                    <FormInput
                      label="Phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      register={register}
                      error={errors.phone}
                      required
                    />
                    <FormInput
                      label="Subject"
                      name="subject"
                      placeholder="What's this about?"
                      register={register}
                      error={errors.subject}
                      required
                    />
                  </div>
                  
                  <FormInput
                    label="Message"
                    name="message"
                    type="textarea"
                    placeholder="Tell us how we can help..."
                    register={register}
                    error={errors.message}
                    required
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full md:w-auto inline-flex items-center"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message <FiSend className="ml-2" />
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Google Map Embed */}
              <div className="mt-8 bg-white rounded-lg shadow-md overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.265588128342!2d73.85661491489551!3d18.514751287385747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0xadca72abdf6d568f!2sPune%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sus!4v1623456789012!5m2!1sen!2sus"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Clinic Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUs;

