# Project Structure - Dr Bhale Gynaecology Clinic

## 📁 Complete Directory Structure

```
drbhale-clinic/
│
├── public/
│   ├── index.html                 # Main HTML entry point
│   └── favicon.svg                # Clinic logo/favicon
│
├── src/
│   ├── components/
│   │   ├── Header.jsx             # Navigation header with mobile menu
│   │   ├── Footer.jsx             # Footer with links and contact info
│   │   ├── HeroBanner.jsx         # Reusable hero banner component
│   │   ├── DoctorCard.jsx         # Doctor profile card
│   │   ├── ServiceCard.jsx        # Service/speciality card
│   │   ├── BlogCard.jsx           # Blog post card
│   │   └── FormInput.jsx          # Reusable form input component
│   │
│   ├── pages/
│   │   ├── Home.jsx               # Homepage with hero, services, doctors
│   │   ├── AboutUs.jsx            # About page with clinic story
│   │   ├── OurSpecialities.jsx    # Services/specialities listing
│   │   ├── OurDoctors.jsx         # Doctors listing page
│   │   ├── Blog.jsx               # Blog listing page
│   │   ├── BlogDetails.jsx        # Individual blog post page
│   │   ├── ContactUs.jsx          # Contact form and location
│   │   └── BookAppointment.jsx    # Appointment booking form
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx          # React Router routes configuration
│   │
│   ├── services/
│   │   ├── api.js                 # Supabase client and API functions
│   │   └── blogService.js        # Blog-specific service layer
│   │
│   ├── styles/
│   │   └── globals.css            # Global Tailwind CSS styles
│   │
│   ├── utils/
│   │   └── constants.js           # Clinic info, navigation links, etc.
│   │
│   ├── App.jsx                    # Main app component with routing
│   └── main.jsx                   # App entry point
│
├── .env.example                   # Environment variables template
├── .eslintrc.cjs                  # ESLint configuration
├── .gitignore                     # Git ignore rules
├── package.json                   # Dependencies and scripts
├── postcss.config.js              # PostCSS configuration
├── tailwind.config.js             # Tailwind CSS configuration
├── vite.config.js                 # Vite build configuration
├── README.md                      # Project overview and basic setup
├── SETUP_GUIDE.md                 # Detailed setup instructions
├── DEPLOYMENT.md                  # Deployment instructions
└── PROJECT_STRUCTURE.md            # This file
```

## 🗂️ Key Files Explained

### Configuration Files

- **package.json**: Project dependencies and npm scripts
- **vite.config.js**: Vite build tool configuration
- **tailwind.config.js**: Tailwind CSS theme and custom styles
- **postcss.config.js**: PostCSS processor configuration
- **.eslintrc.cjs**: Code linting rules

### Source Files (src/)

#### Components (`src/components/`)
Reusable UI components used across pages:
- **Header**: Fixed navigation with mobile menu
- **Footer**: Site footer with contact info
- **HeroBanner**: Reusable hero section
- **Cards**: Display components for doctors, services, blog

#### Pages (`src/pages/`)
Main content pages:
- **Home**: Landing page with hero, services, doctors, blog preview
- **AboutUs**: Clinic history, mission, vision
- **OurSpecialities**: Services grid with descriptions
- **OurDoctors**: Doctor profiles and credentials
- **Blog**: Blog post listing
- **BlogDetails**: Individual blog post view
- **ContactUs**: Contact form and map
- **BookAppointment**: Appointment booking form

#### Services (`src/services/`)
API and business logic:
- **api.js**: Supabase client and CRUD operations
- **blogService.js**: Blog-specific utilities

#### Utilities (`src/utils/`)
Configuration and constants:
- **constants.js**: Clinic info, navigation links, working hours

#### Routes (`src/routes/`)
- **AppRoutes.jsx**: React Router configuration

### Public Files

- **index.html**: Main HTML template with meta tags
- **favicon.svg**: Clinic logo/favicon

## 🔄 Data Flow

### Frontend → Backend

1. **User submits form** (appointment, contact)
2. **Form validation** (React Hook Form + Yup)
3. **API call** (`api.js` functions)
4. **Supabase insert** (database)
5. **Success/error handling**

### Backend → Frontend

1. **Component loads** (page component)
2. **useEffect triggers** (fetch data)
3. **API call** (`getSpecialities`, `getDoctors`, etc.)
4. **Supabase query** (database)
5. **State update** (React state)
6. **UI render** (display data)

## 🎨 Styling Architecture

### Tailwind CSS Classes

- **Utility-first**: All styling via Tailwind classes
- **Custom components**: In `globals.css` with `@layer components`
- **Responsive**: Mobile-first approach with breakpoints
- **Theme colors**: Primary and accent colors in config

### Custom Classes

Defined in `globals.css`:
- `.container-custom`: Max-width container
- `.btn-primary`: Primary button style
- `.btn-secondary`: Secondary button style
- `.card`: Card component style
- `.section-padding`: Consistent section padding

## 🔌 API Integration

### Supabase Tables

1. **specialities** - Services offered
2. **doctors** - Doctor profiles
3. **blog_posts** - Blog content
4. **appointments** - Appointment bookings
5. **contacts** - Contact form submissions

### API Functions (`src/services/api.js`)

- `getSpecialities()` - Fetch all services
- `getDoctors()` - Fetch all doctors
- `getBlogPosts(limit)` - Fetch blog posts
- `getBlogPostBySlug(slug)` - Fetch single post
- `createAppointment(data)` - Create appointment
- `submitContactForm(data)` - Submit contact form

## 🚦 Routing

### Routes (defined in `AppRoutes.jsx`)

- `/` - Home page
- `/about` - About Us
- `/specialities` - Services/Specialities
- `/doctors` - Doctors
- `/blog` - Blog listing
- `/blog/:slug` - Blog post details
- `/contact` - Contact Us
- `/appointment` - Book Appointment

## 📊 State Management

### Local State (React Hooks)

- `useState` for component-level state
- `useEffect` for data fetching
- `useForm` from React Hook Form for forms
- No global state management needed

### Data Fetching Pattern

```javascript
const [data, setData] = useState([]);

useEffect(() => {
  const fetchData = async () => {
    const result = await apiFunction();
    setData(result);
  };
  fetchData();
}, []);
```

## 🔐 Environment Variables

### Required

- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Supabase anonymous key

### Optional

- `VITE_EMAILJS_SERVICE_ID` - EmailJS service ID
- `VITE_EMAILJS_TEMPLATE_ID` - EmailJS template ID
- `VITE_EMAILJS_PUBLIC_KEY` - EmailJS public key

## 🚀 Build & Deploy

### Development

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Production

Output directory: `dist/`

Files generated:
- `index.html` - Main HTML
- `assets/` - JS, CSS bundles
- Static assets (images, icons)

## 📱 Responsive Breakpoints

- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

## 🎯 Key Features

✅ Responsive design (mobile-first)
✅ SEO optimized (meta tags, structured data)
✅ Form validation (React Hook Form)
✅ Fast loading (Vite optimization)
✅ Modern UI (Tailwind CSS)
✅ Type-safe (ESLint)
✅ Production-ready

