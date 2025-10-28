import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { FiCalendar, FiClock, FiCheckCircle } from 'react-icons/fi';
import HeroBanner from '../components/HeroBanner';
import FormInput from '../components/FormInput';
import { createAppointment, getSpecialities } from '../services/api';
import { CLINIC_INFO } from '../utils/constants';

const BookAppointment = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const [specialities, setSpecialities] = useState([]);

  useEffect(() => {
    const fetchSpecialities = async () => {
      const data = await getSpecialities();
      setSpecialities(data);
    };
    fetchSpecialities();
  }, []);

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
      const result = await createAppointment({
        ...data,
        created_at: new Date().toISOString(),
        status: 'pending',
      });

      if (result.success) {
        setSubmitStatus({
          type: 'success',
          message:
            'Appointment requested successfully! We will contact you shortly to confirm your appointment.',
        });
        reset();
      } else {
        setSubmitStatus({
          type: 'error',
          message:
            'Failed to submit appointment. Please try again or call us directly at ' +
            CLINIC_INFO.phone,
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
        <title>Book Appointment - {CLINIC_INFO.name}</title>
        <meta
          name="description"
          content="Book an appointment with Dr Bhale Gynaecology Clinic. Fast, easy, and secure."
        />
      </Helmet>

      <HeroBanner
        title="Book an Appointment"
        subtitle="Schedule your visit with our expert team"
      />

      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {submitStatus.type === 'success' ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                <FiCheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-green-900 mb-2">
                  Appointment Request Submitted!
                </h2>
                <p className="text-green-800 mb-6">{submitStatus.message}</p>
                <p className="text-sm text-green-700">
                  You will receive a confirmation call within 24 hours.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Appointment Form */}
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-lg shadow-md p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      Appointment Details
                    </h2>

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
                          label="Full Name"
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
                          label="Preferred Date"
                          name="preferred_date"
                          type="date"
                          register={register}
                          error={errors.preferred_date}
                          required
                        />
                        <FormInput
                          label="Preferred Time"
                          name="preferred_time"
                          type="time"
                          register={register}
                          error={errors.preferred_time}
                          required
                        />
                        <div className="mb-4">
                          <label
                            htmlFor="consultation_type"
                            className="block text-sm font-medium text-gray-700 mb-2"
                          >
                            Type of Consultation
                            <span className="text-red-500">*</span>
                          </label>
                          <select
                            id="consultation_type"
                            name="consultation_type"
                            {...register('consultation_type', {
                              required: 'This field is required',
                            })}
                            className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                              errors.consultation_type
                                ? 'border-red-500'
                                : 'border-gray-300'
                            }`}
                          >
                            <option value="">Select consultation type</option>
                            {specialities.length > 0 ? (
                              specialities.map((spec) => (
                                <option key={spec.id} value={spec.title}>
                                  {spec.title}
                                </option>
                              ))
                            ) : (
                              <>
                                <option value="General Check-up">
                                  General Check-up
                                </option>
                                <option value="Pregnancy Care">
                                  Pregnancy Care
                                </option>
                                <option value="Menopause Consultation">
                                  Menopause Consultation
                                </option>
                                <option value="Family Planning">
                                  Family Planning
                                </option>
                                <option value="Other">Other</option>
                              </>
                            )}
                          </select>
                          {errors.consultation_type && (
                            <p className="mt-1 text-sm text-red-500">
                              {errors.consultation_type.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <FormInput
                        label="Message or Symptoms (Optional)"
                        name="message"
                        type="textarea"
                        placeholder="Any additional information..."
                        register={register}
                        error={errors.message}
                        required={false}
                      />

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary w-full md:w-auto inline-flex items-center"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                            Submitting...
                          </>
                        ) : (
                          <>
                            <FiCalendar className="mr-2" />
                            Book Appointment
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                </div>

                {/* Information Sidebar */}
                <div className="space-y-6">
                  <div className="bg-primary-600 text-white rounded-lg shadow-md p-6">
                    <div className="flex items-center mb-4">
                      <FiClock className="w-6 h-6 mr-2" />
                      <h3 className="text-xl font-bold">Consultation Hours</h3>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div>
                        <strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM
                      </div>
                      <div>
                        <strong>Saturday:</strong> 9:00 AM - 2:00 PM
                      </div>
                      <div>
                        <strong>Sunday:</strong> Closed
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-3">
                      Need Immediate Assistance?
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Call us directly for urgent appointments.
                    </p>
                    <a
                      href={`tel:${CLINIC_INFO.phone}`}
                      className="btn-primary text-sm inline-block w-full text-center"
                    >
                      Call Now: {CLINIC_INFO.phone}
                    </a>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="font-semibold text-gray-900 mb-3">
                      What to Bring
                    </h3>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Valid ID proof</li>
                      <li>• Previous medical records (if any)</li>
                      <li>• Insurance card (if applicable)</li>
                      <li>• List of current medications</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default BookAppointment;

