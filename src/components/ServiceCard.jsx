import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const ServiceCard = ({ service }) => {
  const {
    title = 'Service Title',
    description = 'Service description',
    icon = null,
    slug = '#',
  } = service || {};

  return (
    <div className="card p-6 hover:scale-105 transition-transform duration-200">
      {icon && (
        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>
      <Link
        to={`/specialities#${slug}`}
        className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
      >
        Learn More <FiArrowRight className="ml-2" />
      </Link>
    </div>
  );
};

export default ServiceCard;

