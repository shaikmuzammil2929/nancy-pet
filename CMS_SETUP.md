# Nancy Pet Grooming — Production Supabase & Cloudinary CMS Setup

## 1. Environment Variables
Set the following environment variables in `.env.local` (for local development) and in **Vercel Project Settings → Environment Variables**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://wbhsejupehbluvuttnyx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=na3x887f
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=ml_default

# Optional server-side secrets for signed Cloudinary uploads & asset deletion:
# CLOUDINARY_API_KEY=your_cloudinary_api_key
# CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

## 2. Run Supabase SQL Migrations (In Order)
Open **Supabase Dashboard → SQL Editor** for project `wbhsejupehbluvuttnyx` and run:
1. `supabase/migrations/001_schema.sql` — Creates all 21 tables, indexes, `updated_at` triggers, and enables Supabase Realtime.
2. `supabase/migrations/002_rls.sql` — Enables Row Level Security and creates `is_admin()` role-based policies.
3. `supabase/migrations/003_seed.sql` — Safely migrates all 14 services, 5 categories, ₹2,999/month package & 17 features, 9 gallery items, 3 testimonials, doorstep data, navigation, footer, and SEO metadata.

## 3. Create Your First Administrator Account
1. In **Supabase Dashboard → Authentication → Users**, click **Add user → Create new user** with your admin email and password.
2. Copy the new user's UUID and run in SQL Editor:
```sql
INSERT INTO public.admin_profiles (id, email, full_name, role, is_active)
VALUES ('YOUR_AUTH_USER_UUID', 'admin@nancypetgrooming.in', 'Super Admin', 'super_admin', TRUE);
```
3. Visit `/admin/login` and sign in!

## 4. Admin CMS Routes
- `/admin/login` — Secure Supabase Email/Password Login & Forgot Password
- `/admin/dashboard` — Live Supabase stats, recent enquiries, latest media, activity logs
- `/admin/pages` — Dynamic Page & Section Builder (14 section types, drag-and-drop reorder, draft/publish, preview)
- `/admin/services` — Full CRUD for all 14+ services + Cloudinary image upload
- `/admin/packages` — Monthly package & weekly feature manager
- `/admin/gallery` — Gallery & Before/After pair manager + drag-and-drop reorder
- `/admin/media` — Centralized Cloudinary Media Library
- `/admin/testimonials` — Customer reviews manager
- `/admin/doorstep` — Doorstep services, coverage areas & FAQs
- `/admin/enquiries` — Customer enquiry tracker with status & search
- `/admin/contact` — Phone, WhatsApp, address, hours, maps & social links
- `/admin/navigation` — Header, mobile nav & footer CMS
- `/admin/seo` — Per-page SEO & Open Graph manager
- `/admin/settings` — Promotional banners & About Us editor
- `/admin/users` — Admin roles & access control
