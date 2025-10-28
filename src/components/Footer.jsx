import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { CLINIC_INFO, FOOTER_LINKS } from '../utils/constants';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">DB</span>
              </div>
              <h3 className="text-xl font-bold text-white">{CLINIC_INFO.name}</h3>
            </div>
            <p className="text-sm mb-4">
              Expert gynecological care and women's health services.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <FiPhone className="text-primary-400" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="hover:text-primary-400">
                  {CLINIC_INFO.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <FiMail className="text-primary-400" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-primary-400">
                  {CLINIC_INFO.email}
                </a>
              </div>
              <div className="flex items-start space-x-2">
                <FiMapPin className="text-primary-400 mt-1" />
                <span>{CLINIC_INFO.address}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-sm hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Services</h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.services.map((service, index) => (
                <li key={index} className="text-sm">
                  {service.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Book Appointment</h4>
            <p className="text-sm mb-4">
              Schedule your visit with our expert team.
            </p>
            <Link
              to="/appointment"
              className="btn-primary text-sm inline-block"
            >
              Book Now
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>
            &copy; {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

