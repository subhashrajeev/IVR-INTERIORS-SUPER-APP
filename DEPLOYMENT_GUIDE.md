# 🚀 Deployment Guide - IVR Interiors Super App

Complete instructions for deploying both the React Native Android app and Next.js PWA.

---

## 📋 Prerequisites

Before deploying, ensure you have:

- ✅ Supabase project created and configured
- ✅ Database migrations run
- ✅ Storage buckets created
- ✅ Environment variables ready
- ✅ Google Maps API key (optional)
- ✅ Node.js 18+ installed

---

## 🗄️ **STEP 1: Supabase Setup**

### 1.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Save your project URL and anon key

### 1.2 Run Database Migrations

**Option A: Using Supabase Dashboard**

1. Go to SQL Editor in your Supabase dashboard
2. Copy contents of `supabase/migrations/20240101000000_initial_schema.sql`
3. Paste and run the SQL

**Option B: Using Supabase CLI**

```bash
# Install Supabase CLI
npm install -g supabase

# Link to your project
cd supabase
supabase link --project-ref your-project-ref

# Push migrations
supabase db push
```

### 1.3 Create Storage Buckets

In Supabase Dashboard → Storage, create these buckets:

- `user-avatars` (public)
- `project-photos` (private)
- `measurement-photos` (private)
- `catalog-images` (public)
- `documents` (private)
- `quotations` (private)
- `invoices` (private)
- `receipts` (private)

### 1.4 Seed Demo Data (Optional)

```bash
# In Supabase SQL Editor
# Run the contents of supabase/seed.sql
```

### 1.5 Configure Row Level Security (RLS)

The migration already enables RLS with basic policies. For production:

1. Review and customize RLS policies in Supabase Dashboard
2. Ensure proper user role-based access
3. Test thoroughly with different user roles

---

## 📱 **STEP 2: React Native App Deployment**

### 2.1 Setup Environment Variables

```bash
cd mobile-app
cp .env.example .env
```

Edit `.env`:
```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-key
```

### 2.2 Install Dependencies

```bash
npm install
# or
pnpm install
```

### 2.3 Test in Development

```bash
# Start Expo dev server
npm start

# Run on Android device/emulator
npm run android

# Run on iOS (Mac only)
npm run ios
```

### 2.4 Build APK - Method 1: EAS Build (Recommended)

**Setup EAS:**

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure project
eas build:configure
```

**Create `eas.json`** (if not exists):
```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "app-bundle"
      }
    }
  }
}
```

**Build APK:**

```bash
# Build preview APK
eas build --platform android --profile preview

# Build production AAB (for Google Play)
eas build --platform android --profile production
```

After build completes:
1. Download APK from the provided URL
2. Install on Android device
3. Test thoroughly

### 2.5 Build APK - Method 2: Local Build

**Prerequisites:**
- Android Studio installed
- Java JDK configured
- Android SDK setup

**Build Steps:**

```bash
# Generate native Android project
npx expo prebuild --platform android

# Go to Android directory
cd android

# Build APK (Linux/Mac)
./gradlew assembleRelease

# Build APK (Windows)
gradlew.bat assembleRelease

# APK location:
# android/app/build/outputs/apk/release/app-release.apk
```

### 2.6 Sign APK for Production

**Generate Keystore:**

```bash
keytool -genkeypair -v -storetype PKCS12 -keystore ivr-interiors.keystore -alias ivr-interiors -keyalg RSA -keysize 2048 -validity 10000
```

**Create `android/gradle.properties`:**

```properties
MYAPP_UPLOAD_STORE_FILE=ivr-interiors.keystore
MYAPP_UPLOAD_KEY_ALIAS=ivr-interiors
MYAPP_UPLOAD_STORE_PASSWORD=your_keystore_password
MYAPP_UPLOAD_KEY_PASSWORD=your_key_password
```

**Update `android/app/build.gradle`:**

```gradle
android {
    ...
    signingConfigs {
        release {
            storeFile file(MYAPP_UPLOAD_STORE_FILE)
            storePassword MYAPP_UPLOAD_STORE_PASSWORD
            keyAlias MYAPP_UPLOAD_KEY_ALIAS
            keyPassword MYAPP_UPLOAD_KEY_PASSWORD
        }
    }
    buildTypes {
        release {
            ...
            signingConfig signingConfigs.release
        }
    }
}
```

**Build Signed APK:**

```bash
cd android
./gradlew assembleRelease
```

### 2.7 Publish to Google Play Store

1. Create Google Play Developer account
2. Create new app in Play Console
3. Upload AAB file (not APK)
4. Complete store listing
5. Submit for review

---

## 🌐 **STEP 3: Next.js PWA Deployment**

### 3.1 Setup Environment Variables

```bash
cd web-app
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-key
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

### 3.2 Install Dependencies

```bash
npm install
# or
pnpm install
```

### 3.3 Test Locally

```bash
# Development mode
npm run dev

# Open http://localhost:3000

# Test production build
npm run build
npm run start
```

### 3.4 Deploy to Vercel (Recommended)

**Method A: Deploy via Vercel Dashboard**

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Configure:
   - Framework Preset: **Next.js**
   - Root Directory: `web-app`
   - Build Command: `npm run build`
   - Output Directory: `.next`
6. Add environment variables from `.env.local`
7. Click "Deploy"

**Method B: Deploy via Vercel CLI**

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to web-app
cd web-app

# Deploy
vercel

# Follow prompts
# Deploy to production
vercel --prod
```

### 3.5 Configure Custom Domain

1. In Vercel Dashboard → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for SSL certificate (automatic)

### 3.6 PWA Installation

Once deployed:

**On Mobile (Chrome/Edge):**
1. Visit your app URL
2. Tap menu (⋮)
3. Select "Install App" or "Add to Home Screen"
4. App installs like a native app!

**On Desktop (Chrome/Edge):**
1. Visit your app URL
2. Look for install icon in address bar
3. Click "Install"

### 3.7 Verify PWA Installation

Check in Chrome DevTools:
- Application → Manifest (should show your manifest.json)
- Application → Service Workers (should be registered)
- Lighthouse audit (should score 90+ for PWA)

---

## 🔄 **STEP 4: Continuous Deployment**

### For React Native (EAS Update)

Enable over-the-air updates:

```bash
# Publish update (users get automatically)
eas update --branch production --message "Bug fixes and improvements"
```

Users receive updates on next app launch (no app store approval needed for minor updates).

### For Next.js (Auto-Deploy)

With Vercel + GitHub:

1. Push to `main` branch
2. Vercel auto-deploys
3. Changes live in ~2 minutes

---

## 📊 **STEP 5: Monitoring & Analytics**

### Supabase Monitoring

- Dashboard → Database → Logs
- Monitor query performance
- Check error logs
- Review authentication logs

### Vercel Analytics (Optional)

Enable in Vercel Dashboard:
- Analytics → Enable
- Real-time visitors
- Page views
- Performance metrics

### Error Tracking (Recommended)

Add Sentry or similar:

```bash
npm install @sentry/nextjs
npm install @sentry/react-native
```

Configure error tracking for production debugging.

---

## 🔐 **STEP 6: Security Checklist**

### Pre-Launch Security

- [ ] All RLS policies configured and tested
- [ ] Environment variables set correctly
- [ ] No secrets committed to Git
- [ ] HTTPS enabled (auto with Vercel)
- [ ] CORS configured in Supabase
- [ ] Rate limiting enabled (Supabase handles this)
- [ ] File upload size limits set
- [ ] Input validation on all forms
- [ ] SQL injection prevention (Supabase handles this)
- [ ] XSS protection enabled

### Supabase Security Settings

1. Dashboard → Settings → API
2. Enable "Email confirmations" (if needed)
3. Set JWT expiry time
4. Configure allowed redirect URLs
5. Review auth settings

---

## 🧪 **STEP 7: Testing Checklist**

### Before Going Live

- [ ] Test all 27 modules
- [ ] Test on multiple Android devices
- [ ] Test PWA on iOS Safari, Chrome, Edge
- [ ] Test offline functionality
- [ ] Test file uploads
- [ ] Test PDF generation
- [ ] Test real-time updates
- [ ] Test search and filters
- [ ] Test authentication flow
- [ ] Test password reset
- [ ] Load test with realistic data
- [ ] Test on slow internet
- [ ] Verify mobile responsiveness
- [ ] Check accessibility (screen readers)

---

## 📱 **STEP 8: Distribution**

### React Native App

**Internal Testing:**
- Share APK file directly
- Or use Google Play Internal Testing

**Public Release:**
- Submit to Google Play Store
- Follow Play Store guidelines
- Prepare screenshots and descriptions

### Next.js PWA

**Distribution:**
- Share URL
- Users can install as PWA
- No app store approval needed!

**Marketing:**
- Add install instructions to website
- Create QR codes for easy access
- Promote "Install App" feature

---

## 🔄 **STEP 9: Backup Strategy**

### Database Backups

Supabase automatically backs up your database. For extra safety:

```bash
# Manual backup using Supabase CLI
supabase db dump -f backup.sql

# Or use Supabase Dashboard → Database → Backups
```

### Storage Backups

For critical files:
- Enable versioning in Supabase Storage
- Or periodically backup to external storage

---

## 📞 **STEP 10: Support & Maintenance**

### Regular Maintenance

**Weekly:**
- Monitor error logs
- Check performance metrics
- Review user feedback

**Monthly:**
- Update dependencies
- Review and optimize database queries
- Check for security updates

**Quarterly:**
- Audit user permissions
- Review and update RLS policies
- Performance optimization

### Getting Help

**Issues:**
- Check GitHub Issues
- Review Supabase docs
- Check Next.js docs
- Review Expo docs

**Community:**
- Supabase Discord
- Next.js Discord
- Expo Discord

---

## 🎉 **SUCCESS!**

Your IVR Interiors Super App is now live!

**Access Points:**
- 📱 Android App: Installed from APK or Play Store
- 🌐 PWA: `https://your-domain.com` (installable)
- 💻 Web: Works on any device with a browser

**Next Steps:**
1. Train users on key features
2. Create user documentation
3. Monitor usage and gather feedback
4. Iterate and improve!

---

## 🆘 **Troubleshooting**

### Common Issues

**"Supabase connection failed"**
- Verify environment variables
- Check Supabase project is active
- Verify API keys are correct

**"APK won't install"**
- Enable "Install from unknown sources" on Android
- Verify APK is signed (for production)

**"PWA won't install"**
- Verify HTTPS is enabled
- Check manifest.json is accessible
- Verify service worker is registered

**"Module not found" errors**
- Run `npm install`
- Clear `.next` cache
- Restart dev server

**"Build fails"**
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `npm cache clean --force`
- Update dependencies: `npm update`

---

## 📚 **Additional Resources**

- **Supabase Docs:** https://supabase.com/docs
- **Next.js Deployment:** https://nextjs.org/docs/deployment
- **Expo Build:** https://docs.expo.dev/build/setup/
- **Vercel Docs:** https://vercel.com/docs
- **PWA Guide:** https://web.dev/progressive-web-apps/

---

**Need Help? Check the README and development guides, or open an issue on GitHub!**

**Good luck with your deployment! 🚀**
