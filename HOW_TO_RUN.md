# How to Run the Website

## 🚀 Quick Start (Works Without Setup!)

The website will run with **sample data** even without Supabase configured!

### Steps:

1. **Dependencies are already installed** ✅

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   - Go to: `http://localhost:3000`
   - The website should load immediately!

## 📱 What You'll See

The website includes:
- **Home Page** (`/`) - Hero, services, doctors, blog preview
- **About Us** (`/about`) - Clinic story and credentials
- **Our Specialities** (`/specialities`) - List of services
- **Our Doctors** (`/doctors`) - Doctor profiles
- **Blog** (`/blog`) - Blog post listing
- **Contact Us** (`/contact`) - Contact form and map
- **Book Appointment** (`/appointment`) - Appointment booking form

## ⚠️ Important Notes

### Without Supabase Setup:
- ✅ Website will work with **sample/default data**
- ✅ All pages will be visible
- ✅ Navigation will work perfectly
- ❌ Forms won't save to database (but will validate)
- ❌ No dynamic content from database

### With Supabase Setup:
1. Create `.env` file:
   ```env
   VITE_SUPABASE_URL=your_url
   VITE_SUPABASE_ANON_KEY=your_key
   ```

2. See `SETUP_GUIDE.md` for database setup

3. Restart server:
   ```bash
   npm run dev
   ```

## 🛠️ Development Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Check code quality
```

## 🎨 Customization

**Update clinic info:**
- Edit `src/utils/constants.js`
- Change name, phone, address, etc.

**Add content:**
- Without Supabase: Edit pages directly
- With Supabase: Add data to database tables

## 🌐 View in Browser

The development server automatically opens your browser, OR:
1. Go to `http://localhost:3000`
2. Or `http://127.0.0.1:3000`

## 📝 Troubleshooting

**Port already in use?**
- Kill the process: `lsof -ti:3000 | xargs kill`
- Or change port in `vite.config.js`

**Page not loading?**
- Check terminal for errors
- Make sure port 3000 is free
- Clear browser cache

**Want to stop the server?**
- Press `Ctrl + C` in terminal

## ✅ That's It!

The website is now running and you can view all pages, test navigation, and see the design!

