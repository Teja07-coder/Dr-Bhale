import { getBlogPosts, getBlogPostBySlug } from './api';

// Blog Service Layer
export const blogService = {
  // Get all blog posts with optional limit
  getAllPosts: async (limit = null) => {
    return await getBlogPosts(limit);
  },

  // Get single post by slug
  getPost: async (slug) => {
    return await getBlogPostBySlug(slug);
  },

  // Format blog post date
  formatDate: (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  },

  // Generate excerpt from content (for cards)
  generateExcerpt: (content, maxLength = 150) => {
    if (!content) return '';
    const text = content.replace(/<[^>]*>/g, ''); // Remove HTML tags
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  },
};

