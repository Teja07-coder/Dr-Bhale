import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiCalendar, FiArrowLeft } from 'react-icons/fi';
import { getBlogPostBySlug } from '../services/api';
import { blogService } from '../services/blogService';
import { CLINIC_INFO } from '../utils/constants';

const BlogDetails = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await getBlogPostBySlug(slug);
      setPost(data);
      setLoading(false);
    };

    fetchData();
  }, [slug]);

  // Default post if API is not configured
  const defaultPost = {
    title: 'Understanding Regular Gynecological Check-ups',
    content: `
      <p>Regular gynecological check-ups are a cornerstone of women's health. These appointments provide an opportunity for early detection of potential health issues and allow for timely intervention.</p>
      
      <h2>Why Regular Check-ups Matter</h2>
      <p>Even when you feel perfectly healthy, routine gynecological examinations are essential. They help detect conditions that may not show symptoms yet, such as cervical cancer or ovarian issues.</p>
      
      <h2>What to Expect During a Check-up</h2>
      <p>A typical gynecological check-up includes:</p>
      <ul>
        <li>General physical examination</li>
        <li>Breast examination</li>
        <li>Pelvic examination</li>
        <li>Pap smear (as recommended)</li>
        <li>Discussion about reproductive health</li>
      </ul>
      
      <h2>How Often Should You Visit?</h2>
      <p>For most women, an annual visit is recommended. However, your doctor may suggest more frequent visits based on your age, health history, and specific concerns.</p>
    `,
    created_at: '2024-01-15',
  };

  const blogPost = post || defaultPost;
  const formattedDate = blogService.formatDate(blogPost.created_at);

  return (
    <>
      <Helmet>
        <title>{blogPost.title} - Blog - {CLINIC_INFO.name}</title>
        <meta
          name="description"
          content={blogPost.excerpt || blogPost.title}
        />
      </Helmet>

      <section className="pt-32 pb-12 bg-gray-50">
        <div className="container-custom">
          <Link
            to="/blog"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
          >
            <FiArrowLeft className="mr-2" />
            Back to Blog
          </Link>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="mt-4 text-gray-600">Loading post...</p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              <article className="bg-white rounded-lg shadow-md overflow-hidden">
                {blogPost.featured_image && (
                  <img
                    src={blogPost.featured_image}
                    alt={blogPost.title}
                    className="w-full h-64 object-cover"
                  />
                )}
                
                <div className="p-8 md:p-12">
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <FiCalendar className="mr-2" />
                    {formattedDate}
                  </div>

                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                    {blogPost.title}
                  </h1>

                  <div
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: blogPost.content }}
                  />
                </div>
              </article>

              <div className="mt-12 text-center">
                <Link to="/appointment" className="btn-primary">
                  Schedule an Appointment
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default BlogDetails;

