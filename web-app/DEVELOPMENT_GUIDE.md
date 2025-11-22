# 🌐 Next.js PWA Development Guide

Complete guide for building all 27 modules in the IVR Interiors web application.

---

## 🏗️ Architecture Overview

This Next.js 14 app uses:
- **App Router** for file-based routing
- **Server Components** by default for better performance
- **Client Components** (`'use client'`) for interactivity
- **Server Actions** for mutations
- **Supabase** for backend (auth + database + storage)
- **TailwindCSS** for styling
- **PWA** support for offline functionality

---

## 📁 Project Structure

```
web-app/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Dashboard (home)
│   ├── auth/              # Authentication pages
│   │   ├── login/
│   │   └── register/
│   ├── leads/             # Leads module
│   ├── quotations/        # Quotations module
│   ├── projects/          # Projects module
│   └── ...                # All other modules
├── components/            # Reusable React components
│   ├── ui/               # UI components (buttons, cards, etc.)
│   ├── forms/            # Form components
│   └── layout/           # Layout components
├── lib/                   # Utility libraries
│   ├── supabase/         # Supabase client & server
│   ├── actions/          # Server actions
│   └── utils/            # Helper functions
├── public/               # Static assets
│   ├── manifest.json     # PWA manifest
│   ├── icons/            # App icons
│   └── sw.js            # Service worker
└── styles/               # Global styles (if needed)
```

---

## 🔧 Module Development Pattern

Each module follows this structure:

```
app/{module-name}/
├── page.tsx              # List view (Server Component)
├── [id]/
│   └── page.tsx         # Detail view (Server Component)
├── create/
│   └── page.tsx         # Create form (Client Component)
└── edit/
    └── [id]/
        └── page.tsx     # Edit form (Client Component)
```

---

## 📋 Module Templates

### **1. List Page** (Server Component)

```typescript
// app/leads/page.tsx
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import LeadsListClient from './leads-list-client';

export default async function LeadsPage() {
  const supabase = createClient();

  // Check authentication
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect('/auth/login');

  // Fetch data on server
  const { data: leads } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  return <LeadsListClient initialLeads={leads || []} />;
}
```

### **2. List Client Component**

```typescript
// app/leads/leads-list-client.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Lead } from '@/types';

interface LeadsListClientProps {
  initialLeads: Lead[];
}

export default function LeadsListClient({ initialLeads }: LeadsListClientProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredLeads = initialLeads.filter((lead) => {
    const matchesSearch = lead.customer_name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || lead.stage === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900">Leads</h1>
        <Link href="/leads/create" className="btn btn-primary">
          + New Lead
        </Link>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search leads..."
        className="input mb-6"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {['all', 'new', 'contacted', 'qualified', 'won'].map((stage) => (
          <button
            key={stage}
            onClick={() => setFilter(stage)}
            className={`px-6 py-3 rounded-xl font-semibold ${
              filter === stage
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            {stage.charAt(0).toUpperCase() + stage.slice(1)}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-4">
        {filteredLeads.map((lead) => (
          <Link key={lead.id} href={`/leads/${lead.id}`} className="card-hover">
            <h3 className="text-xl font-bold">{lead.customer_name}</h3>
            <p className="text-gray-600">{lead.phone}</p>
            <span className="badge badge-primary">{lead.stage}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
```

### **3. Detail Page** (Server Component)

```typescript
// app/leads/[id]/page.tsx
import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import LeadDetailClient from './lead-detail-client';

export default async function LeadDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = createClient();

  const { data: lead } = await supabase
    .from('leads')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!lead) notFound();

  return <LeadDetailClient lead={lead} />;
}
```

### **4. Create/Edit Form** (Client Component with Server Action)

```typescript
// app/leads/create/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createLead } from '@/lib/actions/leads';

export default function CreateLeadPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await createLead(formData);

    if (result.success) {
      router.push('/leads');
      router.refresh();
    } else {
      alert(result.error);
    }

    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold mb-8">New Lead</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="customer_name" className="label">
            Customer Name *
          </label>
          <input
            type="text"
            id="customer_name"
            name="customer_name"
            className="input"
            required
          />
        </div>

        <div>
          <label htmlFor="phone" className="label">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="input"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="label">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="input"
          />
        </div>

        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="btn btn-secondary flex-1"
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary flex-1" disabled={loading}>
            {loading ? 'Creating...' : 'Create Lead'}
          </button>
        </div>
      </form>
    </div>
  );
}
```

---

## 🔄 Server Actions Pattern

Create server actions in `lib/actions/{module}.ts`:

```typescript
// lib/actions/leads.ts
'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function createLead(formData: FormData) {
  const supabase = createClient();

  const leadData = {
    customer_name: formData.get('customer_name') as string,
    phone: formData.get('phone') as string,
    email: formData.get('email') as string,
    // ... other fields
  };

  const { data, error } = await supabase
    .from('leads')
    .insert(leadData)
    .select()
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath('/leads');
  return { success: true, data };
}

export async function updateLead(id: string, formData: FormData) {
  const supabase = createClient();

  const updates = {
    customer_name: formData.get('customer_name') as string,
    phone: formData.get('phone') as string,
    // ... other fields
  };

  const { error } = await supabase
    .from('leads')
    .update(updates)
    .eq('id', id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath('/leads');
  revalidatePath(`/leads/${id}`);
  return { success: true };
}

export async function deleteLead(id: string) {
  const supabase = createClient();

  const { error } = await supabase
    .from('leads')
    .delete()
    .eq('id', id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath('/leads');
  return { success: true };
}
```

---

## 🎨 Reusable Components

Create components in `components/ui/`:

### **Button Component**

```typescript
// components/ui/button.tsx
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  disabled?: boolean;
  className?: string;
}

export function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  className = '',
}: ButtonProps) {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClass} ${variantClass} ${className}`}
    >
      {children}
    </button>
  );
}
```

### **Card Component**

```typescript
// components/ui/card.tsx
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  hover?: boolean;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, hover = false, className = '', onClick }: CardProps) {
  return (
    <div
      className={`${hover ? 'card-hover' : 'card'} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
```

---

## 📸 Image Upload Pattern

```typescript
// lib/utils/upload.ts
import { supabase } from '@/lib/supabase/client';

export async function uploadImage(file: File, bucket: string, path: string) {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) throw error;

  const { data: { publicUrl } } = supabase.storage
    .from(bucket)
    .getPublicUrl(data.path);

  return publicUrl;
}

// Usage in component
const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  try {
    const fileName = `${Date.now()}-${file.name}`;
    const url = await uploadImage(file, 'project-photos', fileName);
    console.log('Uploaded:', url);
  } catch (error) {
    console.error('Upload failed:', error);
  }
};
```

---

## 📄 PDF Generation Pattern

```typescript
// lib/utils/pdf.ts
import jsPDF from 'jspdf';

export function generateQuotationPDF(quotation: any) {
  const doc = new jsPDF();

  // Header
  doc.setFontSize(20);
  doc.text('IVR Interiors', 20, 20);

  doc.setFontSize(16);
  doc.text(`Quotation #${quotation.quotation_number}`, 20, 35);

  // Customer details
  doc.setFontSize(12);
  doc.text(`Customer: ${quotation.customer_name}`, 20, 50);
  doc.text(`Phone: ${quotation.customer_phone}`, 20, 60);

  // Items table
  let y = 80;
  quotation.items.forEach((item: any, index: number) => {
    doc.text(`${index + 1}. ${item.item_name} - ₹${item.amount}`, 20, y);
    y += 10;
  });

  // Total
  y += 10;
  doc.setFontSize(14);
  doc.text(`Total: ₹${quotation.total}`, 20, y);

  // Download
  doc.save(`quotation-${quotation.quotation_number}.pdf`);
}
```

---

## 🔔 Real-time Subscriptions

```typescript
// Example: Real-time lead updates
'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';

export function useRealtimeLeads(initialLeads: Lead[]) {
  const [leads, setLeads] = useState(initialLeads);

  useEffect(() => {
    const channel = supabase
      .channel('leads-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'leads' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setLeads((prev) => [payload.new as Lead, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setLeads((prev) =>
              prev.map((lead) =>
                lead.id === payload.new.id ? (payload.new as Lead) : lead
              )
            );
          } else if (payload.eventType === 'DELETE') {
            setLeads((prev) => prev.filter((lead) => lead.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return leads;
}
```

---

## 🚀 PWA Features

### **Install Prompt**

```typescript
// components/pwa-install-prompt.tsx
'use client';

import { useEffect, useState } from 'react';

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      setShowPrompt(false);
    }

    setDeferredPrompt(null);
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 bg-white rounded-2xl shadow-2xl p-6 max-w-md mx-auto">
      <h3 className="text-xl font-bold mb-2">Install IVR Interiors</h3>
      <p className="text-gray-600 mb-4">
        Install our app for a better experience and offline access!
      </p>
      <div className="flex gap-3">
        <button
          onClick={() => setShowPrompt(false)}
          className="btn btn-secondary flex-1"
        >
          Not Now
        </button>
        <button onClick={handleInstall} className="btn btn-primary flex-1">
          Install
        </button>
      </div>
    </div>
  );
}
```

---

## 📱 Responsive Design

All components use TailwindCSS responsive utilities:

```tsx
<div className="
  grid
  grid-cols-1       /* Mobile: 1 column */
  sm:grid-cols-2    /* Tablet: 2 columns */
  lg:grid-cols-3    /* Desktop: 3 columns */
  xl:grid-cols-4    /* Large: 4 columns */
  gap-4
">
  {/* Cards */}
</div>
```

---

## ✅ Module Development Checklist

For each module:

- [ ] Create route folder in `app/`
- [ ] Build list page (Server Component)
- [ ] Build list client component with search/filters
- [ ] Build detail page
- [ ] Build create form
- [ ] Build edit form (if needed)
- [ ] Create server actions in `lib/actions/`
- [ ] Add to dashboard navigation
- [ ] Test on mobile/tablet/desktop
- [ ] Add loading states
- [ ] Add error handling
- [ ] Test offline functionality (PWA)

---

## 🧪 Testing

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Test production build
npm run start

# Check for errors
npm run lint
```

---

## 📚 Additional Resources

- **Next.js Docs:** https://nextjs.org/docs
- **TailwindCSS:** https://tailwindcss.com/docs
- **Supabase Docs:** https://supabase.com/docs
- **PWA Guide:** https://web.dev/progressive-web-apps/

---

**Happy Building! 🎉**
