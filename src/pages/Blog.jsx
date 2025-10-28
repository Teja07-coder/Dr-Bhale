import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import HeroBanner from '../components/HeroBanner';
import BlogCard from '../components/BlogCard';
import { getBlogPosts } from '../services/api';
import { CLINIC_INFO } from '../utils/constants';

const Blog = () => {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await getBlogPosts();
      setBlogPosts(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  // Default blog posts if API is not configured
  const defaultPosts = [
    {
      id: 1,
      title: 'Understanding Regular Gynecological Check-ups',
      excerpt: 'Regular gynecological check-ups are essential for maintaining women\'s health and preventing potential issues. Learn why they matter.',
      slug: 'regular-gynecological-checkups',
      created_at: '2024-01-15',
    },
    {
      id: 2,
      title: 'Pregnancy Care Tips for Expecting Mothers',
      excerpt: 'Essential tips and guidelines for a healthy pregnancy journey. From nutrition to exercise, we cover it all.',
      slug: 'pregnancy-care-tips',
      created_at: '2024-01-10',
    },
    {
      id: 3,
      title: 'Menopause: Managing Symptoms and Staying Healthy',
      excerpt: 'Understanding menopause symptoms and effective ways to manage them for a better quality of life.',
      slug: 'menopause-management',
      created_at: '2024-01-05',
    },
  ];

  const posts = blogPosts.length > 0 ? blogPosts : defaultPosts;

  return (
    <>
      <Helmet>
        <title>Blog - {CLINIC_INFO.name}</title>
        <meta
          name="description"
          content="Health tips, articles, and updates from Dr Bhale Gynaecology Clinic."
        />
      </Helmet>

      <HeroBanner
        title="Health Blog"
        subtitle="Expert insights on women's health and wellness"
      />

      <section className="section-padding">
        <div className="container-custom">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="mt-4 text-gray-600">Loading blog posts...</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <BlogCard key={post.id || post.slug} post={post} />
                ))}
              </div>

              {posts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-600">No blog posts available yet.</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default Blog;

