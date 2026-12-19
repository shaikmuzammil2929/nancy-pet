-- ============================================================================
-- Nancy Pet Grooming - Safe Idempotent Seed Migration
-- Migration 003: Preserves and migrates all existing website content & images
-- ============================================================================

-- 1. site_settings (business, banners, about, doorstep)
INSERT INTO public.site_settings (key, value, description)
VALUES
  (
    'business',
    '{
      "name": "Nancy Pet Grooming",
      "tagline": "CLEAN PET • HAPPY PET • HEALTHY PET",
      "phone": "9177661059",
      "whatsappNumber": "919177661059",
      "email": "care@nancypetgrooming.in",
      "address": "Shop 12, Green Park Avenue, Main Road, Hyderabad, Telangana 500032",
      "workingHours": "Mon – Sun: 9:00 AM – 8:30 PM",
      "mapEmbedUrl": "https://www.google.com/maps?q=Hyderabad,+Telangana&output=embed",
      "instagramUrl": "https://instagram.com",
      "facebookUrl": "https://facebook.com",
      "youtubeUrl": "https://youtube.com"
    }'::jsonb,
    'Core business contact & social settings'
  ),
  (
    'banners',
    '{
      "heroEyebrow": "Professional",
      "heroTitle": "Pet Grooming\n& Spa Care",
      "heroSubtitle": "Bath • Groom • Style • Health Care",
      "heroImage": "/images/hero-bg.png",
      "packageTitle": "Pet Spa &\nGrooming Packages",
      "packagePrice": "₹2999",
      "packageBgImage": "/images/package-grand-bg.png",
      "packageDogImage": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85",
      "doorstepTitle": "Doorstep Pet Grooming at Your Home",
      "doorstepSubtitle": "Certified groomers come to your doorstep with sanitized equipment for stress-free dog & cat grooming."
    }'::jsonb,
    'Hero, Package and Doorstep banners'
  ),
  (
    'about',
    '{
      "heading": "Loving Care. Salon Hygiene. Happy Pets.",
      "subheading": "About Nancy Pet Grooming",
      "intro": "Nancy Pet Grooming offers safe, hygienic and professional grooming services to keep your pets clean, healthy and happy. With a passion for animal care and gentle handling, we treat every dog and cat like royalty.",
      "vision": "To become the most trusted and loving pet grooming brand, making stress-free, hygienic, and salon-grade pet care accessible at our centre and right at your doorstep.",
      "mission": "Delivering compassionate, breed-appropriate grooming using skin-safe products, sanitized tools, and certified groomers who prioritize your pet''s comfort above all.",
      "expertise": "Our certified pet stylists are trained in canine and feline coat care, breed-standard haircuts, gentle handling of anxious or senior pets, and early skin/ear hygiene checks.",
      "teamInfo": "Led by passionate animal lovers and experienced pet groomers, our team ensures calm one-on-one attention with zero rushed sessions.",
      "hygieneStandards": "Every clipper blade, comb, scissor, and towel is sanitized and UV-sterilized between appointments. Fresh water and clean mats are used for every pet.",
      "productsAndEquipment": "We exclusively use pH-balanced, paraben-free, oatmeal & aloe-based pet shampoos, organic paw balms, and low-noise velocity dryers.",
      "whyChooseUs": [
        {"title": "Certified & Gentle Groomers", "desc": "Trained professionals who handle anxious, playful, and senior pets with patience and love."},
        {"title": "100% Sanitized & Hygienic", "desc": "Hospital-grade tool sterilization and fresh towels for every single grooming session."},
        {"title": "Doorstep & Salon Convenience", "desc": "Visit our calm grooming centre or invite our mobile groomers straight to your home."},
        {"title": "Transparent WhatsApp Enquiries", "desc": "Instant communication, honest pricing, and ₹2,999/month complete care packages."}
      ],
      "image": "/images/hero-bg.png",
      "ctaText": "Enquire on WhatsApp"
    }'::jsonb,
    'About Us page content'
  ),
  (
    'doorstep',
    '{
      "heading": "Doorstep Pet Grooming Services",
      "intro": "Skip the travel stress and traffic! Nancy Pet Grooming brings a complete, hygienic pet spa experience straight to your living room or balcony.",
      "chargesNote": "Doorstep grooming starts at ₹1,499 per session (or cover all 4 weeks with our ₹2,999/Month package). Final quote depends on breed & coat size.",
      "bannerImage": "/images/hero-bg.png",
      "ctaText": "Enquire Doorstep on WhatsApp"
    }'::jsonb,
    'Doorstep Services intro & pricing'
  )
ON CONFLICT (key) DO NOTHING;

-- 2. pages
INSERT INTO public.pages (slug, title, subtitle, is_published)
VALUES
  ('home', 'Home', 'Professional Pet Grooming & Spa Care', TRUE),
  ('services', 'Services', 'Complete Pet Grooming Services Menu', TRUE),
  ('doorstep-services', 'Doorstep Services', 'Royal Home Pet Spa at Your Doorstep', TRUE),
  ('packages', 'Monthly Packages', '₹2,999 / Month Complete Care', TRUE),
  ('gallery', 'Gallery', 'Pet Grooming Transformations & Studio Photos', TRUE),
  ('about', 'About Us', 'Loving Care, Salon Hygiene & Happy Pets', TRUE),
  ('contact', 'Contact Us', 'Direct WhatsApp & Phone Enquiries', TRUE),
  ('privacy-policy', 'Privacy Policy', 'How we protect your personal information', TRUE),
  ('terms', 'Terms & Conditions', 'Service guidelines and safety terms', TRUE)
ON CONFLICT (slug) DO NOTHING;

-- 3. service_categories
INSERT INTO public.service_categories (slug, label, description, price, service_slug, display_order, is_active)
VALUES
  ('dog', 'Dog Grooming', 'Complete dog grooming services including breed-specific coat styling, de-shedding, bath, and ear care.', '₹1,499', 'dog-grooming', 1, TRUE),
  ('cat', 'Cat Grooming', 'Gentle grooming and hygiene care tailored for cats in a calm, stress-free environment.', '₹1,299', 'cat-grooming', 2, TRUE),
  ('bath', 'Bath & Spa', 'Premium wash and conditioning with pet-safe herbal shampoo, blow dry, and relaxing massage.', '₹399', 'spa-bath', 3, TRUE),
  ('hair', 'Hair Trimming', 'Professional pet hair styling, scissor finish, face trim, and neat hygiene shaping.', '₹599', 'haircut-styling', 4, TRUE),
  ('nail', 'Nail Clipping', 'Safe nail trimming and smooth filing with organic paw cream hydration.', '₹399', 'nail-clipping', 5, TRUE)
ON CONFLICT (slug) DO NOTHING;

-- 4. All 14 Existing Services
INSERT INTO public.services (slug, title, short_title, category, pet_type, short_description, full_description, price, duration, image_url, fallback_image_url, icon_type, featured_in_grid, grid_order, display_order, is_active)
VALUES
  ('spa-bath', 'Bath & Spa', 'Bath & Spa', 'Spa', 'Dog & Cat', 'Premium wash and conditioning', 'Warm aromatherapy bubble bath with organic oat shampoo, gentle towel wrap, fluff blow-dry, and relaxing massage.', '₹399', '45 Mins', 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85', 'bath', TRUE, 1, 1, TRUE),
  ('haircut-styling', 'Haircut & Styling', 'Haircut & Styling', 'Dog', 'Dog & Cat', 'Professional pet hair styling', 'Breed-specific precision scissor trim, full coat shaping, de-matting, and adorable bow finishing.', '₹599', '60 Mins', 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=900&q=85', 'scissors', TRUE, 2, 2, TRUE),
  ('nail-clipping', 'Nail Clipping', 'Nail Trimming', 'Hygiene', 'Dog & Cat', 'Nail trimming and filing', 'Safe, stress-free nail clipping with professional pet clippers, smooth filing, and soothing paw balm.', '₹399', '20 Mins', 'https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85', 'nail', TRUE, 3, 3, TRUE),
  ('teeth-cleaning', 'Teeth Cleaning', 'Teeth Cleaning', 'Hygiene', 'Dog & Cat', 'Oral hygiene and mouth spray', 'Gentle enzymatic teeth brushing, tartar removal, fresh mint breath care, and gum wellness check.', '₹599', '25 Mins', 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85', 'teeth', TRUE, 4, 4, TRUE),
  ('dog-grooming', 'Dog Grooming', 'Dog Grooming', 'Dog', 'Dog', 'Complete dog grooming services', 'End-to-end grooming for all dog breeds: spa bath, blow dry, brushing, haircut, nail clipping, ear & eye cleaning, and paw balm.', '₹1,499', '90 Mins', 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85', NULL, NULL, FALSE, 99, 5, TRUE),
  ('cat-grooming', 'Cat Grooming', 'Cat Grooming', 'Cat', 'Cat', 'Gentle grooming and hygiene care', 'Low-stress feline grooming with quiet dryers, gentle mat removal, coat conditioning, nail trim, and sanitary hygiene.', '₹1,299', '60 Mins', 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85', NULL, NULL, FALSE, 99, 6, TRUE),
  ('ear-cleaning', 'Ear Cleaning', 'Ear Cleaning', 'Hygiene', 'Dog & Cat', 'Gentle ear cleaning', 'Soothing vet-approved ear cleanser wipe to remove wax, dirt, and odor while preventing infections.', '₹299', '15 Mins', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85', NULL, NULL, FALSE, 99, 7, TRUE),
  ('eye-cleaning', 'Eye Cleaning', 'Eye Cleaning', 'Hygiene', 'Dog & Cat', 'Eye area hygiene care', 'Tear-stain removal and gentle eye-contour hygiene wipe using mild botanical solutions.', '₹299', '15 Mins', 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=900&q=85', NULL, NULL, FALSE, 99, 8, TRUE),
  ('paw-care', 'Paw Care', 'Paw Care', 'Hygiene', 'Dog & Cat', 'Paw cream and under-paw cleaning', 'Deep under-paw fur trimming, gentle pad wash, and nourishing organic shea-butter paw cream massage.', '₹349', '20 Mins', 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=85', NULL, NULL, FALSE, 99, 9, TRUE),
  ('brushing-combing', 'Brushing & Combing', 'Brushing & Combing', 'Spa', 'Dog & Cat', 'Coat maintenance', 'Thorough de-shedding, undercoat brushing, and knot detangling to keep your pet''s coat silky and mat-free.', '₹499', '30 Mins', 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85', NULL, NULL, FALSE, 99, 10, TRUE),
  ('full-body-dry', 'Full Body Dry', 'Full Body Dry', 'Spa', 'Dog & Cat', 'Professional pet drying', 'Temperature-controlled, low-noise velocity drying and fluffing for a soft, moisture-free coat.', '₹449', '25 Mins', 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=900&q=85', NULL, NULL, FALSE, 99, 11, TRUE),
  ('sanitary-trim', 'Sanitary Trim', 'Sanitary Trim', 'Hygiene', 'Dog & Cat', 'Hygiene-related hair trimming', 'Careful, hygienic trimming around sensitive areas, belly, and paws to keep your pet clean every day.', '₹399', '20 Mins', 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=85', NULL, NULL, FALSE, 99, 12, TRUE),
  ('full-grooming', 'Full Grooming', 'Full Grooming', 'Dog', 'Dog & Cat', 'Complete pet grooming care', 'Our signature head-to-tail grooming experience: Spa bath, conditioner, full body dry, breed haircut, nail & ear care, teeth & paw treatment, perfume & serum.', '₹1,699', '105 Mins', 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=900&q=85', NULL, NULL, FALSE, 99, 13, TRUE),
  ('doorstep-grooming', 'Doorstep Grooming', 'Doorstep Grooming', 'Doorstep', 'Dog & Cat', 'Grooming at the customer''s home', 'Full salon-quality grooming right inside your home. Ideal for anxious pets, puppies, senior dogs, and indoor cats.', '₹1,499', '75 Mins', 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=900&q=85', NULL, NULL, FALSE, 99, 14, TRUE)
ON CONFLICT (slug) DO NOTHING;

-- 5. Monthly Package ₹2,999
INSERT INTO public.packages (slug, brand_title, title, price, period, tagline, description, sessions_count, image_url, cta_text, is_available, display_order)
VALUES (
  'monthly-2999',
  'NANCY PET GROOMING',
  'Monthly Complete Care Package',
  '₹2,999',
  '/ Month',
  'Complete care. Every month.',
  'Four complete weekly grooming sessions every month — alternating between our full Spa Bath and our Best Hygiene Service so your pet stays spotless, healthy, and fresh all month long.',
  4,
  '/images/package-grand-bg.png',
  'Enquire on WhatsApp',
  TRUE,
  1
)
ON CONFLICT (slug) DO NOTHING;

-- Package Features for monthly-2999
INSERT INTO public.package_features (package_id, group_title, group_subtitle, feature_text, display_order)
SELECT p.id, v.group_title, v.group_subtitle, v.feature_text, v.display_order
FROM public.packages p
CROSS JOIN (
  VALUES
    ('1st & 3rd Week', 'Spa Bath', 'Premium wash', 1),
    ('1st & 3rd Week', 'Spa Bath', 'Conditioner', 2),
    ('1st & 3rd Week', 'Spa Bath', 'Full body dry', 3),
    ('1st & 3rd Week', 'Spa Bath', 'Teeth cleaning', 4),
    ('1st & 3rd Week', 'Spa Bath', 'Mouth spray', 5),
    ('1st & 3rd Week', 'Spa Bath', 'Brushing & combing', 6),
    ('1st & 3rd Week', 'Spa Bath', 'Nail clipping', 7),
    ('1st & 3rd Week', 'Spa Bath', 'Ear cleaning', 8),
    ('1st & 3rd Week', 'Spa Bath', 'Eye cleaning', 9),
    ('1st & 3rd Week', 'Spa Bath', 'Paw cream', 10),
    ('1st & 3rd Week', 'Spa Bath', 'Perfume', 11),
    ('1st & 3rd Week', 'Spa Bath', 'Serum', 12),
    ('2nd & 4th Week', 'Best Service', 'All spa bath services', 13),
    ('2nd & 4th Week', 'Best Service', 'Sanitary trim', 14),
    ('2nd & 4th Week', 'Best Service', 'Nail filing', 15),
    ('2nd & 4th Week', 'Best Service', 'Under-paw cleaning', 16),
    ('2nd & 4th Week', 'Best Service', 'Hygiene area cleaning', 17)
) AS v(group_title, group_subtitle, feature_text, display_order)
WHERE p.slug = 'monthly-2999'
  AND NOT EXISTS (SELECT 1 FROM public.package_features pf WHERE pf.package_id = p.id);

-- 6. All 9 Existing Gallery Items
INSERT INTO public.gallery_items (title, category, media_type, url, before_url, after_url, caption, is_featured, is_published, display_order)
SELECT v.title, v.category, v.media_type, v.url, v.before_url, v.after_url, v.caption, v.is_featured, TRUE, v.display_order
FROM (
  VALUES
    ('Shih Tzu Royal Trim', 'Haircut & Styling', 'image', 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=900&q=85', NULL, NULL, 'Teddy bear face trim & bow finish', TRUE, 1),
    ('Golden Retriever Spa Transformation', 'Before & After', 'image', 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85', 'From muddy coat to silky golden shine', TRUE, 2),
    ('Shih Tzu Teddy Bear Makeover', 'Before & After', 'image', 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=900&q=85', 'Full de-matting, scissor trim & bow styling', TRUE, 3),
    ('Poodle Fluffy Spa & Styling', 'Before & After', 'image', 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=85', 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85', 'Deep conditioning bath & round puff finish', TRUE, 4),
    ('Ragdoll Cat Gentle Grooming', 'Dogs & Cats', 'image', 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85', NULL, NULL, 'Stress-free feline de-shedding & bath', FALSE, 5),
    ('Toy Poodle Show Styling', 'Haircut & Styling', 'image', 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85', NULL, NULL, 'Precision scissor styling for Poodles', FALSE, 6),
    ('Nancy Hygiene & Spa Studio', 'Grooming Centre', 'image', 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=85', NULL, NULL, 'Our calm, sanitized grooming studio', FALSE, 7),
    ('Happy Customer Pet — Bruno', 'Customer Pets', 'image', 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85', NULL, NULL, 'Bruno after his 2nd week Best Service session', FALSE, 8),
    ('Bubble Bath & Blow Dry Reel', 'Videos', 'video', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85', NULL, NULL, 'Watch how gentle our 1st & 3rd week Spa Bath is!', FALSE, 9)
) AS v(title, category, media_type, url, before_url, after_url, caption, is_featured, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.gallery_items g WHERE g.title = v.title);

-- 7. Testimonials
INSERT INTO public.testimonials (customer_name, pet_name, pet_breed, review_text, rating, related_service, display_order, is_published)
SELECT v.customer_name, v.pet_name, v.pet_breed, v.review_text, v.rating, v.related_service, v.display_order, TRUE
FROM (
  VALUES
    ('Ananya Sharma', 'Coco', 'Shih Tzu', 'Nancy Pet Grooming is our absolute favorite! The ₹2,999 monthly package keeps Coco spotless all month, and the groomers are so patient.', 5, 'Monthly Package ₹2,999', 1),
    ('Rahul Verma', 'Max', 'Golden Retriever', 'Booked their doorstep grooming via WhatsApp. They arrived on time, cleaned up everything, and Max smelled amazing for weeks!', 5, 'Doorstep Grooming', 2),
    ('Priya Nair', 'Milo', 'Persian Cat', 'Milo usually hates grooming, but their gentle cat grooming service at home was completely stress-free. Highly recommended!', 5, 'Cat Grooming', 3)
) AS v(customer_name, pet_name, pet_breed, review_text, rating, related_service, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.testimonials t WHERE t.customer_name = v.customer_name);

-- 8. Doorstep Services, Benefits, Steps, Coverage Areas, FAQs
INSERT INTO public.doorstep_services (title, pet_type, description, display_order)
SELECT v.title, v.pet_type, v.description, v.display_order
FROM (
  VALUES
    ('Dog Grooming at Home', 'Dog', 'Complete salon-style dog grooming in your home', 1),
    ('Cat Grooming at Home', 'Cat', 'Gentle, low-stress cat grooming at home', 2),
    ('Spa Bath & Conditioning', 'Dog & Cat', 'Warm herbal bath and conditioning', 3),
    ('Haircut & Styling', 'Dog & Cat', 'Breed-specific styling and coat trim', 4),
    ('Nail Clipping & Filing', 'Dog & Cat', 'Safe nail clipping and paw care', 5),
    ('Ear & Eye Cleaning', 'Dog & Cat', 'Gentle hygiene cleaning for ears and eyes', 6),
    ('Teeth Cleaning & Mouth Spray', 'Dog & Cat', 'Oral hygiene and fresh breath care', 7),
    ('Paw Cream & Under-Paw Cleaning', 'Dog & Cat', 'Pad trim and organic balm massage', 8),
    ('Sanitary Trim & Hygiene Care', 'Dog & Cat', 'Clean sanitary area trimming', 9)
) AS v(title, pet_type, description, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.doorstep_services);

INSERT INTO public.doorstep_benefits (title, description, display_order)
SELECT v.title, v.description, v.display_order
FROM (
  VALUES
    ('Zero Travel Stress', 'No car sickness or cage anxiety—your pet stays relaxed in their familiar home environment.', 1),
    ('One-on-One Attention', 'Your pet receives undivided focus from our groomer without distractions from other animals.', 2),
    ('Hygienic & Mess-Free', 'We bring portable mats, sanitized tools, towels, and clean up thoroughly after grooming.', 3),
    ('Safe for Cats & Senior Pets', 'Ideal for indoor cats, unvaccinated puppies, and senior dogs who prefer staying home.', 4)
) AS v(title, description, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.doorstep_benefits);

INSERT INTO public.booking_steps (step_number, title, description, display_order)
SELECT v.step_number, v.title, v.description, v.display_order
FROM (
  VALUES
    ('01', 'WhatsApp or Call Us', 'Message us on WhatsApp or call 9177661059 with your pet''s breed, age, and location.', 1),
    ('02', 'Confirm Time Slot', 'Pick a convenient morning, afternoon, or evening slot that fits your schedule.', 2),
    ('03', 'Groomer Arrives Equipped', 'Our certified groomer arrives with sanitized clippers, organic shampoos, dryers, and towels.', 3),
    ('04', 'Clean & Happy Pet', 'Enjoy a freshly bathed, trimmed, and scented pet without stepping outside your door.', 4)
) AS v(step_number, title, description, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.booking_steps);

INSERT INTO public.coverage_areas (area_name, display_order)
SELECT v.area_name, v.display_order
FROM (
  VALUES
    ('Banjara Hills & Jubilee Hills', 1),
    ('Madhapur, Gachibowli & Kondapur', 2),
    ('Kukatpally & Miyapur', 3),
    ('Secunderabad & Begumpet', 4),
    ('LB Nagar & Uppal', 5),
    ('All surrounding city neighborhoods', 6)
) AS v(area_name, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.coverage_areas);

INSERT INTO public.faqs (page_slug, question, answer, display_order)
SELECT 'doorstep-services', v.question, v.answer, v.display_order
FROM (
  VALUES
    ('What do I need to provide at home for doorstep grooming?', 'Just access to a water tap/bathroom or balcony area and a standard electrical plug point for our low-noise dryer. We bring everything else!', 1),
    ('Do you groom cats at home?', 'Yes! Home grooming is actually the best and least stressful way to groom indoor cats.', 2),
    ('How do you ensure cleanliness after the session?', 'We use protective grooming sheets and hair catchers, and our groomer sweeps and cleans the workspace before leaving.', 3),
    ('How can I enquire or schedule a doorstep visit?', 'Simply click the WhatsApp or Call Now button (9177661059) to confirm your slot directly with our team.', 4)
) AS v(question, answer, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.faqs);

-- 9. Navigation Items
INSERT INTO public.navigation_items (label, href, icon_name, location, display_order, is_active)
SELECT v.label, v.href, v.icon_name, v.location, v.display_order, TRUE
FROM (
  VALUES
    ('Home', '/', 'Home', 'header', 1),
    ('Services', '/services', 'PawPrint', 'header', 2),
    ('Doorstep Services', '/doorstep-services', 'Truck', 'header', 3),
    ('Monthly Packages', '/packages', 'Package', 'header', 4),
    ('Gallery', '/gallery', 'ImageIcon', 'header', 5),
    ('About Us', '/about', 'Info', 'header', 6),
    ('Contact Us', '/contact', 'Phone', 'header', 7),
    ('Home', '/', 'Home', 'mobile_bottom', 1),
    ('Packages', '/packages', 'Package', 'mobile_bottom', 2),
    ('Services', '/services', 'PawPrint', 'mobile_bottom', 3),
    ('Doorstep', '/doorstep-services', 'Truck', 'mobile_bottom', 4),
    ('Contact', '/contact', 'Phone', 'mobile_bottom', 5)
) AS v(label, href, icon_name, location, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.navigation_items);

-- 10. Footer Settings
INSERT INTO public.footer_settings (description, logo_url, copyright_text, privacy_url, terms_url, quick_links)
SELECT
  'Safe, hygienic, and loving pet grooming at our studio and at your doorstep. Clean Pet • Happy Pet • Healthy Pet.',
  '/images/logo.png',
  '© 2026 Nancy Pet Grooming. All rights reserved.',
  '/privacy-policy',
  '/terms',
  '[{"label":"Home","href":"/"},{"label":"Services","href":"/services"},{"label":"Doorstep Services","href":"/doorstep-services"},{"label":"Monthly Packages","href":"/packages"},{"label":"Gallery","href":"/gallery"},{"label":"About Us","href":"/about"},{"label":"Contact Us","href":"/contact"}]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM public.footer_settings);

-- 11. SEO Metadata
INSERT INTO public.seo_metadata (page_slug, seo_title, meta_description, keywords)
VALUES
  ('home', 'Nancy Pet Grooming | Professional Pet Spa & Doorstep Grooming', 'Professional dog & cat grooming, spa baths, haircut & styling, doorstep pet grooming, and ₹2,999/month complete care packages. Call or WhatsApp 9177661059.', 'Nancy Pet Grooming, Pet Grooming, Dog Grooming, Cat Grooming, Doorstep Pet Grooming'),
  ('services', 'Pet Grooming Services | Nancy Pet Grooming', 'Explore 14+ hygienic pet grooming services including Bath & Spa, Haircut & Styling, Nail Clipping, Teeth Cleaning, and Doorstep Grooming.', 'Pet Grooming Services, Spa Bath, Pet Haircut, Nail Clipping'),
  ('doorstep-services', 'Doorstep Pet Grooming at Home | Nancy Pet Grooming', 'Stress-free dog and cat grooming at your doorstep with sanitized equipment.', 'Doorstep Pet Grooming, Mobile Pet Grooming, Home Dog Grooming'),
  ('packages', 'Monthly Pet Grooming Package ₹2,999 | Nancy Pet Grooming', 'Complete monthly pet care package at ₹2,999/month with 4 weekly grooming sessions.', 'Monthly Pet Grooming Package, Pet Spa Package'),
  ('gallery', 'Pet Grooming Gallery | Nancy Pet Grooming', 'Before & after pet transformations, styling photos, and studio gallery.', 'Pet Grooming Gallery, Before and After Dog Grooming'),
  ('about', 'About Us | Nancy Pet Grooming', 'Learn about our certified pet groomers, hygiene standards, vision, and mission.', 'About Nancy Pet Grooming, Pet Grooming Experts'),
  ('contact', 'Contact Us | Nancy Pet Grooming (9177661059)', 'Contact Nancy Pet Grooming via WhatsApp or call 9177661059.', 'Contact Nancy Pet Grooming, Pet Salon Phone Number')
ON CONFLICT (page_slug) DO NOTHING;
