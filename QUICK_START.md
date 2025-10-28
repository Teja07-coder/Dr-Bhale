# Quick Start Guide - Dr Bhale Gynaecology Clinic

Get your website up and running in 5 minutes!

## ⚡ Installation

```bash
# 1. Install dependencies
npm install

# 2. Create .env file
cp .env.example .env

# 3. Edit .env and add your Supabase credentials
VITE_SUPABASE_URL=your_url_here
VITE_SUPABASE_ANON_KEY=your_key_here

# 4. Start development server
npm run dev
```

Visit: http://localhost:3000

## 🗄️ Supabase Setup

### 1. Create Account
- Go to [supabase.com](https://supabase.com)
- Create free account
- Create new project
- Copy URL and anon key to `.env`

### 2. Create Tables

In Supabase SQL Editor, run:

```sql
-- Specialities
create table specialities (
  id bigserial primary key,
  title text not null,
  slug text unique,
  description text,
  image_url text,
  created_at timestamptz default now()
);

-- Doctors
create table doctors (
  id bigserial primary key,
  name text not null,
  qualification text,
  specialization text,
  experience text,
  image text,
  consultation_hours text,
  created_at timestamptz default now()
);

-- Blog Posts
create table blog_posts (
  id bigserial primary key,
  title text not null,
  slug text unique not null,
  content text,
  excerpt text,
  featured_image text,
  created_at timestamptz default now()
);

-- Appointments
create table appointments (
  id bigserial primary key,
  name text not null,
  email text not null,
  phone text not null,
  preferred_date date,
  preferred_time time,
  consultation_type text,
  message text,
  status text default 'pending',
  created_at timestamptz default now()
);

-- Contacts
create table contacts (
  id bigserial primary key,
  name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  created_at timestamptz default now()
);
```

### 3. Add Sample Data

```sql
-- Services
insert into specialities (title, slug, description) values
('General Gynecology', 'general-gynecology', 'Comprehensive care'),
('Pregnancy Care', 'pregnancy-care', 'Prenatal services'),
('Menopause Management', 'menopause-management', 'Expert treatment');

-- Doctor
insert into doctors (name, qualification, specialization, experience) values
('Dr. Bhale', 'MBBS, MD', 'Gynecologist', '15+ Years');

-- Blog
insert into blog_posts (title, slug, excerpt, content) values
('Health Tips', 'health-tips', 'Important tips', '<p>Content here</p>');
```

## 📝 Update Your Information

Edit `src/utils/constants.js`:

```javascript
export const CLINIC_INFO = {
  name: 'Your Clinic Name',
  phone: '+91 12345 67890',
  email: 'your@email.com',
  address: 'Your Address',
};
```

## 🚀 Deploy

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import GitHub repo
4. Add environment variables
5. Deploy!

### Deploy to Netlify

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import repo
4. Build command: `npm run build`
5. Publish: `dist`
6. Add environment variables
7. Deploy!

## 📱 Pages

- `/` - Home
- `/about` - About Us
- `/specialities` - Services
- `/doctors` - Doctors
- `/blog` - Blog
- `/contact` - Contact
- `/appointment` - Book Appointment

## ✨ Features

✅ Responsive design
✅ SEO optimized
✅ Fast loading
✅ Form validation
✅ Blog system
✅ Appointment booking
✅ Contact forms

## 📚 Need Help?

- **Setup**: See `SETUP_GUIDE.md`
- **Deployment**: See `DEPLOYMENT.md`
- **Structure**: See `PROJECT_STRUCTURE.md`

## 🎯 Next Steps

1. Add your clinic information
2. Add doctor profiles
3. Add services
4. Write blog posts
5. Test forms
6. Deploy!

Happy coding! 🎉

