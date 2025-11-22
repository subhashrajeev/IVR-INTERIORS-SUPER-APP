-- =====================================================
-- IVR INTERIORS SUPER APP - Complete Database Schema
-- =====================================================
-- This migration creates all tables for 27 integrated modules

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- 1. USERS & AUTHENTICATION
-- =====================================================

-- Extended user profiles (extends Supabase auth.users)
CREATE TABLE public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    phone TEXT,
    role TEXT NOT NULL DEFAULT 'staff' CHECK (role IN ('admin', 'manager', 'sales', 'carpenter', 'staff')),
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User settings and preferences
CREATE TABLE public.user_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    theme TEXT DEFAULT 'light' CHECK (theme IN ('light', 'dark')),
    notifications_enabled BOOLEAN DEFAULT true,
    language TEXT DEFAULT 'en',
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id)
);

-- =====================================================
-- 2. LEAD MANAGEMENT CRM
-- =====================================================

CREATE TABLE public.leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    address TEXT,
    apartment_name TEXT,
    area TEXT,
    city TEXT,
    pincode TEXT,

    -- Lead details
    source TEXT CHECK (source IN ('website', 'referral', 'walk-in', 'social_media', 'advertisement', 'other')),
    project_type TEXT CHECK (project_type IN ('kitchen', 'wardrobe', 'full_home', 'office', 'commercial', 'other')),
    budget_range TEXT,
    estimated_value DECIMAL(12, 2),

    -- Pipeline stage
    stage TEXT DEFAULT 'new' CHECK (stage IN ('new', 'contacted', 'qualified', 'quoted', 'negotiation', 'won', 'lost')),
    stage_order INTEGER DEFAULT 0,

    -- Assignment
    assigned_to UUID REFERENCES public.users(id),

    -- Tracking
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    next_follow_up TIMESTAMP WITH TIME ZONE,
    lost_reason TEXT,
    notes TEXT,
    tags TEXT[],

    -- Metadata
    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Lead activity timeline
CREATE TABLE public.lead_activities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.users(id),
    activity_type TEXT NOT NULL CHECK (activity_type IN ('note', 'call', 'email', 'meeting', 'whatsapp', 'stage_change', 'task')),
    title TEXT NOT NULL,
    description TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 3. QUOTATIONS
-- =====================================================

CREATE TABLE public.quotations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    quotation_number TEXT UNIQUE NOT NULL,
    lead_id UUID REFERENCES public.leads(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT,
    customer_email TEXT,
    customer_address TEXT,

    -- Quotation details
    title TEXT NOT NULL,
    description TEXT,
    valid_until DATE,

    -- Pricing
    subtotal DECIMAL(12, 2) DEFAULT 0,
    discount_percentage DECIMAL(5, 2) DEFAULT 0,
    discount_amount DECIMAL(12, 2) DEFAULT 0,
    tax_percentage DECIMAL(5, 2) DEFAULT 18, -- GST
    tax_amount DECIMAL(12, 2) DEFAULT 0,
    total DECIMAL(12, 2) DEFAULT 0,

    -- Status
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'viewed', 'accepted', 'rejected', 'expired')),

    -- Terms & conditions
    terms_conditions TEXT,
    payment_terms TEXT,
    notes TEXT,

    -- Metadata
    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Quotation line items
CREATE TABLE public.quotation_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    quotation_id UUID REFERENCES public.quotations(id) ON DELETE CASCADE,
    item_order INTEGER DEFAULT 0,

    -- Item details
    category TEXT, -- Kitchen, Wardrobe, Hardware, etc.
    item_name TEXT NOT NULL,
    description TEXT,
    specification TEXT,

    -- Pricing
    quantity DECIMAL(10, 2) DEFAULT 1,
    unit TEXT DEFAULT 'sqft',
    rate DECIMAL(12, 2) NOT NULL,
    amount DECIMAL(12, 2) GENERATED ALWAYS AS (quantity * rate) STORED,

    -- Optional catalog reference
    catalog_item_id UUID,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 4. PROJECTS
-- =====================================================

CREATE TABLE public.projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_number TEXT UNIQUE NOT NULL,
    project_name TEXT NOT NULL,

    -- Customer info
    customer_name TEXT NOT NULL,
    customer_phone TEXT,
    customer_email TEXT,
    site_address TEXT NOT NULL,

    -- Reference
    lead_id UUID REFERENCES public.leads(id),
    quotation_id UUID REFERENCES public.quotations(id),

    -- Project details
    project_type TEXT,
    scope TEXT,
    contract_value DECIMAL(12, 2),

    -- Timeline
    start_date DATE,
    expected_end_date DATE,
    actual_end_date DATE,

    -- Status
    status TEXT DEFAULT 'planning' CHECK (status IN ('planning', 'in_progress', 'on_hold', 'completed', 'cancelled')),
    progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),

    -- Assignment
    project_manager_id UUID REFERENCES public.users(id),
    team_members UUID[], -- Array of user IDs

    -- Notes
    notes TEXT,

    -- Metadata
    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Project milestones
CREATE TABLE public.project_milestones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    milestone_name TEXT NOT NULL,
    description TEXT,
    due_date DATE,
    completed_date DATE,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'delayed')),
    milestone_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Project photos/progress timeline
CREATE TABLE public.project_photos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    photo_url TEXT NOT NULL,
    thumbnail_url TEXT,
    title TEXT,
    description TEXT,
    photo_type TEXT CHECK (photo_type IN ('before', 'progress', 'after', 'issue', 'other')),
    uploaded_by UUID REFERENCES public.users(id),
    taken_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 5. TASKS & ASSIGNMENTS
-- =====================================================

CREATE TABLE public.tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,

    -- Assignment
    assigned_to UUID REFERENCES public.users(id),
    assigned_by UUID REFERENCES public.users(id),

    -- Association
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,

    -- Details
    task_type TEXT CHECK (task_type IN ('measurement', 'installation', 'inspection', 'delivery', 'other')),
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),

    -- Timeline
    due_date DATE,
    start_time TIMESTAMP WITH TIME ZONE,
    end_time TIMESTAMP WITH TIME ZONE,

    -- Status
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
    completion_notes TEXT,
    completion_photos TEXT[], -- Array of photo URLs

    -- Location
    location TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 6. INVENTORY & STOCK
-- =====================================================

CREATE TABLE public.inventory_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    item_code TEXT UNIQUE NOT NULL,
    item_name TEXT NOT NULL,
    category TEXT NOT NULL, -- Plywood, Laminate, Hardware, Veneer, etc.
    subcategory TEXT,

    -- Details
    description TEXT,
    brand TEXT,
    specifications JSONB DEFAULT '{}',

    -- Pricing
    unit TEXT DEFAULT 'piece',
    cost_price DECIMAL(12, 2),
    selling_price DECIMAL(12, 2),

    -- Stock
    current_stock DECIMAL(10, 2) DEFAULT 0,
    min_stock_level DECIMAL(10, 2) DEFAULT 0,
    max_stock_level DECIMAL(10, 2),
    reorder_level DECIMAL(10, 2),

    -- Storage
    location TEXT, -- Warehouse location

    -- Images
    image_url TEXT,

    -- Status
    is_active BOOLEAN DEFAULT true,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Stock movements (in/out tracking)
CREATE TABLE public.stock_movements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    item_id UUID REFERENCES public.inventory_items(id) ON DELETE CASCADE,

    movement_type TEXT NOT NULL CHECK (movement_type IN ('in', 'out', 'adjustment', 'return')),
    quantity DECIMAL(10, 2) NOT NULL,

    -- Reference
    reference_type TEXT, -- purchase_order, project, adjustment, etc.
    reference_id UUID,

    -- Details
    unit_price DECIMAL(12, 2),
    total_value DECIMAL(12, 2) GENERATED ALWAYS AS (quantity * COALESCE(unit_price, 0)) STORED,
    notes TEXT,

    -- Who did it
    performed_by UUID REFERENCES public.users(id),

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 7. CATALOGS (Digital Samples)
-- =====================================================

CREATE TABLE public.catalogs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    catalog_name TEXT NOT NULL,
    catalog_type TEXT NOT NULL CHECK (catalog_type IN ('laminates', 'plywood', 'hardware', 'veneer', 'finishes', 'other')),
    brand TEXT,
    description TEXT,
    cover_image TEXT,
    is_active BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Catalog items
CREATE TABLE public.catalog_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    catalog_id UUID REFERENCES public.catalogs(id) ON DELETE CASCADE,

    item_code TEXT,
    item_name TEXT NOT NULL,
    description TEXT,

    -- Visuals
    image_url TEXT,
    thumbnail_url TEXT,
    additional_images TEXT[], -- Array of image URLs

    -- Details
    color TEXT,
    texture TEXT,
    finish TEXT,
    size TEXT,
    thickness TEXT,

    specifications JSONB DEFAULT '{}',

    -- Pricing (optional, can reference inventory)
    price DECIMAL(12, 2),
    unit TEXT,

    -- Link to inventory
    inventory_item_id UUID REFERENCES public.inventory_items(id),

    -- Status
    is_available BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 8. SITE MEASUREMENTS
-- =====================================================

CREATE TABLE public.site_measurements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    lead_id UUID REFERENCES public.leads(id),

    site_address TEXT NOT NULL,
    measurement_date DATE DEFAULT CURRENT_DATE,

    -- Room/area measurements
    room_name TEXT,
    length DECIMAL(10, 2),
    width DECIMAL(10, 2),
    height DECIMAL(10, 2),
    area DECIMAL(10, 2),

    -- Photos with annotations
    photos JSONB DEFAULT '[]', -- [{url, annotations: [{x, y, text, color}]}]

    notes TEXT,

    -- Who measured
    measured_by UUID REFERENCES public.users(id),

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 9. AGREEMENTS & CONTRACTS
-- =====================================================

CREATE TABLE public.agreements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    agreement_number TEXT UNIQUE NOT NULL,

    -- Parties
    customer_name TEXT NOT NULL,
    customer_phone TEXT,
    customer_email TEXT,
    customer_address TEXT,

    -- Reference
    project_id UUID REFERENCES public.projects(id),
    quotation_id UUID REFERENCES public.quotations(id),

    -- Agreement details
    title TEXT NOT NULL,
    agreement_type TEXT CHECK (agreement_type IN ('work_order', 'contract', 'mou', 'nda', 'other')),
    agreement_value DECIMAL(12, 2),

    -- Terms
    terms_conditions TEXT,
    payment_terms TEXT,

    -- Dates
    start_date DATE,
    end_date DATE,
    signed_date DATE,

    -- Signatures
    customer_signature_url TEXT,
    company_signature_url TEXT,

    -- Status
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'signed', 'cancelled', 'expired')),

    -- Document
    document_url TEXT,

    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 10. INVOICES
-- =====================================================

CREATE TABLE public.invoices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invoice_number TEXT UNIQUE NOT NULL,

    -- Customer
    customer_name TEXT NOT NULL,
    customer_phone TEXT,
    customer_email TEXT,
    billing_address TEXT,

    -- Reference
    project_id UUID REFERENCES public.projects(id),
    quotation_id UUID REFERENCES public.quotations(id),

    -- Invoice details
    invoice_date DATE DEFAULT CURRENT_DATE,
    due_date DATE,

    -- Amounts
    subtotal DECIMAL(12, 2) DEFAULT 0,
    discount_percentage DECIMAL(5, 2) DEFAULT 0,
    discount_amount DECIMAL(12, 2) DEFAULT 0,
    tax_percentage DECIMAL(5, 2) DEFAULT 18,
    tax_amount DECIMAL(12, 2) DEFAULT 0,
    total DECIMAL(12, 2) DEFAULT 0,
    paid_amount DECIMAL(12, 2) DEFAULT 0,
    balance DECIMAL(12, 2) GENERATED ALWAYS AS (total - COALESCE(paid_amount, 0)) STORED,

    -- Status
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'paid', 'partially_paid', 'overdue', 'cancelled')),

    -- Notes
    notes TEXT,
    terms TEXT,

    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Invoice items
CREATE TABLE public.invoice_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invoice_id UUID REFERENCES public.invoices(id) ON DELETE CASCADE,

    item_order INTEGER DEFAULT 0,
    description TEXT NOT NULL,
    quantity DECIMAL(10, 2) DEFAULT 1,
    unit TEXT,
    rate DECIMAL(12, 2) NOT NULL,
    amount DECIMAL(12, 2) GENERATED ALWAYS AS (quantity * rate) STORED,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 11. PAYMENTS
-- =====================================================

CREATE TABLE public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    receipt_number TEXT UNIQUE NOT NULL,

    -- Reference
    invoice_id UUID REFERENCES public.invoices(id),
    project_id UUID REFERENCES public.projects(id),

    -- Customer
    customer_name TEXT NOT NULL,
    customer_phone TEXT,

    -- Payment details
    payment_date DATE DEFAULT CURRENT_DATE,
    amount DECIMAL(12, 2) NOT NULL,
    payment_method TEXT CHECK (payment_method IN ('cash', 'cheque', 'bank_transfer', 'upi', 'card', 'other')),

    -- Transaction details
    transaction_id TEXT,
    cheque_number TEXT,
    bank_name TEXT,

    notes TEXT,

    -- Status
    status TEXT DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),

    -- Receipt document
    receipt_url TEXT,

    received_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 12. EMI PLANS
-- =====================================================

CREATE TABLE public.emi_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    invoice_id UUID REFERENCES public.invoices(id),

    customer_name TEXT NOT NULL,
    total_amount DECIMAL(12, 2) NOT NULL,
    down_payment DECIMAL(12, 2) DEFAULT 0,
    emi_amount DECIMAL(12, 2) NOT NULL,
    number_of_installments INTEGER NOT NULL,
    interest_rate DECIMAL(5, 2) DEFAULT 0,

    start_date DATE NOT NULL,

    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'defaulted', 'cancelled')),

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- EMI installments
CREATE TABLE public.emi_installments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    emi_plan_id UUID REFERENCES public.emi_plans(id) ON DELETE CASCADE,

    installment_number INTEGER NOT NULL,
    due_date DATE NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,

    paid_date DATE,
    paid_amount DECIMAL(12, 2),
    payment_id UUID REFERENCES public.payments(id),

    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'overdue', 'waived')),

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 13. VENDORS & SUPPLIERS
-- =====================================================

CREATE TABLE public.vendors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vendor_code TEXT UNIQUE NOT NULL,
    vendor_name TEXT NOT NULL,

    -- Contact
    contact_person TEXT,
    phone TEXT,
    email TEXT,
    whatsapp TEXT,

    -- Address
    address TEXT,
    city TEXT,
    state TEXT,
    pincode TEXT,

    -- Business details
    gstin TEXT,
    pan TEXT,
    vendor_type TEXT CHECK (vendor_type IN ('manufacturer', 'distributor', 'wholesaler', 'retailer', 'service_provider')),

    -- Categories they supply
    categories TEXT[], -- Plywood, Laminates, Hardware, etc.

    -- Banking
    bank_name TEXT,
    account_number TEXT,
    ifsc_code TEXT,

    -- Terms
    payment_terms TEXT,
    credit_period INTEGER, -- Days

    -- Rating
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    notes TEXT,

    -- Status
    is_active BOOLEAN DEFAULT true,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vendor price lists
CREATE TABLE public.vendor_prices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vendor_id UUID REFERENCES public.vendors(id) ON DELETE CASCADE,
    inventory_item_id UUID REFERENCES public.inventory_items(id) ON DELETE CASCADE,

    price DECIMAL(12, 2) NOT NULL,
    unit TEXT,
    moq DECIMAL(10, 2), -- Minimum order quantity

    valid_from DATE DEFAULT CURRENT_DATE,
    valid_until DATE,

    is_current BOOLEAN DEFAULT true,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    UNIQUE(vendor_id, inventory_item_id, valid_from)
);

-- =====================================================
-- 14. PURCHASE ORDERS
-- =====================================================

CREATE TABLE public.purchase_orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    po_number TEXT UNIQUE NOT NULL,

    vendor_id UUID REFERENCES public.vendors(id) NOT NULL,
    project_id UUID REFERENCES public.projects(id),

    -- PO details
    po_date DATE DEFAULT CURRENT_DATE,
    expected_delivery_date DATE,
    delivery_address TEXT,

    -- Amounts
    subtotal DECIMAL(12, 2) DEFAULT 0,
    tax_amount DECIMAL(12, 2) DEFAULT 0,
    total DECIMAL(12, 2) DEFAULT 0,

    -- Status
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'confirmed', 'partial', 'completed', 'cancelled')),

    notes TEXT,
    terms TEXT,

    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Purchase order items
CREATE TABLE public.purchase_order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    po_id UUID REFERENCES public.purchase_orders(id) ON DELETE CASCADE,
    inventory_item_id UUID REFERENCES public.inventory_items(id),

    item_order INTEGER DEFAULT 0,
    item_name TEXT NOT NULL,
    description TEXT,
    quantity DECIMAL(10, 2) NOT NULL,
    unit TEXT,
    rate DECIMAL(12, 2) NOT NULL,
    amount DECIMAL(12, 2) GENERATED ALWAYS AS (quantity * rate) STORED,

    received_quantity DECIMAL(10, 2) DEFAULT 0,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 15. APPOINTMENTS & SCHEDULING
-- =====================================================

CREATE TABLE public.appointments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    -- Customer
    customer_name TEXT NOT NULL,
    customer_phone TEXT,
    customer_email TEXT,

    -- Reference
    lead_id UUID REFERENCES public.leads(id),
    project_id UUID REFERENCES public.projects(id),

    -- Appointment details
    title TEXT NOT NULL,
    description TEXT,
    appointment_type TEXT CHECK (appointment_type IN ('site_visit', 'showroom_visit', 'meeting', 'measurement', 'installation', 'other')),

    -- Timing
    appointment_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME,

    -- Location
    location TEXT,
    address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),

    -- Assignment
    assigned_to UUID REFERENCES public.users(id),

    -- Status
    status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'confirmed', 'in_progress', 'completed', 'cancelled', 'no_show')),

    -- Reminders
    reminder_sent BOOLEAN DEFAULT false,

    notes TEXT,

    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 16. ROUTE PLANNING
-- =====================================================

CREATE TABLE public.route_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    plan_name TEXT NOT NULL,
    plan_date DATE NOT NULL,

    assigned_to UUID REFERENCES public.users(id),

    -- Optimized route
    waypoints JSONB DEFAULT '[]', -- [{location, address, lat, lng, task_id, sequence}]
    total_distance DECIMAL(10, 2), -- km
    estimated_duration INTEGER, -- minutes

    -- Map
    route_polyline TEXT, -- Encoded polyline from Maps API

    status TEXT DEFAULT 'planned' CHECK (status IN ('planned', 'in_progress', 'completed', 'cancelled')),

    notes TEXT,

    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 17. WARRANTY & SERVICE TICKETS
-- =====================================================

CREATE TABLE public.service_tickets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ticket_number TEXT UNIQUE NOT NULL,

    -- Customer
    customer_name TEXT NOT NULL,
    customer_phone TEXT,
    customer_email TEXT,

    -- Reference
    project_id UUID REFERENCES public.projects(id),

    -- Ticket details
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    ticket_type TEXT CHECK (ticket_type IN ('warranty', 'maintenance', 'repair', 'complaint', 'query')),
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),

    -- Location
    site_address TEXT,

    -- Assignment
    assigned_to UUID REFERENCES public.users(id),

    -- Timeline
    reported_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    scheduled_date TIMESTAMP WITH TIME ZONE,
    resolved_date TIMESTAMP WITH TIME ZONE,

    -- Status
    status TEXT DEFAULT 'open' CHECK (status IN ('open', 'assigned', 'in_progress', 'on_hold', 'resolved', 'closed', 'cancelled')),

    -- Resolution
    resolution_notes TEXT,
    resolution_photos TEXT[],

    -- Rating
    customer_rating INTEGER CHECK (customer_rating >= 1 AND customer_rating <= 5),
    customer_feedback TEXT,

    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Service ticket activities
CREATE TABLE public.service_ticket_activities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ticket_id UUID REFERENCES public.service_tickets(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.users(id),

    activity_type TEXT CHECK (activity_type IN ('comment', 'status_change', 'assignment', 'visit', 'resolution')),
    description TEXT NOT NULL,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 18. MATERIAL PRICE TRACKING
-- =====================================================

CREATE TABLE public.material_prices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    material_name TEXT NOT NULL,
    category TEXT NOT NULL,
    brand TEXT,
    unit TEXT NOT NULL,

    price DECIMAL(12, 2) NOT NULL,
    effective_date DATE DEFAULT CURRENT_DATE,

    -- Market info
    market_rate DECIMAL(12, 2),
    source TEXT, -- Where the price is from

    -- Link to inventory
    inventory_item_id UUID REFERENCES public.inventory_items(id),

    notes TEXT,

    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 19. ATTENDANCE & DAILY LOGS
-- =====================================================

CREATE TABLE public.attendance (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,

    attendance_date DATE NOT NULL,

    check_in_time TIMESTAMP WITH TIME ZONE,
    check_out_time TIMESTAMP WITH TIME ZONE,

    -- Location tracking
    check_in_location TEXT,
    check_in_latitude DECIMAL(10, 8),
    check_in_longitude DECIMAL(11, 8),

    check_out_location TEXT,
    check_out_latitude DECIMAL(10, 8),
    check_out_longitude DECIMAL(11, 8),

    -- Status
    status TEXT DEFAULT 'present' CHECK (status IN ('present', 'absent', 'half_day', 'leave', 'holiday')),

    -- Hours
    total_hours DECIMAL(5, 2),

    notes TEXT,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    UNIQUE(user_id, attendance_date)
);

-- Daily work logs (for laborers/carpenters)
CREATE TABLE public.daily_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id),
    project_id UUID REFERENCES public.projects(id),

    log_date DATE DEFAULT CURRENT_DATE,

    -- Work details
    work_description TEXT NOT NULL,
    hours_worked DECIMAL(5, 2),

    -- Materials used
    materials_used JSONB DEFAULT '[]', -- [{item_id, quantity, unit}]

    -- Progress photos
    photos TEXT[],

    notes TEXT,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 20. NOTIFICATIONS
-- =====================================================

CREATE TABLE public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,

    title TEXT NOT NULL,
    message TEXT NOT NULL,
    notification_type TEXT CHECK (notification_type IN ('info', 'success', 'warning', 'error', 'task', 'reminder')),

    -- Reference to related entity
    entity_type TEXT, -- lead, project, task, etc.
    entity_id UUID,

    -- Action
    action_url TEXT,
    action_text TEXT,

    -- Status
    is_read BOOLEAN DEFAULT false,
    read_at TIMESTAMP WITH TIME ZONE,

    -- Delivery
    sent_via TEXT[], -- ['app', 'email', 'sms', 'whatsapp']

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 21. ANALYTICS SNAPSHOTS
-- =====================================================

CREATE TABLE public.analytics_snapshots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    snapshot_date DATE NOT NULL,

    -- Leads & Sales
    total_leads INTEGER DEFAULT 0,
    new_leads_today INTEGER DEFAULT 0,
    leads_by_stage JSONB DEFAULT '{}',
    conversion_rate DECIMAL(5, 2),

    -- Projects
    active_projects INTEGER DEFAULT 0,
    completed_projects_month INTEGER DEFAULT 0,

    -- Financial
    revenue_today DECIMAL(12, 2) DEFAULT 0,
    revenue_month DECIMAL(12, 2) DEFAULT 0,
    revenue_year DECIMAL(12, 2) DEFAULT 0,
    outstanding_payments DECIMAL(12, 2) DEFAULT 0,

    -- Operations
    pending_tasks INTEGER DEFAULT 0,
    completed_tasks_today INTEGER DEFAULT 0,

    -- Inventory
    low_stock_items INTEGER DEFAULT 0,
    total_inventory_value DECIMAL(12, 2) DEFAULT 0,

    -- Service
    open_tickets INTEGER DEFAULT 0,
    resolved_tickets_month INTEGER DEFAULT 0,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    UNIQUE(snapshot_date)
);

-- =====================================================
-- INDEXES for Performance
-- =====================================================

-- Users
CREATE INDEX idx_users_role ON public.users(role);
CREATE INDEX idx_users_email ON public.users(email);

-- Leads
CREATE INDEX idx_leads_stage ON public.leads(stage);
CREATE INDEX idx_leads_assigned_to ON public.leads(assigned_to);
CREATE INDEX idx_leads_created_at ON public.leads(created_at DESC);
CREATE INDEX idx_leads_phone ON public.leads(phone);
CREATE INDEX idx_leads_area ON public.leads(area);

-- Lead Activities
CREATE INDEX idx_lead_activities_lead_id ON public.lead_activities(lead_id);
CREATE INDEX idx_lead_activities_created_at ON public.lead_activities(created_at DESC);

-- Quotations
CREATE INDEX idx_quotations_lead_id ON public.quotations(lead_id);
CREATE INDEX idx_quotations_status ON public.quotations(status);
CREATE INDEX idx_quotations_created_at ON public.quotations(created_at DESC);

-- Projects
CREATE INDEX idx_projects_status ON public.projects(status);
CREATE INDEX idx_projects_manager ON public.projects(project_manager_id);
CREATE INDEX idx_projects_created_at ON public.projects(created_at DESC);

-- Tasks
CREATE INDEX idx_tasks_assigned_to ON public.tasks(assigned_to);
CREATE INDEX idx_tasks_project_id ON public.tasks(project_id);
CREATE INDEX idx_tasks_status ON public.tasks(status);
CREATE INDEX idx_tasks_due_date ON public.tasks(due_date);

-- Inventory
CREATE INDEX idx_inventory_category ON public.inventory_items(category);
CREATE INDEX idx_inventory_code ON public.inventory_items(item_code);
CREATE INDEX idx_stock_movements_item_id ON public.stock_movements(item_id);
CREATE INDEX idx_stock_movements_created_at ON public.stock_movements(created_at DESC);

-- Invoices & Payments
CREATE INDEX idx_invoices_project_id ON public.invoices(project_id);
CREATE INDEX idx_invoices_status ON public.invoices(status);
CREATE INDEX idx_payments_invoice_id ON public.payments(invoice_id);
CREATE INDEX idx_payments_project_id ON public.payments(project_id);

-- Appointments
CREATE INDEX idx_appointments_date ON public.appointments(appointment_date);
CREATE INDEX idx_appointments_assigned_to ON public.appointments(assigned_to);
CREATE INDEX idx_appointments_status ON public.appointments(status);

-- Service Tickets
CREATE INDEX idx_tickets_status ON public.service_tickets(status);
CREATE INDEX idx_tickets_assigned_to ON public.service_tickets(assigned_to);
CREATE INDEX idx_tickets_project_id ON public.service_tickets(project_id);

-- Notifications
CREATE INDEX idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX idx_notifications_is_read ON public.notifications(is_read);
CREATE INDEX idx_notifications_created_at ON public.notifications(created_at DESC);

-- Attendance
CREATE INDEX idx_attendance_user_date ON public.attendance(user_id, attendance_date);
CREATE INDEX idx_attendance_date ON public.attendance(attendance_date DESC);

-- =====================================================
-- ROW LEVEL SECURITY (RLS) Policies
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stock_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.catalogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.catalog_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_measurements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agreements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoice_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.emi_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.emi_installments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchase_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchase_order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.route_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_ticket_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.material_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_snapshots ENABLE ROW LEVEL SECURITY;

-- Basic RLS Policies (authenticated users can read/write their organization's data)
-- For MVP, we'll use simple policies. In production, add more granular permissions.

-- Users can read all users in the system
CREATE POLICY "Users can view all users" ON public.users
    FOR SELECT USING (auth.role() = 'authenticated');

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- Leads - authenticated users can view all
CREATE POLICY "Authenticated users can view leads" ON public.leads
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can create leads" ON public.leads
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update leads" ON public.leads
    FOR UPDATE USING (auth.role() = 'authenticated');

-- Similar policies for other tables
CREATE POLICY "Users can view all quotations" ON public.quotations
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Users can create quotations" ON public.quotations
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Users can update quotations" ON public.quotations
    FOR UPDATE USING (auth.role() = 'authenticated');

-- Projects
CREATE POLICY "Users can view projects" ON public.projects
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Users can create projects" ON public.projects
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Users can update projects" ON public.projects
    FOR UPDATE USING (auth.role() = 'authenticated');

-- Add similar policies for all other tables...
-- (For brevity, applying the same pattern: authenticated users have full access)

-- Notifications - users can only see their own
CREATE POLICY "Users see own notifications" ON public.notifications
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications" ON public.notifications
    FOR UPDATE USING (auth.uid() = user_id);

-- =====================================================
-- FUNCTIONS & TRIGGERS
-- =====================================================

-- Updated timestamp trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers
CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.user_settings
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.leads
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.quotations
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.projects
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.tasks
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.inventory_items
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.catalogs
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.catalog_items
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.site_measurements
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.agreements
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.invoices
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.payments
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.emi_plans
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.vendors
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.vendor_prices
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.purchase_orders
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.appointments
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.route_plans
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.service_tickets
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.attendance
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.daily_logs
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Function to update invoice paid amount when payment is added
CREATE OR REPLACE FUNCTION public.update_invoice_paid_amount()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.invoices
    SET paid_amount = (
        SELECT COALESCE(SUM(amount), 0)
        FROM public.payments
        WHERE invoice_id = NEW.invoice_id AND status = 'completed'
    )
    WHERE id = NEW.invoice_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_invoice_on_payment AFTER INSERT OR UPDATE ON public.payments
    FOR EACH ROW EXECUTE FUNCTION public.update_invoice_paid_amount();

-- Function to update inventory stock on stock movements
CREATE OR REPLACE FUNCTION public.update_inventory_stock()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.movement_type IN ('in', 'return') THEN
        UPDATE public.inventory_items
        SET current_stock = current_stock + NEW.quantity
        WHERE id = NEW.item_id;
    ELSIF NEW.movement_type IN ('out', 'adjustment') THEN
        UPDATE public.inventory_items
        SET current_stock = current_stock - NEW.quantity
        WHERE id = NEW.item_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_stock_on_movement AFTER INSERT ON public.stock_movements
    FOR EACH ROW EXECUTE FUNCTION public.update_inventory_stock();

-- =====================================================
-- INITIAL DATA / SEED
-- =====================================================

-- Insert default admin user (will be linked to first signup)
-- Note: User creation happens through Supabase Auth, this just sets up the profile

-- Default catalogs
INSERT INTO public.catalogs (catalog_name, catalog_type, description, display_order) VALUES
    ('Premium Laminates', 'laminates', 'High-quality decorative laminates from leading brands', 1),
    ('Plywood Collection', 'plywood', 'Commercial and premium plywood options', 2),
    ('Hardware & Fittings', 'hardware', 'Door handles, hinges, channels, and accessories', 3),
    ('Veneers', 'veneer', 'Natural wood veneers', 4),
    ('Finishes & Polish', 'finishes', 'PU polish, melamine, and other finishes', 5);

-- =====================================================
-- Storage Buckets (to be created in Supabase Dashboard)
-- =====================================================

/*
Create these buckets in Supabase Storage:
1. user-avatars - For user profile pictures
2. project-photos - For project progress photos
3. measurement-photos - For site measurement images
4. catalog-images - For catalog item images
5. documents - For PDFs, agreements, invoices
6. quotations - For generated quotation PDFs
7. invoices - For invoice PDFs
8. receipts - For payment receipts

Set appropriate RLS policies for each bucket.
*/

-- =====================================================
-- END OF MIGRATION
-- =====================================================
