import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import AboutUs from '../pages/AboutUs';
import OurSpecialities from '../pages/OurSpecialities';
import OurDoctors from '../pages/OurDoctors';
import Blog from '../pages/Blog';
import BlogDetails from '../pages/BlogDetails';
import ContactUs from '../pages/ContactUs';
import BookAppointment from '../pages/BookAppointment';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/specialities" element={<OurSpecialities />} />
      <Route path="/doctors" element={<OurDoctors />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogDetails />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/appointment" element={<BookAppointment />} />
    </Routes>
  );
};

export default AppRoutes;

