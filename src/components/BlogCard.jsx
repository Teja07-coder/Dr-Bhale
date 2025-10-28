import { Link } from 'react-router-dom';
import { FiCalendar, FiArrowRight } from 'react-icons/fi';
import { blogService } from '../services/blogService';

const BlogCard = ({ post }) => {
  const {
    title = 'Blog Title',
    excerpt = 'Blog excerpt',
    slug = '',
    featured_image = null,
    created_at = new Date().toISOString(),
  } = post || {};

  const formattedDate = blogService.formatDate(created_at);

  return (
    <div className="card overflow-hidden">
      <div className="relative h-48 overflow-hidden">
        <img
          src={featured_image || 'https://via.placeholder.com/600x400?text=Blog'}
          alt={title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/600x400?text=Blog';
          }}
        />
      </div>
      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <FiCalendar className="mr-2" />
          {formattedDate}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{excerpt}</p>
        <Link
          to={`/blog/${slug}`}
          className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
        >
          Read More <FiArrowRight className="ml-2" />
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;

