# 🏠 IVR INTERIORS - Super App

**A Complete Business Management Solution for Interior Design**

This is a unified Super App containing 27 integrated modules to manage every aspect of an interior design business - from lead generation to project completion, inventory management to AR measurements.

---

## 📱 **TWO COMPLETE BUILDS**

### 1️⃣ React Native (Expo) - Android Native App
- **Location:** `/mobile-app/`
- **Platform:** Android (iOS compatible)
- **Tech:** Expo SDK 50+, React Native, Supabase

### 2️⃣ Next.js 14 - Progressive Web App (PWA)
- **Location:** `/web-app/`
- **Platform:** Cross-platform web, installable as PWA
- **Tech:** Next.js 14 App Router, TailwindCSS, Supabase

---

## 🎯 **27 INTEGRATED MODULES**

| # | Module | Description |
|---|--------|-------------|
| 1 | **Lead Management CRM** | Complete pipeline with drag-drop stages |
| 2 | **Quotation Builder** | Dynamic line items + PDF export |
| 3 | **Project Tracking** | Daily logs, photo timeline, Gantt view |
| 4 | **Inventory Manager** | Stock tracking with low-stock alerts |
| 5 | **Site Measurement** | Photo annotation + measurements |
| 6 | **Digital Catalog** | Laminates, hardware, finishes |
| 7 | **Agreements & Invoices** | E-signature + PDF generation |
| 8 | **Task Manager** | Assign to employees/carpenters |
| 9 | **Appointments** | Calendar booking system |
| 10 | **Route Optimizer** | Optimized visit planning |
| 11 | **Warranty & Service** | Ticket management system |
| 12 | **Payment Tracker** | Milestones + EMI calculator |
| 13 | **Vendor Management** | Contacts + price lists |
| 14 | **Social Media AI** | Auto-generate captions & content |
| 15 | **Cost Estimator** | Kitchen/wardrobe calculator |
| 16 | **Before/After** | Comparison sliders + slideshow |
| 17 | **Floor Plan Tool** | Upload + auto-estimate |
| 18 | **Client Portal** | Onboarding + document access |
| 19 | **Material Prices** | Rate tracking + trends |
| 20 | **Virtual Showroom** | Gallery with lead capture |
| 21 | **Attendance** | Daily labor tracking |
| 22 | **3D Viewer** | GLB/OBJ model preview |
| 23 | **AR Measurement** | Experimental AR tool |
| 24 | **Analytics Dashboard** | Business metrics |
| 25 | **Purchase Orders** | Vendor PO management |
| 26 | **Route Planner** | Daily visit optimization |
| 27 | **Notifications** | Unified alert center |

---

## 🚀 **QUICK START**

### Prerequisites
```bash
# Node.js 18+ required
node --version

# Install pnpm (recommended) or use npm
npm install -g pnpm

# Install Expo CLI (for mobile app)
npm install -g expo-cli eas-cli
```

### Supabase Setup

1. **Create a Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create new project
   - Note your project URL and anon key

2. **Run Database Migrations**
   ```bash
   cd supabase

   # Install Supabase CLI
   npm install -g supabase

   # Link to your project
   supabase link --project-ref your-project-ref

   # Push migrations
   supabase db push

   # Or manually run the SQL files in Supabase SQL Editor
   ```

3. **Environment Variables**
   - Copy `.env.example` to `.env` in both apps
   - Add your Supabase credentials

---

## 📱 **REACT NATIVE APP SETUP**

### Installation

```bash
cd mobile-app
pnpm install
```

### Environment Configuration

Create `mobile-app/.env`:
```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

### Development

```bash
# Start Expo dev server
pnpm start

# Run on Android
pnpm android

# Run on iOS (Mac only)
pnpm ios
```

### Building APK (Android)

#### Method 1: EAS Build (Recommended)

```bash
# Configure EAS
eas build:configure

# Build APK for Android
eas build --platform android --profile preview

# Download and install the APK
```

#### Method 2: Local Build

```bash
# Generate Android build
npx expo prebuild --platform android

# Build APK locally (requires Android Studio)
cd android
./gradlew assembleRelease

# APK location: android/app/build/outputs/apk/release/app-release.apk
```

### App Structure

```
mobile-app/
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Bottom tab navigation
│   ├── leads/             # Lead management screens
│   ├── quotations/        # Quotation builder
│   ├── projects/          # Project tracking
│   └── ...                # All 27 modules
├── components/            # Reusable UI components
├── services/              # API services
├── hooks/                 # Custom React hooks
├── utils/                 # Utilities & helpers
├── types/                 # TypeScript types
└── assets/                # Images, fonts, icons
```

---

## 🌐 **NEXT.JS PWA SETUP**

### Installation

```bash
cd web-app
pnpm install
```

### Environment Configuration

Create `web-app/.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

### Development

```bash
# Start dev server
pnpm dev

# Open http://localhost:3000
```

### Building for Production

```bash
# Create production build
pnpm build

# Test production locally
pnpm start
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Or push to GitHub and connect to Vercel dashboard
```

#### Vercel Dashboard Setup:
1. Import your GitHub repository
2. Framework Preset: **Next.js**
3. Add environment variables from `.env.local`
4. Deploy!

### PWA Installation

Once deployed:
1. Open the app in Chrome/Edge on mobile
2. Tap the menu (⋮)
3. Select "Install App" or "Add to Home Screen"
4. App will install like a native app!

### App Structure

```
web-app/
├── app/                   # Next.js 14 App Router
│   ├── (dashboard)/      # Protected routes
│   ├── leads/            # Lead management
│   ├── quotations/       # Quotation builder
│   ├── api/              # API routes
│   └── ...               # All 27 modules
├── components/           # React components
├── lib/                  # Utilities
│   ├── supabase/        # Supabase client
│   ├── actions/         # Server actions
│   └── utils/           # Helpers
├── public/              # Static assets
│   ├── manifest.json    # PWA manifest
│   └── sw.js           # Service worker
└── styles/             # Global styles
```

---

## 🗄️ **DATABASE SCHEMA**

### Core Tables

**Authentication & Users**
- `users` - Extended user profiles
- `user_settings` - App preferences

**CRM & Sales**
- `leads` - Lead management
- `lead_activities` - Activity timeline
- `quotations` - Quote builder
- `quotation_items` - Line items

**Project Management**
- `projects` - Active projects
- `project_milestones` - Timeline tracking
- `project_photos` - Progress photos
- `tasks` - Employee/carpenter tasks

**Inventory & Materials**
- `inventory_items` - Stock master
- `stock_movements` - In/out tracking
- `catalogs` - Product catalogs
- `catalog_items` - Catalog products

**Financial**
- `invoices` - Invoice generation
- `payments` - Payment tracking
- `emi_plans` - EMI schedules
- `purchase_orders` - Vendor POs

**Operations**
- `site_measurements` - Measurement records
- `agreements` - Digital contracts
- `appointments` - Calendar bookings
- `route_plans` - Daily route optimization
- `service_tickets` - Warranty/service requests

**Admin**
- `vendors` - Supplier management
- `material_prices` - Price tracking
- `attendance` - Labor attendance
- `daily_logs` - Work logs
- `notifications` - Alert system
- `analytics_snapshots` - Business metrics

See `supabase/migrations/` for complete SQL schema.

---

## 👴 **SENIOR-FRIENDLY UX DESIGN**

This app is designed for users who are not tech-savvy:

### Design Principles

✅ **Extra Large Buttons** - Minimum 60px height
✅ **Large Fonts** - Base size 18px, headings 24px+
✅ **High Contrast** - WCAG AAA compliance
✅ **Simple Navigation** - Max 3 taps to any feature
✅ **Icon + Label** - Every button has both
✅ **Minimal Text Input** - Dropdowns and selections preferred
✅ **Clear Feedback** - Toast messages for all actions
✅ **Undo Options** - Confirm before destructive actions
✅ **WhatsApp Integration** - Quick contact shortcuts
✅ **Voice Input** - Where applicable

### Color System

- **Primary Actions:** Large blue buttons
- **Success:** Green confirmations
- **Warning:** Yellow alerts
- **Danger:** Red for deletions
- **Neutral:** Gray for secondary actions

---

## 🔐 **SECURITY FEATURES**

- ✅ Supabase Row Level Security (RLS) enabled
- ✅ Secure token storage (SecureStore/HTTP-only cookies)
- ✅ API rate limiting
- ✅ Input validation and sanitization
- ✅ File upload size limits
- ✅ XSS protection
- ✅ CSRF protection (Next.js)

---

## 📡 **OFFLINE CAPABILITIES**

### React Native
- AsyncStorage for data caching
- Queue sync when online
- Photo uploads queued
- Read-only access offline

### Next.js PWA
- Service Worker caching
- IndexedDB storage
- Offline fallback page
- Background sync

---

## 🎨 **CUSTOMIZATION**

### Branding

Update colors in:
- **Mobile:** `mobile-app/app/theme.ts`
- **Web:** `web-app/tailwind.config.ts`

### Logo & Assets

Replace files in:
- **Mobile:** `mobile-app/assets/`
- **Web:** `web-app/public/`

---

## 🧪 **TESTING**

### React Native

```bash
cd mobile-app

# Run tests
pnpm test

# E2E tests (if configured)
pnpm test:e2e
```

### Next.js

```bash
cd web-app

# Run tests
pnpm test

# E2E tests
pnpm test:e2e
```

---

## 🐛 **TROUBLESHOOTING**

### Common Issues

#### "Expo Go app doesn't load"
- Ensure device and computer are on same WiFi
- Try `expo start --tunnel`
- Clear Expo cache: `expo start -c`

#### "Supabase connection fails"
- Verify `.env` variables are correct
- Check Supabase project is active
- Ensure RLS policies are set

#### "Build fails"
- Clear node_modules: `rm -rf node_modules && pnpm install`
- Clear build cache: `expo prebuild --clean`
- Update dependencies: `pnpm update`

#### "PWA doesn't install"
- Ensure HTTPS (required for PWA)
- Check manifest.json is accessible
- Verify service worker registers
- Use Chrome DevTools > Application > Manifest

---

## 📚 **API INTEGRATIONS**

### Required API Keys

1. **Google Maps API** (Route optimization, maps)
   - Enable: Maps SDK, Places API, Directions API
   - Add to environment variables

2. **WhatsApp Business API** (Optional)
   - For automated message sending
   - Configure in `services/whatsapp.ts`

3. **OpenAI API** (Optional - for AI features)
   - Social media content generation
   - Add to environment variables

### Optional Integrations

- **Twilio** - SMS notifications
- **SendGrid** - Email notifications
- **Razorpay** - Payment gateway
- **AWS S3** - Additional file storage

---

## 📈 **ANALYTICS**

Built-in analytics dashboard tracks:
- Lead conversion rates
- Revenue metrics
- Project completion rates
- Popular materials
- Employee performance
- Customer satisfaction

Additional integrations:
- Google Analytics (web)
- Firebase Analytics (mobile)
- Mixpanel (optional)

---

## 🔄 **UPDATES & MAINTENANCE**

### Over-the-Air Updates (Mobile)

```bash
# Publish update via Expo
eas update --branch production

# Users get updates automatically
```

### Web Updates

```bash
# Push to main branch
git push origin main

# Vercel auto-deploys
# PWA updates on next app launch
```

---

## 📞 **SUPPORT**

For issues or questions:
1. Check troubleshooting section above
2. Review Supabase logs
3. Check browser/app console for errors
4. Review GitHub issues

---

## 🎯 **ROADMAP**

Planned enhancements:
- [ ] Voice commands for hands-free operation
- [ ] Advanced AR room scanning
- [ ] AI-powered design suggestions
- [ ] Automated material ordering
- [ ] Multi-language support
- [ ] Advanced 3D room designer
- [ ] Integration with accounting software
- [ ] Customer mobile app companion

---

## 📜 **LICENSE**

Proprietary - IVR Interiors © 2024

---

## 🙏 **ACKNOWLEDGMENTS**

Built with:
- React Native & Expo
- Next.js 14
- Supabase
- TailwindCSS
- React Three Fiber
- Mapbox/Google Maps

---

## 📋 **DEPLOYMENT CHECKLIST**

### Before Going Live:

- [ ] Update all environment variables
- [ ] Run database migrations
- [ ] Seed initial data (catalogs, materials)
- [ ] Test all 27 modules
- [ ] Set up Supabase RLS policies
- [ ] Configure storage buckets
- [ ] Test offline functionality
- [ ] Test on multiple devices
- [ ] Set up error monitoring (Sentry)
- [ ] Configure backup strategy
- [ ] Set up SSL certificates (web)
- [ ] Test PWA installation
- [ ] Build and test APK
- [ ] Create user documentation
- [ ] Train users on key features

---

**Built with ❤️ for IVR Interiors - Making interior design business management effortless!**
