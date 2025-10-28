# Setup Guide - Dr Bhale Gynaecology Clinic

Complete step-by-step guide to set up and run the project locally.

## 🎯 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git installed
- Code editor (VS Code recommended)

## 📥 Installation Steps

### 1. Extract the Project

Extract the project files to your desired directory.

### 2. Install Dependencies

Open terminal in the project directory and run:

```bash
npm install
```

This will install all required dependencies including:
- React and React DOM
- Vite (build tool)
- Tailwind CSS
- React Router
- Supabase client
- And more...

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
# Supabase Configuration (Required)
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here

# EmailJS Configuration (Optional - for email notifications)
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### 4. Set Up Supabase

#### Create Supabase Account

1. Go to [supabase.com](https://supabase.com)
2. Sign up for free account
3. Create a new project
4. Copy your project URL and anon key

#### Create Database Tables

In Supabase Dashboard → SQL Editor, run:

```sql
-- Specialities Table
create table specialities (
  id bigserial primary key,
  title text not null,
  slug text unique,
  description text,
  image_url text,
  created_at timestamptz default now()
);

-- Doctors Table
create table doctors (
  id bigserial primary key,
  name text not null,
  qualification text,
  specialization text,
  experience text,
  education text,
  consultation_hours text,
  image text,
  bio text,
  created_at timestamptz default now()
);

-- Blog Posts Table
create table blog_posts (
  id bigserial primary key,
  title text not null,
  slug text unique not null,
  content text,
  excerpt text,
  featured_image text,
  created_at timestamptz default now()
);

-- Appointments Table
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

-- Contacts Table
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

#### Add Sample Data

```sql
-- Sample Specialities
insert into specialities (title, slug, description) values
('General Gynecology', 'general-gynecology', 'Comprehensive gynecological care including routine check-ups and preventive care.'),
('Pregnancy Care', 'pregnancy-care', 'Complete prenatal and postnatal care with regular monitoring.'),
('Menopause Management', 'menopause-management', 'Expert treatment for managing menopause symptoms and health concerns.'),
('Family Planning', 'family-planning', 'Counseling and services for birth control and reproductive health.');

-- Sample Doctor
insert into doctors (name, qualification, specialization, experience, education, consultation_hours) values
('Dr. Bhale', 'MBBS, MD - Obstetrics & Gynecology', 'Gynecologist', '15+ Years', 'MD from Top Medical University', 'Monday - Saturday: 9:00 AM - 6:00 PM');

-- Sample Blog Post
insert into blog_posts (title, slug, excerpt, content) values
('Understanding Regular Check-ups', 'understanding-regular-checkups', 
'Regular gynecological check-ups are essential for maintaining women''s health and preventing potential issues.',
'<p>Regular check-ups are crucial for women''s health...</p><p>They help detect issues early...</p>');
```

### 5. Update Clinic Information

Edit `src/utils/constants.js`:

```javascript
export const CLINIC_INFO = {
  name: 'Dr Bhale Gynaecology Clinic',
  doctorName: 'Dr. Bhale',
  phone: '+91 12345 67890', // Your phone
  email: 'info@drbhaleclinic.com', // Your email
  address: '123 Main Street, Your City', // Your address
  whatsapp: '+91 12345 67890',
};
```

### 6. Start Development Server

```bash
npm run dev
```

The app will be running at `http://localhost:3000`

## 🎨 Customization

### Update Logo

Replace `public/favicon.svg` with your clinic logo.

### Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Your brand colors
    600: '#your-color',
  },
}
```

### Add Custom Content

1. **Services**: Add to Supabase `specialities` table
2. **Doctors**: Add to Supabase `doctors` table
3. **Blog Posts**: Add to Supabase `blog_posts` table

## 🧪 Testing

### Test Forms

1. Navigate to `/appointment`
2. Fill and submit the form
3. Check Supabase `appointments` table

### Test Navigation

1. Click through all navigation links
2. Verify all pages load correctly
3. Check mobile responsiveness (resize browser)

### Test Blog

1. Go to `/blog`
2. Click on a blog post
3. Verify content displays correctly

## 🐛 Troubleshooting

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Supabase Connection Issues

1. Verify `.env` variables are correct
2. Check Supabase project is active
3. Verify API keys in Supabase dashboard

### Port Already in Use

```bash
# Kill process on port 3000
# On Mac/Linux:
lsof -ti:3000 | xargs kill

# Or change port in vite.config.js
```

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `dist` folder.

## 🚀 Next Steps

- See `DEPLOYMENT.md` for deployment instructions
- See `README.md` for project overview
- Start adding your content to Supabase
- Customize colors and branding
- Set up custom domain

## 💡 Tips

- Use Supabase's Row Level Security (RLS) for data protection
- Regularly backup your Supabase database
- Test on multiple devices before deploying
- Keep dependencies updated
- Monitor Vercel/Netlify analytics

## 📞 Need Help?

- Check build logs for errors
- Verify environment variables
- Review Supabase documentation
- Check browser console for errors

