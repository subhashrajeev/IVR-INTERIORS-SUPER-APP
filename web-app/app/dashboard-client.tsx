/**
 * Dashboard Client Component
 * Interactive dashboard with all 27 modules
 */

'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';

interface DashboardClientProps {
  profile: any;
}

interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  href: string;
  category: string;
}

const modules: Module[] = [
  // CRM & Sales
  { id: '1', title: 'Leads CRM', description: 'Manage leads and pipeline', icon: '👥', color: 'bg-blue-500', href: '/leads', category: 'CRM & Sales' },
  { id: '2', title: 'Quotations', description: 'Create and send quotes', icon: '📄', color: 'bg-purple-500', href: '/quotations', category: 'CRM & Sales' },
  { id: '18', title: 'Client Portal', description: 'Customer dashboard', icon: '🏠', color: 'bg-green-500', href: '/client-portal', category: 'CRM & Sales' },

  // Project Management
  { id: '3', title: 'Projects', description: 'Track all projects', icon: '📁', color: 'bg-green-600', href: '/projects', category: 'Projects' },
  { id: '8', title: 'Tasks', description: 'Assign and track tasks', icon: '✅', color: 'bg-teal-500', href: '/tasks', category: 'Projects' },
  { id: '5', title: 'Measurements', description: 'Site measurements', icon: '📏', color: 'bg-red-500', href: '/measurements', category: 'Projects' },

  // Financial
  { id: '12', title: 'Payments', description: 'Track payments', icon: '💰', color: 'bg-emerald-500', href: '/payments', category: 'Financial' },
  { id: '7', title: 'Agreements', description: 'Digital contracts', icon: '📝', color: 'bg-indigo-500', href: '/agreements', category: 'Financial' },

  // Operations
  { id: '4', title: 'Inventory', description: 'Stock management', icon: '📦', color: 'bg-amber-500', href: '/inventory', category: 'Operations' },
  { id: '13', title: 'Vendors', description: 'Supplier management', icon: '🏪', color: 'bg-orange-500', href: '/vendors', category: 'Operations' },
  { id: '25', title: 'Purchase Orders', description: 'Create POs', icon: '🛒', color: 'bg-rose-500', href: '/purchase-orders', category: 'Operations' },
  { id: '21', title: 'Attendance', description: 'Staff attendance', icon: '👆', color: 'bg-cyan-500', href: '/attendance', category: 'Operations' },

  // Scheduling
  { id: '9', title: 'Appointments', description: 'Schedule visits', icon: '📅', color: 'bg-orange-600', href: '/appointments', category: 'Scheduling' },
  { id: '10', title: 'Route Planner', description: 'Optimize routes', icon: '🗺️', color: 'bg-sky-500', href: '/routes', category: 'Scheduling' },
  { id: '26', title: 'Daily Route', description: 'Today\'s route', icon: '🚗', color: 'bg-lime-500', href: '/daily-route', category: 'Scheduling' },

  // Customer Service
  { id: '11', title: 'Service Tickets', description: 'Warranty & support', icon: '🎫', color: 'bg-violet-500', href: '/tickets', category: 'Service' },

  // Catalogs & Tools
  { id: '6', title: 'Catalogs', description: 'Product catalogs', icon: '📚', color: 'bg-pink-500', href: '/catalogs', category: 'Catalogs' },
  { id: '19', title: 'Material Prices', description: 'Price tracking', icon: '📈', color: 'bg-yellow-500', href: '/material-prices', category: 'Catalogs' },
  { id: '20', title: 'Virtual Showroom', description: 'Digital gallery', icon: '🖼️', color: 'bg-blue-600', href: '/showroom', category: 'Catalogs' },

  // Estimators & Calculators
  { id: '15', title: 'Cost Estimator', description: 'Calculate estimates', icon: '🧮', color: 'bg-indigo-600', href: '/estimator', category: 'Tools' },
  { id: '17', title: 'Floor Plan Tool', description: 'Plan to estimate', icon: '🏗️', color: 'bg-red-600', href: '/floorplan', category: 'Tools' },

  // Marketing & Media
  { id: '14', title: 'Social Media AI', description: 'AI content generator', icon: '🤖', color: 'bg-fuchsia-500', href: '/social-ai', category: 'Marketing' },
  { id: '16', title: 'Before/After', description: 'Comparison maker', icon: '🔄', color: 'bg-purple-600', href: '/before-after', category: 'Marketing' },

  // Advanced Features
  { id: '22', title: '3D Viewer', description: 'View 3D models', icon: '🎨', color: 'bg-violet-600', href: '/3d-viewer', category: 'Advanced' },
  { id: '23', title: 'AR Measurement', description: 'AR room scanner', icon: '📱', color: 'bg-pink-600', href: '/ar-measure', category: 'Advanced' },

  // Analytics
  { id: '24', title: 'Analytics', description: 'Business insights', icon: '📊', color: 'bg-blue-700', href: '/analytics', category: 'Analytics' },
  { id: '27', title: 'Notifications', description: 'All notifications', icon: '🔔', color: 'bg-red-700', href: '/notifications', category: 'System' },
];

const categories = Array.from(new Set(modules.map(m => m.category)));

export default function DashboardClient({ profile }: DashboardClientProps) {
  const router = useRouter();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/auth/login');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900">
                Welcome back, {profile?.full_name || 'User'}!
              </h1>
              <p className="text-base text-gray-600 mt-1">
                Complete business management at your fingertips
              </p>
            </div>
            <button
              onClick={handleSignOut}
              className="btn btn-outline"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Quick Actions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/leads/create" className="card-hover group">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-primary-100 flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                <span className="text-2xl">➕</span>
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900">New Lead</h3>
                <p className="text-sm text-gray-600">Quick add</p>
              </div>
            </div>
          </Link>

          <Link href="tel:+919876543210" className="card-hover group">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
                <span className="text-2xl">📞</span>
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900">Make Call</h3>
                <p className="text-sm text-gray-600">Quick dial</p>
              </div>
            </div>
          </Link>

          <Link href="https://wa.me/919876543210" className="card-hover group">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
                <span className="text-2xl">💬</span>
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900">WhatsApp</h3>
                <p className="text-sm text-gray-600">Send message</p>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* All Modules by Category */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-12">
        {categories.map((category) => (
          <div key={category} className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-1 h-8 bg-primary-600 rounded-full" />
              {category}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {modules
                .filter((m) => m.category === category)
                .map((module) => (
                  <Link
                    key={module.id}
                    href={module.href}
                    className="card-hover group"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-16 h-16 rounded-2xl ${module.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}
                      >
                        <span className="text-3xl">{module.icon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-lg text-gray-900 mb-1 truncate">
                          {module.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {module.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* PWA Install Prompt (will be handled by browser) */}
      <div className="fixed bottom-4 right-4 no-print hidden" id="pwa-install-prompt">
        {/* PWA install prompt will be dynamically added here */}
      </div>
    </div>
  );
}
