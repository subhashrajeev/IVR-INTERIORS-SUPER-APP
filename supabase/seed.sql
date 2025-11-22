-- =====================================================
-- IVR INTERIORS - Seed Data for Demo/Testing
-- =====================================================

-- NOTE: This assumes you have created a user through Supabase Auth
-- Replace 'YOUR_USER_ID' with actual UUID from auth.users after first signup

-- =====================================================
-- Sample Users (profiles only, auth happens via Supabase Auth)
-- =====================================================

-- Insert sample user profiles (link to auth.users after signup)
-- For demo, you'll need to sign up first, then update these IDs

-- =====================================================
-- Sample Vendors
-- =====================================================

INSERT INTO public.vendors (vendor_code, vendor_name, contact_person, phone, email, vendor_type, categories, is_active) VALUES
('VEN001', 'Century Ply Distributors', 'Rajesh Kumar', '+91-9876543210', 'rajesh@centuryply.com', 'distributor', ARRAY['Plywood', 'Laminates'], true),
('VEN002', 'Greenply Suppliers', 'Amit Shah', '+91-9876543211', 'amit@greenply.com', 'manufacturer', ARRAY['Plywood', 'Veneers'], true),
('VEN003', 'Hettich Hardware Co.', 'Priya Sharma', '+91-9876543212', 'priya@hettich.com', 'distributor', ARRAY['Hardware'], true),
('VEN004', 'Merino Laminates Hub', 'Suresh Patel', '+91-9876543213', 'suresh@merino.com', 'distributor', ARRAY['Laminates'], true),
('VEN005', 'Local Hardware Store', 'Ramesh', '+91-9876543214', 'ramesh@hardware.com', 'retailer', ARRAY['Hardware', 'Tools'], true);

-- =====================================================
-- Sample Inventory Items
-- =====================================================

INSERT INTO public.inventory_items (item_code, item_name, category, subcategory, brand, unit, cost_price, selling_price, current_stock, min_stock_level) VALUES
-- Plywood
('PLY001', '18mm Commercial Plywood', 'Plywood', 'Commercial', 'Century', 'sheet', 1200.00, 1500.00, 50, 10),
('PLY002', '12mm BWP Plywood', 'Plywood', 'BWP', 'Greenply', 'sheet', 1400.00, 1750.00, 30, 8),
('PLY003', '6mm Flexi Plywood', 'Plywood', 'Flexible', 'Century', 'sheet', 800.00, 1000.00, 25, 5),

-- Laminates
('LAM001', '1mm Glossy Laminate - White', 'Laminate', 'Glossy', 'Merino', 'sheet', 600.00, 750.00, 100, 20),
('LAM002', '1mm Matt Laminate - Oak', 'Laminate', 'Matt', 'Merino', 'sheet', 650.00, 800.00, 80, 15),
('LAM003', '0.8mm Laminate - Walnut', 'Laminate', 'Standard', 'Merino', 'sheet', 550.00, 700.00, 90, 15),

-- Hardware
('HW001', 'Soft Close Hinges (Set of 2)', 'Hardware', 'Hinges', 'Hettich', 'set', 150.00, 200.00, 200, 50),
('HW002', 'Drawer Channel 18"', 'Hardware', 'Channels', 'Hettich', 'pair', 250.00, 320.00, 150, 30),
('HW003', 'Cabinet Handle - SS', 'Hardware', 'Handles', 'Generic', 'piece', 80.00, 120.00, 300, 50),
('HW004', 'Door Locks', 'Hardware', 'Locks', 'Godrej', 'piece', 350.00, 450.00, 50, 10),

-- Finishes
('FIN001', 'PU Polish - Transparent', 'Finish', 'Polish', 'Asian Paints', 'liter', 400.00, 550.00, 40, 10),
('FIN002', 'Melamine Polish', 'Finish', 'Polish', 'Fevicol', 'liter', 300.00, 400.00, 35, 8),

-- Veneers
('VEN101', 'Natural Teak Veneer', 'Veneer', 'Natural', 'Greenply', 'sqft', 120.00, 180.00, 500, 100),
('VEN102', 'Oak Veneer', 'Veneer', 'Natural', 'Greenply', 'sqft', 100.00, 150.00, 400, 80);

-- =====================================================
-- Sample Catalogs and Items
-- =====================================================

-- Get catalog IDs (they were created in migration)
DO $$
DECLARE
    laminate_catalog_id UUID;
    plywood_catalog_id UUID;
    hardware_catalog_id UUID;
BEGIN
    -- Get catalog IDs
    SELECT id INTO laminate_catalog_id FROM public.catalogs WHERE catalog_type = 'laminates' LIMIT 1;
    SELECT id INTO plywood_catalog_id FROM public.catalogs WHERE catalog_type = 'plywood' LIMIT 1;
    SELECT id INTO hardware_catalog_id FROM public.catalogs WHERE catalog_type = 'hardware' LIMIT 1;

    -- Insert laminate catalog items
    INSERT INTO public.catalog_items (catalog_id, item_code, item_name, color, finish, description, is_available, display_order) VALUES
    (laminate_catalog_id, 'MER-GL-001', 'High Gloss White', 'White', 'High Gloss', 'Premium high gloss finish for modern kitchens', true, 1),
    (laminate_catalog_id, 'MER-GL-002', 'High Gloss Black', 'Black', 'High Gloss', 'Elegant black high gloss finish', true, 2),
    (laminate_catalog_id, 'MER-MT-001', 'Matt Walnut', 'Walnut', 'Matt', 'Natural walnut texture with matt finish', true, 3),
    (laminate_catalog_id, 'MER-MT-002', 'Matt Oak', 'Oak', 'Matt', 'Classic oak pattern with matt finish', true, 4),
    (laminate_catalog_id, 'MER-TX-001', 'Textured Teak', 'Teak', 'Textured', '3D textured teak finish', true, 5);

    -- Insert plywood catalog items
    INSERT INTO public.catalog_items (catalog_id, item_code, item_name, thickness, description, is_available, display_order) VALUES
    (plywood_catalog_id, 'CEN-BWP-18', '18mm BWP Grade', '18mm', 'Boiling Water Proof grade for kitchens and bathrooms', true, 1),
    (plywood_catalog_id, 'CEN-BWP-12', '12mm BWP Grade', '12mm', 'Medium thickness BWP plywood', true, 2),
    (plywood_catalog_id, 'CEN-COM-18', '18mm Commercial', '18mm', 'Commercial grade for dry areas', true, 3),
    (plywood_catalog_id, 'GRN-FLX-6', '6mm Flexible Ply', '6mm', 'Flexible plywood for curved designs', true, 4);

    -- Insert hardware catalog items
    INSERT INTO public.catalog_items (catalog_id, item_code, item_name, description, is_available, display_order) VALUES
    (hardware_catalog_id, 'HET-SOFT-01', 'Soft Close Hinges', 'Premium soft close door hinges - Set of 2', true, 1),
    (hardware_catalog_id, 'HET-CH-18', 'Drawer Channel 18"', 'Full extension soft close drawer channel', true, 2),
    (hardware_catalog_id, 'HET-CH-21', 'Drawer Channel 21"', 'Full extension soft close drawer channel', true, 3),
    (hardware_catalog_id, 'HAND-SS-01', 'SS Handle - Modern', 'Stainless steel modern cabinet handle', true, 4),
    (hardware_catalog_id, 'HAND-SS-02', 'SS Handle - Classic', 'Stainless steel classic cabinet handle', true, 5);
END $$;

-- =====================================================
-- Sample Leads
-- =====================================================

-- Note: Replace with actual user IDs after signup
INSERT INTO public.leads (customer_name, phone, email, address, apartment_name, area, city, source, project_type, budget_range, estimated_value, stage, priority) VALUES
('Ramesh Gupta', '+91-9123456701', 'ramesh.gupta@email.com', 'A-501, Skyline Apartments', 'Skyline Apartments', 'Whitefield', 'Bangalore', 'website', 'kitchen', '3-5 Lakhs', 350000, 'qualified', 'high'),
('Priya Mehta', '+91-9123456702', 'priya.mehta@email.com', 'B-302, Green Valley', 'Green Valley', 'Marathahalli', 'Bangalore', 'referral', 'full_home', '10-15 Lakhs', 1200000, 'quoted', 'high'),
('Suresh Kumar', '+91-9123456703', 'suresh.k@email.com', 'C-101, Lake View', 'Lake View', 'HSR Layout', 'Bangalore', 'walk-in', 'wardrobe', '1-2 Lakhs', 150000, 'new', 'medium'),
('Anita Desai', '+91-9123456704', 'anita.desai@email.com', 'D-205, Palm Residency', 'Palm Residency', 'Koramangala', 'Bangalore', 'social_media', 'kitchen', '4-6 Lakhs', 450000, 'contacted', 'high'),
('Vikram Singh', '+91-9123456705', 'vikram.singh@email.com', 'E-403, Royal Towers', 'Royal Towers', 'Indiranagar', 'Bangalore', 'advertisement', 'office', '8-10 Lakhs', 900000, 'negotiation', 'urgent'),
('Lakshmi Iyer', '+91-9123456706', 'lakshmi.iyer@email.com', 'F-102, Sunrise Homes', 'Sunrise Homes', 'Electronic City', 'Bangalore', 'referral', 'wardrobe', '2-3 Lakhs', 200000, 'new', 'low'),
('Arvind Reddy', '+91-9123456707', 'arvind.r@email.com', 'G-301, Tech Park View', 'Tech Park View', 'Bellandur', 'Bangalore', 'website', 'full_home', '15-20 Lakhs', 1800000, 'qualified', 'high');

-- =====================================================
-- Sample Lead Activities
-- =====================================================

DO $$
DECLARE
    lead1_id UUID;
    lead2_id UUID;
BEGIN
    -- Get some lead IDs
    SELECT id INTO lead1_id FROM public.leads WHERE customer_name = 'Ramesh Gupta' LIMIT 1;
    SELECT id INTO lead2_id FROM public.leads WHERE customer_name = 'Priya Mehta' LIMIT 1;

    IF lead1_id IS NOT NULL THEN
        INSERT INTO public.lead_activities (lead_id, activity_type, title, description) VALUES
        (lead1_id, 'call', 'Initial Call', 'Discussed kitchen requirements. Customer wants modular kitchen with island.'),
        (lead1_id, 'meeting', 'Site Visit', 'Visited site and took measurements. 10x12 ft kitchen area.'),
        (lead1_id, 'note', 'Budget Discussion', 'Customer budget is 3.5 lakhs. Prefers high gloss finish.');
    END IF;

    IF lead2_id IS NOT NULL THEN
        INSERT INTO public.lead_activities (lead_id, activity_type, title, description) VALUES
        (lead2_id, 'email', 'Sent Quotation', 'Sent detailed quotation for 3BHK full interior.'),
        (lead2_id, 'whatsapp', 'WhatsApp Follow-up', 'Customer asked for design modifications.');
    END IF;
END $$;

-- =====================================================
-- Sample Quotations
-- =====================================================

DO $$
DECLARE
    lead1_id UUID;
    quote1_id UUID;
BEGIN
    SELECT id INTO lead1_id FROM public.leads WHERE customer_name = 'Ramesh Gupta' LIMIT 1;

    IF lead1_id IS NOT NULL THEN
        INSERT INTO public.quotations (quotation_number, lead_id, customer_name, customer_phone, customer_email, title, subtotal, tax_percentage, tax_amount, total, status, valid_until)
        VALUES (
            'QUO-2024-001',
            lead1_id,
            'Ramesh Gupta',
            '+91-9123456701',
            'ramesh.gupta@email.com',
            'Modular Kitchen - Skyline Apartments',
            290000,
            18,
            52200,
            342200,
            'sent',
            CURRENT_DATE + INTERVAL '30 days'
        ) RETURNING id INTO quote1_id;

        -- Add quotation items
        INSERT INTO public.quotation_items (quotation_id, category, item_name, description, quantity, unit, rate) VALUES
        (quote1_id, 'Kitchen', 'Base Units', '18mm BWP plywood with laminate finish', 30, 'sqft', 1800),
        (quote1_id, 'Kitchen', 'Wall Units', '18mm BWP plywood with laminate finish', 25, 'sqft', 1600),
        (quote1_id, 'Kitchen', 'Loft Units', '12mm plywood with laminate', 15, 'sqft', 1200),
        (quote1_id, 'Hardware', 'Soft Close Hinges', 'Hettich soft close hinges', 20, 'set', 200),
        (quote1_id, 'Hardware', 'Drawer Channels', 'Hettich full extension channels', 8, 'pair', 320),
        (quote1_id, 'Kitchen', 'Countertop', 'Granite countertop with installation', 35, 'sqft', 2500),
        (quote1_id, 'Kitchen', 'Kitchen Sink', 'SS sink with accessories', 1, 'piece', 8000),
        (quote1_id, 'Labour', 'Installation & Finishing', 'Complete installation and finishing work', 1, 'job', 35000);
    END IF;
END $$;

-- =====================================================
-- Sample Material Prices
-- =====================================================

INSERT INTO public.material_prices (material_name, category, brand, unit, price, market_rate, effective_date) VALUES
('18mm BWP Plywood', 'Plywood', 'Century', 'sheet', 1500, 1600, CURRENT_DATE),
('18mm BWP Plywood', 'Plywood', 'Greenply', 'sheet', 1550, 1650, CURRENT_DATE),
('1mm Laminate', 'Laminate', 'Merino', 'sheet', 750, 800, CURRENT_DATE),
('1mm Laminate', 'Laminate', 'Formica', 'sheet', 850, 900, CURRENT_DATE),
('Soft Close Hinges', 'Hardware', 'Hettich', 'set', 200, 250, CURRENT_DATE),
('Drawer Channel 18"', 'Hardware', 'Hettich', 'pair', 320, 380, CURRENT_DATE),
('Granite - Black Galaxy', 'Countertop', 'Generic', 'sqft', 280, 320, CURRENT_DATE),
('Granite - Kashmir White', 'Countertop', 'Generic', 'sqft', 180, 220, CURRENT_DATE);

-- =====================================================
-- Analytics Snapshot (current)
-- =====================================================

INSERT INTO public.analytics_snapshots (
    snapshot_date,
    total_leads,
    new_leads_today,
    leads_by_stage,
    active_projects,
    revenue_month,
    pending_tasks,
    low_stock_items
) VALUES (
    CURRENT_DATE,
    7,
    2,
    '{"new": 2, "contacted": 1, "qualified": 2, "quoted": 1, "negotiation": 1}',
    0,
    0,
    0,
    3
);

-- =====================================================
-- Sample Stock Movements
-- =====================================================

DO $$
DECLARE
    ply_item_id UUID;
    lam_item_id UUID;
BEGIN
    SELECT id INTO ply_item_id FROM public.inventory_items WHERE item_code = 'PLY001' LIMIT 1;
    SELECT id INTO lam_item_id FROM public.inventory_items WHERE item_code = 'LAM001' LIMIT 1;

    IF ply_item_id IS NOT NULL THEN
        INSERT INTO public.stock_movements (item_id, movement_type, quantity, unit_price, notes) VALUES
        (ply_item_id, 'in', 50, 1200, 'Initial stock purchase');
    END IF;

    IF lam_item_id IS NOT NULL THEN
        INSERT INTO public.stock_movements (item_id, movement_type, quantity, unit_price, notes) VALUES
        (lam_item_id, 'in', 100, 600, 'Initial stock purchase');
    END IF;
END $$;

-- =====================================================
-- Notes
-- =====================================================

/*
After running this seed:

1. Sign up a user via Supabase Auth (email/password)
2. Get the user ID from auth.users table
3. Update lead assignments, created_by fields with actual user ID
4. Upload sample images to storage buckets for catalogs
5. Configure RLS policies if needed for specific user roles

To use this seed:
- In Supabase Dashboard: SQL Editor → Run this file
- Or via CLI: supabase db reset (will run migrations + seed)

For production:
- Remove or modify this seed data
- Set up proper user roles and permissions
- Add real catalog images and product data
*/
