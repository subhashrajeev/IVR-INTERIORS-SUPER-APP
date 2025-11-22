# 📱 Module Development Guide - React Native App

This guide explains how to build out the remaining modules in the IVR Interiors Super App. The **Leads module** (`app/leads/`) serves as the **complete reference implementation** for all other modules.

---

## 🏗️ Architecture Overview

Each module follows this consistent structure:

```
app/{module-name}/
├── index.tsx          # List/grid view of items
├── [id].tsx           # Detail view for single item
├── create.tsx         # Create new item form
└── edit/[id].tsx      # Edit existing item form (optional)
```

---

## 📋 Module Template Pattern

### 1. **List Screen** (`index.tsx`)

**Reference:** `app/leads/index.tsx`

**Key Features:**
- Search functionality
- Filters (chips/buttons)
- Pull to refresh
- Empty state
- Loading state
- Error handling
- Create button (FAB or header button)
- Quick actions (call, WhatsApp, etc.)

**Code Structure:**
```typescript
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../services/supabase';

export default function ModuleListScreen() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['module-name'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('table_name')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    // UI implementation (see leads/index.tsx)
  );
}
```

### 2. **Detail Screen** (`[id].tsx`)

Shows full details of a single item with:
- All fields displayed
- Edit button
- Delete button (with confirmation)
- Related data (activities, photos, etc.)
- Action buttons

### 3. **Create Screen** (`create.tsx`)

Form to create new items:
- All required fields
- Validation
- Submit button
- Cancel/back option
- Loading state during submission
- Success/error feedback

**Example:**
```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function CreateModuleScreen() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const createMutation = useMutation({
    mutationFn: async (data) => {
      const { error } = await supabase
        .from('table_name')
        .insert(data);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['module-name'] });
      router.back();
    },
  });

  return (
    // Form UI
  );
}
```

---

## 🔧 Module-Specific Implementation Guide

### **Module 2: Quotations** (`app/quotations/`)

**Tables:** `quotations`, `quotation_items`

**Special Features:**
- Dynamic line items (add/remove)
- Auto-calculation (subtotal, tax, total)
- PDF generation (`expo-print`)
- Send via WhatsApp/Email
- Link to lead

**Key Screens:**
1. List with status filters (draft, sent, accepted, etc.)
2. Detail with items table
3. Create/Edit with item builder
4. PDF preview

### **Module 3: Projects** (`app/projects/`)

**Tables:** `projects`, `project_milestones`, `project_photos`

**Special Features:**
- Progress timeline
- Photo gallery with before/during/after
- Milestones tracking
- Team members
- Gantt chart (simple)

**Key Screens:**
1. List with status/progress
2. Detail with tabs (Overview, Photos, Milestones, Team)
3. Photo upload with camera integration
4. Milestone manager

### **Module 4: Inventory** (`app/inventory/`)

**Tables:** `inventory_items`, `stock_movements`

**Special Features:**
- Stock level indicators
- Low stock alerts
- Barcode scanner (optional)
- Stock in/out operations

**Key Screens:**
1. List with categories and stock levels
2. Detail with movement history
3. Stock adjustment form

### **Module 5: Site Measurement** (`app/measurements/`)

**Tables:** `site_measurements`

**Special Features:**
- Photo capture with annotations
- Drawing on images
- Measurement units (ft, m, sqft)
- Export to PDF

**Dependencies:**
- `expo-camera` for photos
- Canvas/SVG for annotations

### **Module 6: Catalogs** (`app/catalogs/`)

**Tables:** `catalogs`, `catalog_items`

**Special Features:**
- Grid view with images
- Categories/filters
- Search by color, finish
- Swipeable gallery

**Key Screens:**
1. Catalog list
2. Items grid with filters
3. Item detail with image gallery

### **Module 7: Agreements** (`app/agreements/`)

**Tables:** `agreements`

**Special Features:**
- E-signature capture
- PDF generation with signatures
- Template management
- Status tracking

**Dependencies:**
- `expo-signature` or canvas for signatures
- PDF generation

### **Module 8: Tasks** (`app/tasks/`)

**Tables:** `tasks`

**Special Features:**
- Calendar view option
- Assignment to users
- Photo upload on completion
- Location tracking
- Due date reminders

### **Module 9: Appointments** (`app/appointments/`)

**Tables:** `appointments`

**Special Features:**
- Calendar integration
- Day/week/month views
- Reminders
- Status updates
- Location with map

**Dependencies:**
- Calendar component (react-native-calendars)
- Maps for location

### **Module 10: Route Optimizer** (`app/routes/`)

**Tables:** `route_plans`

**Special Features:**
- Map with multiple waypoints
- Route optimization API
- Turn-by-turn navigation link
- Distance/time calculation

**Dependencies:**
- `react-native-maps`
- Google Maps Directions API

### **Module 11: Service Tickets** (`app/tickets/`)

**Tables:** `service_tickets`, `service_ticket_activities`

**Special Features:**
- Priority levels
- Status workflow
- Activity timeline
- Photo attachments
- Customer feedback/rating

### **Module 12: Payments** (`app/payments/`)

**Tables:** `payments`, `invoices`

**Special Features:**
- Receipt generation
- Payment method selection
- Link to invoices
- Balance calculations

### **Module 13: Vendors** (`app/vendors/`)

**Tables:** `vendors`, `vendor_prices`

**Special Features:**
- Contact management
- Price lists
- Rating system
- Quick call/email/WhatsApp

### **Module 14: Social Media AI** (`app/social-ai/`)

**Special Features:**
- AI caption generation (OpenAI API)
- Hashtag suggestions
- Reel script writer
- Thumbnail text generator

**Note:** Requires OpenAI API key

### **Module 15: Cost Estimator** (`app/estimator/`)

**Special Features:**
- Calculator for kitchen/wardrobe/home
- Area × rate calculations
- Material selection
- Export estimate as PDF

### **Module 16: Before/After** (`app/before-after/`)

**Special Features:**
- Image slider comparison
- Side-by-side view
- Slideshow generator
- Video export (optional)

**Dependencies:**
- Image comparison component
- Video generation (expo-av)

### **Module 17: Floor Plan Tool** (`app/floorplan/`)

**Special Features:**
- Image upload
- Room extraction (ML/manual)
- Area calculations
- Estimate generation

### **Module 18: Client Portal** (`app/client-portal/`)

**Special Features:**
- Project timeline
- Document access
- Payment history
- Approval workflows

### **Module 19: Material Prices** (`app/material-prices/`)

**Tables:** `material_prices`

**Special Features:**
- Price tracking over time
- Trend graphs
- Market rate comparison
- Export to Excel

**Dependencies:**
- Chart library (react-native-chart-kit)

### **Module 20: Virtual Showroom** (`app/showroom/`)

**Special Features:**
- Image gallery
- Category filters
- Lead capture form
- Wishlist/favorites

### **Module 21: Attendance** (`app/attendance/`)

**Tables:** `attendance`

**Special Features:**
- Check-in/out with location
- Daily logs
- Monthly reports
- Leave management

**Dependencies:**
- Location tracking

### **Module 22: 3D Viewer** (`app/3d-viewer/`)

**Special Features:**
- Load GLB/OBJ files
- Rotate/zoom controls
- AR preview (optional)

**Dependencies:**
- `expo-three` or `react-three-fiber`

### **Module 23: AR Measurement** (`app/ar-measure/`)

**Special Features:**
- AR room scanning
- Distance measurement
- Surface detection

**Dependencies:**
- ARKit (iOS) / ARCore (Android)
- `expo-ar` (experimental)

### **Module 24: Analytics** (`app/analytics/`)

**Tables:** `analytics_snapshots`

**Special Features:**
- Dashboard with KPIs
- Charts (revenue, leads, projects)
- Date range filters
- Export reports

**Dependencies:**
- Chart library

### **Module 25: Purchase Orders** (`app/purchase-orders/`)

**Tables:** `purchase_orders`, `purchase_order_items`

**Special Features:**
- Multi-item orders
- Vendor selection
- Delivery tracking
- Receive items workflow

### **Module 26: Daily Route** (`app/daily-route/`)

**Tables:** `route_plans`

**Special Features:**
- Today's appointments/tasks
- Map view
- Optimized sequence
- Navigate to next location

### **Module 27: Notifications** (`app/notifications/`)

**Tables:** `notifications`

**Special Features:**
- Inbox with read/unread
- Mark all as read
- Filter by type
- Action buttons (deep links)

---

## 🎨 UI Component Library

Create reusable components in `/components`:

### **Common Components**

```
components/
├── ui/
│   ├── Button.tsx              # Large, accessible buttons
│   ├── Card.tsx                # Standard card container
│   ├── Input.tsx               # Text input with label
│   ├── Select.tsx              # Dropdown/picker
│   ├── Badge.tsx               # Status badges
│   ├── EmptyState.tsx          # Empty list placeholder
│   ├── LoadingSpinner.tsx      # Loading indicator
│   └── ErrorMessage.tsx        # Error display
├── forms/
│   ├── FormField.tsx           # Labeled form input
│   ├── DatePicker.tsx          # Date selection
│   ├── ImagePicker.tsx         # Photo selection
│   └── SignaturePad.tsx        # Signature capture
└── layout/
    ├── Header.tsx              # Screen header
    ├── SearchBar.tsx           # Search input
    └── FilterChips.tsx         # Filter buttons
```

### **Example: Button Component**

```typescript
// components/ui/Button.tsx
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Colors, FontSizes, Spacing, TouchTarget } from '../constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export function Button({ title, onPress, variant = 'primary', loading, disabled, icon }: ButtonProps) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        variant === 'primary' && styles.buttonPrimary,
        variant === 'secondary' && styles.buttonSecondary,
        variant === 'outline' && styles.buttonOutline,
        variant === 'danger' && styles.buttonDanger,
        disabled && styles.buttonDisabled,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="#FFF" />
      ) : (
        <>
          {icon}
          <Text style={[styles.buttonText, variant === 'outline' && styles.buttonTextOutline]}>
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: TouchTarget.minHeight,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  buttonPrimary: {
    backgroundColor: Colors.light.primary,
  },
  buttonSecondary: {
    backgroundColor: Colors.light.secondary,
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.light.primary,
  },
  buttonDanger: {
    backgroundColor: Colors.light.error,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: '#FFF',
  },
  buttonTextOutline: {
    color: Colors.light.primary,
  },
});
```

---

## 📡 API Service Pattern

Create service files for each module in `/services`:

```typescript
// services/leads.service.ts
import { supabase, db } from './supabase';
import { Lead } from '../types';

export const leadsService = {
  getAll: async () => {
    return db.select<Lead>('leads');
  },

  getById: async (id: string) => {
    return db.selectById<Lead>('leads', id);
  },

  create: async (lead: Partial<Lead>) => {
    return db.insert<Lead>('leads', lead);
  },

  update: async (id: string, lead: Partial<Lead>) => {
    return db.update<Lead>('leads', id, lead);
  },

  delete: async (id: string) => {
    return db.delete('leads', id);
  },

  // Custom queries
  getByStage: async (stage: string) => {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .eq('stage', stage);
    return { data, error };
  },
};
```

---

## 🔄 Data Fetching with React Query

Use React Query for all data fetching:

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { leadsService } from '../services/leads.service';

// Fetch list
const { data: leads, isLoading } = useQuery({
  queryKey: ['leads'],
  queryFn: leadsService.getAll,
});

// Fetch single item
const { data: lead } = useQuery({
  queryKey: ['leads', id],
  queryFn: () => leadsService.getById(id),
});

// Create mutation
const queryClient = useQueryClient();
const createMutation = useMutation({
  mutationFn: leadsService.create,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['leads'] });
  },
});

// Update mutation
const updateMutation = useMutation({
  mutationFn: ({ id, data }) => leadsService.update(id, data),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['leads'] });
    queryClient.invalidateQueries({ queryKey: ['leads', id] });
  },
});

// Delete mutation
const deleteMutation = useMutation({
  mutationFn: leadsService.delete,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['leads'] });
  },
});
```

---

## 📸 Image Upload Pattern

```typescript
import * as ImagePicker from 'expo-image-picker';
import { storage } from '../services/supabase';

const pickImage = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    quality: 0.8,
  });

  if (!result.canceled) {
    const { uri } = result.assets[0];
    return uploadImage(uri);
  }
};

const uploadImage = async (uri: string) => {
  const response = await fetch(uri);
  const blob = await response.blob();

  const fileName = `${Date.now()}.jpg`;
  const filePath = `photos/${fileName}`;

  const { data, error } = await storage.uploadFile('project-photos', filePath, blob);

  if (error) throw error;

  return storage.getPublicUrl('project-photos', filePath);
};
```

---

## 📄 PDF Generation Pattern

```typescript
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

const generatePDF = async (quotation: Quotation) => {
  const html = `
    <html>
      <head>
        <style>
          body { font-family: Arial; padding: 20px; }
          h1 { color: #1E40AF; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        </style>
      </head>
      <body>
        <h1>Quotation #${quotation.quotation_number}</h1>
        <p><strong>Customer:</strong> ${quotation.customer_name}</p>
        <!-- Add more content -->
      </body>
    </html>
  `;

  const { uri } = await Print.printToFileAsync({ html });

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri);
  }
};
```

---

## ✅ Module Development Checklist

For each new module:

- [ ] Create folder structure (`index.tsx`, `[id].tsx`, `create.tsx`)
- [ ] Define TypeScript types (already in `/types/index.ts`)
- [ ] Create service file in `/services`
- [ ] Build list screen with search and filters
- [ ] Build detail screen
- [ ] Build create/edit forms
- [ ] Add navigation from dashboard
- [ ] Test with real data
- [ ] Add loading and error states
- [ ] Implement pull-to-refresh
- [ ] Add accessibility labels
- [ ] Test on different screen sizes
- [ ] Add offline support (if needed)

---

## 🚀 Quick Start for New Module

1. **Copy the leads module structure**
2. **Update table names and queries**
3. **Modify fields in forms**
4. **Adjust UI for module-specific data**
5. **Test thoroughly**

**All modules follow the same pattern - use the Leads module as your template!**

---

## 📚 Additional Resources

- **Expo Docs:** https://docs.expo.dev
- **React Navigation:** https://reactnavigation.org
- **React Query:** https://tanstack.com/query
- **Supabase Docs:** https://supabase.com/docs
- **TypeScript:** https://www.typescriptlang.org/docs

---

**Happy Building! 🎉**
