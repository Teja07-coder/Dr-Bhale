import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const HeroBanner = ({ title, subtitle, buttonText, buttonLink, backgroundImage }) => {
  return (
    <section
      className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white"
      style={{
        backgroundImage: backgroundImage
          ? `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${backgroundImage})`
          : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-primary-600 opacity-90"></div>
      <div className="container-custom section-padding relative z-10">
        <div className="max-w-3xl pt-32">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            {title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            {subtitle}
          </p>
          {buttonText && buttonLink && (
            <Link to={buttonLink} className="btn-primary text-white border-white inline-flex items-center">
              {buttonText}
              <FiArrowRight className="ml-2" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;

