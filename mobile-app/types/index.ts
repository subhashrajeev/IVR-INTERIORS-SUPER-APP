/**
 * Type Definitions for IVR Interiors Super App
 * Matches Supabase database schema
 */

// =====================================================
// User Types
// =====================================================

export type UserRole = 'admin' | 'manager' | 'sales' | 'carpenter' | 'staff';

export interface User {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  role: UserRole;
  avatar_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserSettings {
  id: string;
  user_id: string;
  theme: 'light' | 'dark';
  notifications_enabled: boolean;
  language: string;
  preferences: Record<string, any>;
}

// =====================================================
// Lead & CRM Types
// =====================================================

export type LeadSource = 'website' | 'referral' | 'walk-in' | 'social_media' | 'advertisement' | 'other';
export type ProjectType = 'kitchen' | 'wardrobe' | 'full_home' | 'office' | 'commercial' | 'other';
export type LeadStage = 'new' | 'contacted' | 'qualified' | 'quoted' | 'negotiation' | 'won' | 'lost';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface Lead {
  id: string;
  customer_name: string;
  phone: string;
  email?: string;
  address?: string;
  apartment_name?: string;
  area?: string;
  city?: string;
  source?: LeadSource;
  project_type?: ProjectType;
  budget_range?: string;
  estimated_value?: number;
  stage: LeadStage;
  stage_order: number;
  assigned_to?: string;
  priority: Priority;
  next_follow_up?: string;
  lost_reason?: string;
  notes?: string;
  tags?: string[];
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export type ActivityType = 'note' | 'call' | 'email' | 'meeting' | 'whatsapp' | 'stage_change' | 'task';

export interface LeadActivity {
  id: string;
  lead_id: string;
  user_id?: string;
  activity_type: ActivityType;
  title: string;
  description?: string;
  metadata?: Record<string, any>;
  created_at: string;
}

// =====================================================
// Quotation Types
// =====================================================

export type QuotationStatus = 'draft' | 'sent' | 'viewed' | 'accepted' | 'rejected' | 'expired';

export interface Quotation {
  id: string;
  quotation_number: string;
  lead_id?: string;
  customer_name: string;
  customer_phone?: string;
  customer_email?: string;
  customer_address?: string;
  title: string;
  description?: string;
  valid_until?: string;
  subtotal: number;
  discount_percentage: number;
  discount_amount: number;
  tax_percentage: number;
  tax_amount: number;
  total: number;
  status: QuotationStatus;
  terms_conditions?: string;
  payment_terms?: string;
  notes?: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
  items?: QuotationItem[];
}

export interface QuotationItem {
  id: string;
  quotation_id: string;
  item_order: number;
  category?: string;
  item_name: string;
  description?: string;
  specification?: string;
  quantity: number;
  unit: string;
  rate: number;
  amount: number;
  catalog_item_id?: string;
  created_at: string;
}

// =====================================================
// Project Types
// =====================================================

export type ProjectStatus = 'planning' | 'in_progress' | 'on_hold' | 'completed' | 'cancelled';

export interface Project {
  id: string;
  project_number: string;
  project_name: string;
  customer_name: string;
  customer_phone?: string;
  customer_email?: string;
  site_address: string;
  lead_id?: string;
  quotation_id?: string;
  project_type?: string;
  scope?: string;
  contract_value?: number;
  start_date?: string;
  expected_end_date?: string;
  actual_end_date?: string;
  status: ProjectStatus;
  progress_percentage: number;
  project_manager_id?: string;
  team_members?: string[];
  notes?: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export type MilestoneStatus = 'pending' | 'in_progress' | 'completed' | 'delayed';

export interface ProjectMilestone {
  id: string;
  project_id: string;
  milestone_name: string;
  description?: string;
  due_date?: string;
  completed_date?: string;
  status: MilestoneStatus;
  milestone_order: number;
  created_at: string;
}

export type PhotoType = 'before' | 'progress' | 'after' | 'issue' | 'other';

export interface ProjectPhoto {
  id: string;
  project_id: string;
  photo_url: string;
  thumbnail_url?: string;
  title?: string;
  description?: string;
  photo_type?: PhotoType;
  uploaded_by?: string;
  taken_at: string;
  created_at: string;
}

// =====================================================
// Task Types
// =====================================================

export type TaskType = 'measurement' | 'installation' | 'inspection' | 'delivery' | 'other';
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface Task {
  id: string;
  title: string;
  description?: string;
  assigned_to?: string;
  assigned_by?: string;
  project_id?: string;
  task_type?: TaskType;
  priority: Priority;
  due_date?: string;
  start_time?: string;
  end_time?: string;
  status: TaskStatus;
  completion_notes?: string;
  completion_photos?: string[];
  location?: string;
  latitude?: number;
  longitude?: number;
  created_at: string;
  updated_at: string;
}

// =====================================================
// Inventory Types
// =====================================================

export interface InventoryItem {
  id: string;
  item_code: string;
  item_name: string;
  category: string;
  subcategory?: string;
  description?: string;
  brand?: string;
  specifications?: Record<string, any>;
  unit: string;
  cost_price?: number;
  selling_price?: number;
  current_stock: number;
  min_stock_level: number;
  max_stock_level?: number;
  reorder_level?: number;
  location?: string;
  image_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type MovementType = 'in' | 'out' | 'adjustment' | 'return';

export interface StockMovement {
  id: string;
  item_id: string;
  movement_type: MovementType;
  quantity: number;
  reference_type?: string;
  reference_id?: string;
  unit_price?: number;
  total_value: number;
  notes?: string;
  performed_by?: string;
  created_at: string;
}

// =====================================================
// Catalog Types
// =====================================================

export type CatalogType = 'laminates' | 'plywood' | 'hardware' | 'veneer' | 'finishes' | 'other';

export interface Catalog {
  id: string;
  catalog_name: string;
  catalog_type: CatalogType;
  brand?: string;
  description?: string;
  cover_image?: string;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface CatalogItem {
  id: string;
  catalog_id: string;
  item_code?: string;
  item_name: string;
  description?: string;
  image_url?: string;
  thumbnail_url?: string;
  additional_images?: string[];
  color?: string;
  texture?: string;
  finish?: string;
  size?: string;
  thickness?: string;
  specifications?: Record<string, any>;
  price?: number;
  unit?: string;
  inventory_item_id?: string;
  is_available: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

// =====================================================
// Financial Types
// =====================================================

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'partially_paid' | 'overdue' | 'cancelled';

export interface Invoice {
  id: string;
  invoice_number: string;
  customer_name: string;
  customer_phone?: string;
  customer_email?: string;
  billing_address?: string;
  project_id?: string;
  quotation_id?: string;
  invoice_date: string;
  due_date?: string;
  subtotal: number;
  discount_percentage: number;
  discount_amount: number;
  tax_percentage: number;
  tax_amount: number;
  total: number;
  paid_amount: number;
  balance: number;
  status: InvoiceStatus;
  notes?: string;
  terms?: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
  items?: InvoiceItem[];
}

export interface InvoiceItem {
  id: string;
  invoice_id: string;
  item_order: number;
  description: string;
  quantity: number;
  unit?: string;
  rate: number;
  amount: number;
  created_at: string;
}

export type PaymentMethod = 'cash' | 'cheque' | 'bank_transfer' | 'upi' | 'card' | 'other';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export interface Payment {
  id: string;
  receipt_number: string;
  invoice_id?: string;
  project_id?: string;
  customer_name: string;
  customer_phone?: string;
  payment_date: string;
  amount: number;
  payment_method: PaymentMethod;
  transaction_id?: string;
  cheque_number?: string;
  bank_name?: string;
  notes?: string;
  status: PaymentStatus;
  receipt_url?: string;
  received_by?: string;
  created_at: string;
  updated_at: string;
}

export type EMIStatus = 'active' | 'completed' | 'defaulted' | 'cancelled';

export interface EMIPlan {
  id: string;
  project_id: string;
  invoice_id?: string;
  customer_name: string;
  total_amount: number;
  down_payment: number;
  emi_amount: number;
  number_of_installments: number;
  interest_rate: number;
  start_date: string;
  status: EMIStatus;
  created_at: string;
  updated_at: string;
  installments?: EMIInstallment[];
}

export type InstallmentStatus = 'pending' | 'paid' | 'overdue' | 'waived';

export interface EMIInstallment {
  id: string;
  emi_plan_id: string;
  installment_number: number;
  due_date: string;
  amount: number;
  paid_date?: string;
  paid_amount?: number;
  payment_id?: string;
  status: InstallmentStatus;
  created_at: string;
}

// =====================================================
// Vendor & Purchase Order Types
// =====================================================

export type VendorType = 'manufacturer' | 'distributor' | 'wholesaler' | 'retailer' | 'service_provider';

export interface Vendor {
  id: string;
  vendor_code: string;
  vendor_name: string;
  contact_person?: string;
  phone?: string;
  email?: string;
  whatsapp?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  gstin?: string;
  pan?: string;
  vendor_type?: VendorType;
  categories?: string[];
  bank_name?: string;
  account_number?: string;
  ifsc_code?: string;
  payment_terms?: string;
  credit_period?: number;
  rating?: number;
  notes?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type POStatus = 'draft' | 'sent' | 'confirmed' | 'partial' | 'completed' | 'cancelled';

export interface PurchaseOrder {
  id: string;
  po_number: string;
  vendor_id: string;
  project_id?: string;
  po_date: string;
  expected_delivery_date?: string;
  delivery_address?: string;
  subtotal: number;
  tax_amount: number;
  total: number;
  status: POStatus;
  notes?: string;
  terms?: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
  items?: PurchaseOrderItem[];
}

export interface PurchaseOrderItem {
  id: string;
  po_id: string;
  inventory_item_id?: string;
  item_order: number;
  item_name: string;
  description?: string;
  quantity: number;
  unit?: string;
  rate: number;
  amount: number;
  received_quantity: number;
  created_at: string;
}

// =====================================================
// Other Module Types
// =====================================================

export interface SiteMeasurement {
  id: string;
  project_id?: string;
  lead_id?: string;
  site_address: string;
  measurement_date: string;
  room_name?: string;
  length?: number;
  width?: number;
  height?: number;
  area?: number;
  photos?: Array<{
    url: string;
    annotations?: Array<{
      x: number;
      y: number;
      text: string;
      color: string;
    }>;
  }>;
  notes?: string;
  measured_by?: string;
  created_at: string;
  updated_at: string;
}

export type AgreementType = 'work_order' | 'contract' | 'mou' | 'nda' | 'other';
export type AgreementStatus = 'draft' | 'sent' | 'signed' | 'cancelled' | 'expired';

export interface Agreement {
  id: string;
  agreement_number: string;
  customer_name: string;
  customer_phone?: string;
  customer_email?: string;
  customer_address?: string;
  project_id?: string;
  quotation_id?: string;
  title: string;
  agreement_type?: AgreementType;
  agreement_value?: number;
  terms_conditions?: string;
  payment_terms?: string;
  start_date?: string;
  end_date?: string;
  signed_date?: string;
  customer_signature_url?: string;
  company_signature_url?: string;
  status: AgreementStatus;
  document_url?: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export type AppointmentType = 'site_visit' | 'showroom_visit' | 'meeting' | 'measurement' | 'installation' | 'other';
export type AppointmentStatus = 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';

export interface Appointment {
  id: string;
  customer_name: string;
  customer_phone?: string;
  customer_email?: string;
  lead_id?: string;
  project_id?: string;
  title: string;
  description?: string;
  appointment_type?: AppointmentType;
  appointment_date: string;
  start_time: string;
  end_time?: string;
  location?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  assigned_to?: string;
  status: AppointmentStatus;
  reminder_sent: boolean;
  notes?: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export type TicketType = 'warranty' | 'maintenance' | 'repair' | 'complaint' | 'query';
export type TicketStatus = 'open' | 'assigned' | 'in_progress' | 'on_hold' | 'resolved' | 'closed' | 'cancelled';

export interface ServiceTicket {
  id: string;
  ticket_number: string;
  customer_name: string;
  customer_phone?: string;
  customer_email?: string;
  project_id?: string;
  title: string;
  description: string;
  ticket_type?: TicketType;
  priority: Priority;
  site_address?: string;
  assigned_to?: string;
  reported_date: string;
  scheduled_date?: string;
  resolved_date?: string;
  status: TicketStatus;
  resolution_notes?: string;
  resolution_photos?: string[];
  customer_rating?: number;
  customer_feedback?: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export interface RoutePlan {
  id: string;
  plan_name: string;
  plan_date: string;
  assigned_to?: string;
  waypoints?: Array<{
    location: string;
    address: string;
    lat: number;
    lng: number;
    task_id?: string;
    sequence: number;
  }>;
  total_distance?: number;
  estimated_duration?: number;
  route_polyline?: string;
  status: 'planned' | 'in_progress' | 'completed' | 'cancelled';
  notes?: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export interface Attendance {
  id: string;
  user_id: string;
  attendance_date: string;
  check_in_time?: string;
  check_out_time?: string;
  check_in_location?: string;
  check_in_latitude?: number;
  check_in_longitude?: number;
  check_out_location?: string;
  check_out_latitude?: number;
  check_out_longitude?: number;
  status: 'present' | 'absent' | 'half_day' | 'leave' | 'holiday';
  total_hours?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface DailyLog {
  id: string;
  user_id?: string;
  project_id?: string;
  log_date: string;
  work_description: string;
  hours_worked?: number;
  materials_used?: Array<{
    item_id: string;
    quantity: number;
    unit: string;
  }>;
  photos?: string[];
  notes?: string;
  created_at: string;
  updated_at: string;
}

export type NotificationType = 'info' | 'success' | 'warning' | 'error' | 'task' | 'reminder';

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  notification_type?: NotificationType;
  entity_type?: string;
  entity_id?: string;
  action_url?: string;
  action_text?: string;
  is_read: boolean;
  read_at?: string;
  sent_via?: string[];
  created_at: string;
}

export interface MaterialPrice {
  id: string;
  material_name: string;
  category: string;
  brand?: string;
  unit: string;
  price: number;
  effective_date: string;
  market_rate?: number;
  source?: string;
  inventory_item_id?: string;
  notes?: string;
  created_by?: string;
  created_at: string;
}

export interface AnalyticsSnapshot {
  id: string;
  snapshot_date: string;
  total_leads: number;
  new_leads_today: number;
  leads_by_stage?: Record<string, number>;
  conversion_rate?: number;
  active_projects: number;
  completed_projects_month: number;
  revenue_today: number;
  revenue_month: number;
  revenue_year: number;
  outstanding_payments: number;
  pending_tasks: number;
  completed_tasks_today: number;
  low_stock_items: number;
  total_inventory_value: number;
  open_tickets: number;
  resolved_tickets_month: number;
  created_at: string;
}
