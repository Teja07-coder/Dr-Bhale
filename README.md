# Dr Bhale Gynaecology Clinic Website

A modern, responsive, SEO-friendly website for Dr Bhale Gynaecology Clinic built with React, Vite, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, professional, and mobile-responsive
- **SEO Optimized**: Dynamic meta tags and semantic HTML
- **Fast Performance**: Optimized build with Vite
- **Contact Forms**: Integrated form handling with validation
- **Blog System**: Dynamic blog with details pages
- **Appointment Booking**: Easy appointment scheduling
- **Integration Ready**: Supabase backend integration

## 🛠️ Tech Stack

- **React 18** - Frontend framework
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS
- **React Hook Form** - Form handling
- **Supabase** - Backend as a service
- **EmailJS** - Email notifications
- **React Helmet Async** - SEO management

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd drbhale-clinic
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your:
- Supabase URL and API key
- EmailJS credentials (optional)

## 🔧 Configuration

### Supabase Setup

1. Create a free Supabase account at [supabase.com](https://supabase.com)
2. Create a new project
3. Create the following tables:

#### Specialities Table
```sql
create table specialities (
  id bigserial primary key,
  title text,
  slug text,
  description text,
  image_url text,
  created_at timestamptz default now()
);
```

#### Doctors Table
```sql
create table doctors (
  id bigserial primary key,
  name text,
  qualification text,
  specialization text,
  experience text,
  education text,
  consultation_hours text,
  image text,
  created_at timestamptz default now()
);
```

#### Blog Posts Table
```sql
create table blog_posts (
  id bigserial primary key,
  title text,
  slug text unique,
  content text,
  excerpt text,
  featured_image text,
  created_at timestamptz default now()
);
```

#### Appointments Table
```sql
create table appointments (
  id bigserial primary key,
  name text,
  email text,
  phone text,
  preferred_date date,
  preferred_time time,
  consultation_type text,
  message text,
  status text default 'pending',
  created_at timestamptz default now()
);
```

#### Contacts Table
```sql
create table contacts (
  id bigserial primary key,
  name text,
  email text,
  phone text,
  subject text,
  message text,
  created_at timestamptz default now()
);
```

4. Add your Supabase credentials to `.env`

## 🚀 Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## 📦 Build for Production

Build the project:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 🌐 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository on [Netlify](https://netlify.com)
3. Add environment variables in Netlify dashboard
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy!

## 📱 Pages

- **Home** - Landing page with hero, services, doctors, and blog preview
- **About Us** - Clinic story, mission, vision, and doctor credentials
- **Our Specialities** - Detailed list of services offered
- **Our Doctors** - Doctor profiles and credentials
- **Blog** - Blog listing with pagination
- **Blog Details** - Individual blog post pages
- **Contact Us** - Contact form and location
- **Book Appointment** - Appointment booking form

## 🎨 Customization

### Update Clinic Information

Edit `src/utils/constants.js`:
- Clinic name, address, phone, email
- Working hours
- Navigation links
- Social media links

### Change Colors

Edit `tailwind.config.js` to customize the color scheme.

### Add Content

- **Services**: Add to Supabase `specialities` table
- **Doctors**: Add to Supabase `doctors` table
- **Blog Posts**: Add to Supabase `blog_posts` table

## 📝 License

This project is proprietary and confidential.

## 👥 Support

For questions or support, contact: info@drbhaleclinic.com

