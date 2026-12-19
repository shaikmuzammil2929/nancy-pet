import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { DEFAULT_SITE_DATA } from "@/lib/siteData";

export async function seedMissingDataToSupabase(): Promise<{
  seeded: boolean;
  message: string;
  errors: string[];
}> {
  const supabase = createSupabaseBrowserClient();
  const errors: string[] = [];
  let didSeed = false;

  const track = (label: string, err: { message: string } | null) => {
    if (err) errors.push(`${label}: ${err.message}`);
  };

  const [{ count: srvCount }, { count: pkgCount }, { count: galCount }] =
    await Promise.all([
      supabase.from("services").select("id", { count: "exact", head: true }),
      supabase.from("packages").select("id", { count: "exact", head: true }),
      supabase
        .from("gallery_items")
        .select("id", { count: "exact", head: true }),
    ]);

  // 1. site_settings
  const { count: setCount } = await supabase
    .from("site_settings")
    .select("id", { count: "exact", head: true });
  if (!setCount) {
    const { error } = await supabase.from("site_settings").upsert(
      [
        { key: "business", value: DEFAULT_SITE_DATA.business },
        { key: "banners", value: DEFAULT_SITE_DATA.banners },
        { key: "about", value: DEFAULT_SITE_DATA.about },
        {
          key: "doorstep",
          value: {
            intro: DEFAULT_SITE_DATA.doorstep.intro,
            chargesNote: DEFAULT_SITE_DATA.doorstep.chargesNote,
          },
        },
      ],
      { onConflict: "key" }
    );
    track("site_settings", error);
    if (!error) didSeed = true;
  }

  // 2. pages & seo_metadata
  const { count: pgCount } = await supabase
    .from("pages")
    .select("id", { count: "exact", head: true });
  if (!pgCount) {
    const pagesPayload = [
      { slug: "home", title: "Home", subtitle: "Professional Pet Grooming & Spa Care" },
      { slug: "services", title: "Services", subtitle: "Complete Pet Grooming Services Menu" },
      { slug: "doorstep-services", title: "Doorstep Services", subtitle: "Royal Home Pet Spa at Your Doorstep" },
      { slug: "packages", title: "Monthly Packages", subtitle: "₹2,999 / Month Complete Care" },
      { slug: "gallery", title: "Gallery", subtitle: "Pet Grooming Transformations & Studio Photos" },
      { slug: "about", title: "About Us", subtitle: "Loving Care, Salon Hygiene & Happy Pets" },
      { slug: "contact", title: "Contact Us", subtitle: "Direct WhatsApp & Phone Enquiries" },
      { slug: "privacy-policy", title: "Privacy Policy", subtitle: "How we protect your personal information" },
      { slug: "terms", title: "Terms & Conditions", subtitle: "Service guidelines and safety terms" },
    ];
    const { error: pgErr } = await supabase
      .from("pages")
      .upsert(pagesPayload, { onConflict: "slug" });
    track("pages", pgErr);

    const { error: seoErr } = await supabase.from("seo_metadata").upsert(
      pagesPayload.map((p) => ({
        page_slug: p.slug,
        seo_title: `${p.title} | Nancy Pet Grooming`,
        meta_description: p.subtitle,
        keywords: "Nancy Pet Grooming, Pet Grooming, Dog Grooming, Cat Grooming",
      })),
      { onConflict: "page_slug" }
    );
    track("seo_metadata", seoErr);
    if (!pgErr) didSeed = true;
  }

  // 3. service_categories
  const { count: catCount } = await supabase
    .from("service_categories")
    .select("id", { count: "exact", head: true });
  if (!catCount) {
    const { error } = await supabase.from("service_categories").upsert(
      DEFAULT_SITE_DATA.categories.map((c, idx) => ({
        slug: c.id,
        label: c.label,
        description: c.description,
        price: c.price,
        service_slug: c.serviceId,
        display_order: idx + 1,
        is_active: true,
      })),
      { onConflict: "slug" }
    );
    track("service_categories", error);
    if (!error) didSeed = true;
  }

  // 4. All 14 Services with their exact photos
  if (!srvCount) {
    const { error } = await supabase.from("services").upsert(
      DEFAULT_SITE_DATA.services.map((s, idx) => ({
        slug: s.id,
        title: s.title,
        short_title: s.shortTitle || s.title,
        category: s.category,
        pet_type: "Dog & Cat",
        short_description: s.description,
        full_description: s.fullDescription,
        price: s.price,
        duration: s.duration,
        image_url: s.image,
        fallback_image_url: s.fallbackImage || null,
        icon_type: s.iconType || null,
        featured_in_grid: Boolean(s.featuredInGrid),
        grid_order: s.gridOrder ?? 99,
        display_order: idx + 1,
        is_active: true,
      })),
      { onConflict: "slug" }
    );
    track("services", error);
    if (!error) didSeed = true;
  }

  // 5. Monthly Package ₹2,999 + 17 features
  if (!pkgCount) {
    const pkg = DEFAULT_SITE_DATA.monthlyPackage;
    const { data: insertedPkg, error: pkgErr } = await supabase
      .from("packages")
      .upsert(
        {
          slug: pkg.id,
          brand_title: pkg.brandTitle,
          title: pkg.title,
          price: pkg.price,
          period: pkg.period,
          tagline: pkg.tagline,
          description:
            "Four complete weekly grooming sessions every month — alternating between our full Spa Bath and our Best Hygiene Service.",
          sessions_count: 4,
          image_url: DEFAULT_SITE_DATA.banners.packageBgImage,
          cta_text: "Enquire on WhatsApp",
          is_available: true,
          display_order: 1,
        },
        { onConflict: "slug" }
      )
      .select("id")
      .single();
    track("packages", pkgErr);

    if (insertedPkg?.id) {
      const features = [
        ...pkg.week1And3Items.map((txt, i) => ({
          package_id: insertedPkg.id,
          group_title: pkg.week1And3Title,
          group_subtitle: pkg.week1And3Subtitle,
          feature_text: txt,
          display_order: i + 1,
        })),
        ...pkg.week2And4Items.map((txt, i) => ({
          package_id: insertedPkg.id,
          group_title: pkg.week2And4Title,
          group_subtitle: pkg.week2And4Subtitle,
          feature_text: txt,
          display_order: pkg.week1And3Items.length + i + 1,
        })),
      ];
      const { error: featErr } = await supabase
        .from("package_features")
        .insert(features);
      track("package_features", featErr);
    }
    if (!pkgErr) didSeed = true;
  }

  // 6. All 9 Gallery Items
  if (!galCount) {
    const { error } = await supabase.from("gallery_items").insert(
      DEFAULT_SITE_DATA.gallery.map((g, idx) => ({
        title: g.title,
        category: g.category,
        media_type: g.type,
        url: g.url,
        before_url: g.beforeUrl || null,
        after_url: g.afterUrl || null,
        caption: g.caption,
        is_featured: g.category === "Before & After",
        is_published: true,
        display_order: idx + 1,
      }))
    );
    track("gallery_items", error);
    if (!error) didSeed = true;
  }

  // 7. Testimonials
  const { count: testCount } = await supabase
    .from("testimonials")
    .select("id", { count: "exact", head: true });
  if (!testCount) {
    const { error } = await supabase.from("testimonials").insert(
      DEFAULT_SITE_DATA.testimonials.map((t, idx) => ({
        customer_name: t.name,
        pet_name: t.petName.split(" (")[0],
        pet_breed: t.petName.includes("(")
          ? t.petName.split("(")[1]?.replace(")", "") || ""
          : "",
        review_text: t.text,
        rating: t.rating,
        related_service: t.service,
        display_order: idx + 1,
        is_published: true,
      }))
    );
    track("testimonials", error);
    if (!error) didSeed = true;
  }

  // 8. Doorstep lists & FAQs
  const { count: areaCount } = await supabase
    .from("coverage_areas")
    .select("id", { count: "exact", head: true });
  if (!areaCount) {
    const [r1, r2, r3, r4] = await Promise.all([
      supabase.from("coverage_areas").insert(
        DEFAULT_SITE_DATA.doorstep.coverageAreas.map((a, i) => ({
          area_name: a,
          display_order: i + 1,
        }))
      ),
      supabase.from("doorstep_benefits").insert(
        DEFAULT_SITE_DATA.doorstep.benefits.map((b, i) => ({
          title: b.title,
          description: b.desc,
          display_order: i + 1,
        }))
      ),
      supabase.from("booking_steps").insert(
        DEFAULT_SITE_DATA.doorstep.processSteps.map((s, i) => ({
          step_number: s.step,
          title: s.title,
          description: s.desc,
          display_order: i + 1,
        }))
      ),
      supabase.from("faqs").insert(
        DEFAULT_SITE_DATA.doorstep.faqs.map((f, i) => ({
          page_slug: "doorstep-services",
          question: f.q,
          answer: f.a,
          display_order: i + 1,
          is_published: true,
        }))
      ),
    ]);
    track("coverage_areas", r1.error);
    track("doorstep_benefits", r2.error);
    track("booking_steps", r3.error);
    track("faqs", r4.error);
    if (!r1.error) didSeed = true;
  }

  // 9. Navigation & Footer
  const { count: navCount } = await supabase
    .from("navigation_items")
    .select("id", { count: "exact", head: true });
  if (!navCount) {
    const { error } = await supabase.from("navigation_items").insert([
      { label: "Home", href: "/", location: "header", display_order: 1 },
      { label: "Services", href: "/services", location: "header", display_order: 2 },
      { label: "Doorstep Services", href: "/doorstep-services", location: "header", display_order: 3 },
      { label: "Monthly Packages", href: "/packages", location: "header", display_order: 4 },
      { label: "Gallery", href: "/gallery", location: "header", display_order: 5 },
      { label: "About Us", href: "/about", location: "header", display_order: 6 },
      { label: "Contact Us", href: "/contact", location: "header", display_order: 7 },
    ]);
    track("navigation_items", error);
    if (!error) didSeed = true;
  }

  const { count: footCount } = await supabase
    .from("footer_settings")
    .select("id", { count: "exact", head: true });
  if (!footCount) {
    const { error } = await supabase.from("footer_settings").insert({
      description:
        "Safe, hygienic, and loving pet grooming at our studio and at your doorstep. Clean Pet • Happy Pet • Healthy Pet.",
      logo_url: "/images/logo.png",
      copyright_text: "© 2026 Nancy Pet Grooming. All rights reserved.",
      privacy_url: "/privacy-policy",
      terms_url: "/terms",
    });
    track("footer_settings", error);
    if (!error) didSeed = true;
  }

  return {
    seeded: didSeed,
    errors,
    message:
      errors.length > 0
        ? `Some tables could not be seeded (${errors[0]}). Run 002_rls.sql in Supabase SQL Editor.`
        : didSeed
        ? "Existing website services, packages, gallery & content synced to Supabase!"
        : "All data is already synced.",
  };
}
