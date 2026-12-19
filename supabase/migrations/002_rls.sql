-- ============================================================================
-- Nancy Pet Grooming - Row Level Security (RLS) Policies
-- Migration 002: Secure Role-Based Access Control
-- ============================================================================

-- Grant schema & table access to anon and authenticated roles (RLS enforces row security)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT INSERT ON public.enquiries TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;

-- Helper function: verifies authenticated user is an active administrator
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1
    FROM public.admin_profiles
    WHERE id = auth.uid()
      AND is_active = TRUE
      AND role IN ('super_admin', 'admin', 'editor')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- Enable RLS on all 21 tables
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.package_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.doorstep_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.doorstep_benefits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coverage_areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.navigation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.footer_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seo_metadata ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- 1. admin_profiles: users can read own profile without recursion; admins manage writes
DROP POLICY IF EXISTS "Admins read own or all profiles" ON public.admin_profiles;
CREATE POLICY "Admins read own or all profiles" ON public.admin_profiles
  FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Super admins manage profiles" ON public.admin_profiles;
DROP POLICY IF EXISTS "Super admins insert profiles" ON public.admin_profiles;
CREATE POLICY "Super admins insert profiles" ON public.admin_profiles
  FOR INSERT WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Super admins update profiles" ON public.admin_profiles;
CREATE POLICY "Super admins update profiles" ON public.admin_profiles
  FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Super admins delete profiles" ON public.admin_profiles;
CREATE POLICY "Super admins delete profiles" ON public.admin_profiles
  FOR DELETE USING (public.is_admin());

-- 2. Public read policies for published website content
DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
CREATE POLICY "Public read site_settings" ON public.site_settings FOR SELECT USING (TRUE);

DROP POLICY IF EXISTS "Public read published pages" ON public.pages;
CREATE POLICY "Public read published pages" ON public.pages FOR SELECT USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Public read published page_sections" ON public.page_sections;
CREATE POLICY "Public read published page_sections" ON public.page_sections FOR SELECT USING ((is_published = TRUE AND is_draft = FALSE) OR public.is_admin());

DROP POLICY IF EXISTS "Public read active service_categories" ON public.service_categories;
CREATE POLICY "Public read active service_categories" ON public.service_categories FOR SELECT USING (is_active = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Public read active services" ON public.services;
CREATE POLICY "Public read active services" ON public.services FOR SELECT USING (is_active = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Public read available packages" ON public.packages;
CREATE POLICY "Public read available packages" ON public.packages FOR SELECT USING (is_available = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Public read package_features" ON public.package_features;
CREATE POLICY "Public read package_features" ON public.package_features FOR SELECT USING (TRUE);

DROP POLICY IF EXISTS "Public read published gallery" ON public.gallery_items;
CREATE POLICY "Public read published gallery" ON public.gallery_items FOR SELECT USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Public read media_assets" ON public.media_assets;
CREATE POLICY "Public read media_assets" ON public.media_assets FOR SELECT USING (TRUE);

DROP POLICY IF EXISTS "Public read published testimonials" ON public.testimonials;
CREATE POLICY "Public read published testimonials" ON public.testimonials FOR SELECT USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Public read doorstep_services" ON public.doorstep_services;
CREATE POLICY "Public read doorstep_services" ON public.doorstep_services FOR SELECT USING (is_active = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Public read doorstep_benefits" ON public.doorstep_benefits;
CREATE POLICY "Public read doorstep_benefits" ON public.doorstep_benefits FOR SELECT USING (is_active = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Public read booking_steps" ON public.booking_steps;
CREATE POLICY "Public read booking_steps" ON public.booking_steps FOR SELECT USING (is_active = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Public read coverage_areas" ON public.coverage_areas;
CREATE POLICY "Public read coverage_areas" ON public.coverage_areas FOR SELECT USING (is_active = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Public read faqs" ON public.faqs;
CREATE POLICY "Public read faqs" ON public.faqs FOR SELECT USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Public read navigation_items" ON public.navigation_items;
CREATE POLICY "Public read navigation_items" ON public.navigation_items FOR SELECT USING (is_active = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Public read footer_settings" ON public.footer_settings;
CREATE POLICY "Public read footer_settings" ON public.footer_settings FOR SELECT USING (TRUE);

DROP POLICY IF EXISTS "Public read seo_metadata" ON public.seo_metadata;
CREATE POLICY "Public read seo_metadata" ON public.seo_metadata FOR SELECT USING (TRUE);

-- 3. Enquiries: Public can INSERT validated enquiries; ONLY Admins can SELECT/UPDATE/DELETE
DROP POLICY IF EXISTS "Public submit enquiry" ON public.enquiries;
CREATE POLICY "Public submit enquiry" ON public.enquiries
  FOR INSERT WITH CHECK (
    char_length(trim(customer_name)) >= 2
    AND char_length(trim(mobile_number)) >= 8
  );

DROP POLICY IF EXISTS "Admins manage enquiries" ON public.enquiries;
CREATE POLICY "Admins manage enquiries" ON public.enquiries
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 4. Activity Logs: Admins only
DROP POLICY IF EXISTS "Admins manage activity_logs" ON public.activity_logs;
CREATE POLICY "Admins manage activity_logs" ON public.activity_logs
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 5. Admin full write policies on all CMS tables
DO $$
DECLARE
  cms_tbl TEXT;
BEGIN
  FOREACH cms_tbl IN ARRAY ARRAY[
    'site_settings', 'pages', 'page_sections', 'service_categories',
    'services', 'packages', 'package_features', 'gallery_items',
    'media_assets', 'testimonials', 'doorstep_services', 'doorstep_benefits',
    'booking_steps', 'coverage_areas', 'faqs', 'navigation_items',
    'footer_settings', 'seo_metadata'
  ]
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS "Admins manage %I" ON public.%I;', cms_tbl, cms_tbl);
    EXECUTE format('CREATE POLICY "Admins manage %I" ON public.%I FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());', cms_tbl, cms_tbl);
  END LOOP;
END $$;
