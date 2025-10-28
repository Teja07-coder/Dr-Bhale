import { Link } from 'react-router-dom';
import { FiCalendar, FiClock } from 'react-icons/fi';

const DoctorCard = ({ doctor }) => {
  const {
    name = 'Dr. Bhale',
    qualification = 'MBBS, MD - Obstetrics & Gynecology',
    specialization = 'Gynecologist',
    experience = '15+ Years',
    education = 'MD from Top Medical University',
    image = null,
    consultation_hours = 'Mon-Sat: 9 AM - 6 PM',
  } = doctor || {};

  return (
    <div className="card">
      <div className="relative">
        <img
          src={image || 'https://via.placeholder.com/400x400?text=Doctor'}
          alt={name}
          className="w-full h-64 object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x400?text=Doctor';
          }}
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{name}</h3>
        <p className="text-primary-600 font-medium mb-2">{specialization}</p>
        <p className="text-gray-600 text-sm mb-3">{qualification}</p>
        
        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center space-x-2">
            <FiClock className="text-primary-600" />
            <span>Experience: {experience}</span>
          </div>
          <div className="flex items-center space-x-2">
            <FiCalendar className="text-primary-600" />
            <span>{consultation_hours}</span>
          </div>
        </div>

        <Link
          to="/appointment"
          className="btn-primary w-full text-center block"
        >
          Book Appointment
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;

