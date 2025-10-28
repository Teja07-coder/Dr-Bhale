# Deployment Guide - Dr Bhale Gynaecology Clinic

This guide walks you through deploying the website to production.

## 🚀 Pre-Deployment Checklist

- [ ] All environment variables are configured
- [ ] Supabase database tables are created
- [ ] Test data is added to Supabase
- [ ] All forms are tested
- [ ] Mobile responsiveness is verified
- [ ] SEO meta tags are updated
- [ ] Analytics ID is configured (if using Google Analytics)

## 📝 Supabase Database Setup

### 1. Create Tables

Run these SQL commands in your Supabase SQL Editor:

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
  education text,
  consultation_hours text,
  image text,
  bio text,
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

### 2. Insert Sample Data

```sql
-- Insert sample specialities
insert into specialities (title, slug, description) values
('General Gynecology', 'general-gynecology', 'Comprehensive gynecological care including routine check-ups'),
('Pregnancy Care', 'pregnancy-care', 'Prenatal and postnatal care'),
('Menopause Management', 'menopause-management', 'Expert care for managing menopause');

-- Insert sample doctor
insert into doctors (name, qualification, specialization, experience, consultation_hours) values
('Dr. Bhale', 'MBBS, MD - Obstetrics & Gynecology', 'Gynecologist', '15+ Years', 'Mon-Sat: 9 AM - 6 PM');

-- Insert sample blog post
insert into blog_posts (title, slug, excerpt, content) values
('Understanding Regular Check-ups', 'understanding-regular-checkups', 'Regular check-ups are essential for women''s health', '<p>Full blog content here...</p>');
```

## 🌐 Deploy to Vercel

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### Step 3: Add Environment Variables

In Vercel dashboard → Project Settings → Environment Variables:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_EMAILJS_SERVICE_ID=your_service_id (optional)
VITE_EMAILJS_TEMPLATE_ID=your_template_id (optional)
VITE_EMAILJS_PUBLIC_KEY=your_public_key (optional)
```

### Step 4: Deploy

Click "Deploy" and wait for the build to complete.

## 🌐 Deploy to Netlify

### Step 1: Build Settings

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

### Step 2: Environment Variables

Go to Site Settings → Environment Variables and add:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### Step 3: Deploy

Click "Deploy site" and monitor the deployment.

## 🔧 Custom Domain Setup

### Vercel

1. Go to Project Settings → Domains
2. Add your domain (e.g., drbhaleclinic.in)
3. Follow DNS configuration instructions
4. Wait for SSL certificate (automatic)

### Netlify

1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS as shown
4. SSL certificate is automatic

## 📊 Post-Deployment

### 1. Test All Functionality

- Test navigation between pages
- Submit contact form
- Book appointment
- Verify blog posts load correctly
- Check mobile responsiveness

### 2. SEO Configuration

Update Google Analytics ID in `public/index.html`:
```html
<script>
  gtag('config', 'YOUR-GA-4-ID');
</script>
```

### 3. Monitor Performance

- Use Vercel/Netlify analytics
- Check Google Search Console
- Monitor Supabase dashboard
- Track form submissions

## 🔄 Updates and Maintenance

To update the site:

1. Make changes locally
2. Test: `npm run dev`
3. Commit and push: `git push`
4. Vercel/Netlify will auto-deploy

## 📞 Support

For deployment issues:
- Check Vercel/Netlify build logs
- Verify environment variables
- Test Supabase connection
- Review browser console for errors

