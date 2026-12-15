export interface ServiceItem {
  id: string;
  title: string;
  shortTitle?: string;
  category: "Dog" | "Cat" | "Spa" | "Hygiene" | "Doorstep";
  description: string;
  fullDescription: string;
  price: string;
  duration: string;
  image: string;
  fallbackImage?: string;
  iconType?: "bath" | "scissors" | "nail" | "teeth";
  featuredInGrid?: boolean;
  gridOrder?: number;
}

export interface CategoryItem {
  id: string;
  label: string;
  description: string;
  price: string;
  serviceId: string;
}

export interface MonthlyPackage {
  id: string;
  brandTitle: string;
  title: string;
  price: string;
  period: string;
  tagline: string;
  week1And3Title: string;
  week1And3Subtitle: string;
  week1And3Items: string[];
  week2And4Title: string;
  week2And4Subtitle: string;
  week2And4Items: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Dogs & Cats"
    | "Before & After"
    | "Haircut & Styling"
    | "Grooming Centre"
    | "Videos"
    | "Customer Pets";
  type: "image" | "video";
  url: string;
  beforeUrl?: string;
  afterUrl?: string;
  caption: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  petName: string;
  rating: number;
  text: string;
  service: string;
}

export interface EnquiryItem {
  id: string;
  name: string;
  phone: string;
  petType: string;
  service: string;
  message: string;
  createdAt: string;
  status: "New" | "Contacted" | "Resolved";
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  workingHours: string;
  mapEmbedUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
}

export interface BannerConfig {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  packageTitle: string;
  packagePrice: string;
  packageBgImage: string;
  packageDogImage: string;
  doorstepTitle: string;
  doorstepSubtitle: string;
}

export interface AboutInfo {
  intro: string;
  vision: string;
  mission: string;
  expertise: string;
  teamInfo: string;
  hygieneStandards: string;
  productsAndEquipment: string;
  whyChooseUs: { title: string; desc: string }[];
  image: string;
}

export interface DoorstepInfo {
  intro: string;
  coverageAreas: string[];
  benefits: { title: string; desc: string }[];
  processSteps: { step: string; title: string; desc: string }[];
  chargesNote: string;
  faqs: { q: string; a: string }[];
}

export interface SiteData {
  business: BusinessInfo;
  banners: BannerConfig;
  categories: CategoryItem[];
  services: ServiceItem[];
  monthlyPackage: MonthlyPackage;
  about: AboutInfo;
  doorstep: DoorstepInfo;
  gallery: GalleryItem[];
  testimonials: TestimonialItem[];
  enquiries: EnquiryItem[];
}

export const DEFAULT_SITE_DATA: SiteData = {
  business: {
    name: "Nancy Pet Grooming",
    tagline: "CLEAN PET • HAPPY PET • HEALTHY PET",
    phone: "9177661059",
    whatsappNumber: "919177661059",
    email: "care@nancypetgrooming.in",
    address:
      "Shop 12, Green Park Avenue, Main Road, Hyderabad, Telangana 500032",
    workingHours: "Mon – Sun: 9:00 AM – 8:30 PM",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Hyderabad,+Telangana&output=embed",
    instagramUrl: "https://instagram.com",
    facebookUrl: "https://facebook.com",
    youtubeUrl: "https://youtube.com",
  },
  banners: {
    heroEyebrow: "Professional",
    heroTitle: "Pet Grooming\n& Spa Care",
    heroSubtitle: "Bath • Groom • Style • Health Care",
    heroImage: "/images/hero-bg.png",
    packageTitle: "Pet Spa &\nGrooming Packages",
    packagePrice: "₹2999",
    packageBgImage: "/images/package-grand-bg.png",
    packageDogImage:
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85",
    doorstepTitle: "Doorstep Pet Grooming at Your Home",
    doorstepSubtitle:
      "Certified groomers come to your doorstep with sanitized equipment for stress-free dog & cat grooming.",
  },
  categories: [
    {
      id: "dog",
      label: "Dog Grooming",
      description:
        "Complete dog grooming services including breed-specific coat styling, de-shedding, bath, and ear care.",
      price: "₹1,499",
      serviceId: "dog-grooming",
    },
    {
      id: "cat",
      label: "Cat Grooming",
      description:
        "Gentle grooming and hygiene care tailored for cats in a calm, stress-free environment.",
      price: "₹1,299",
      serviceId: "cat-grooming",
    },
    {
      id: "bath",
      label: "Bath & Spa",
      description:
        "Premium wash and conditioning with pet-safe herbal shampoo, blow dry, and relaxing massage.",
      price: "₹399",
      serviceId: "spa-bath",
    },
    {
      id: "hair",
      label: "Hair Trimming",
      description:
        "Professional pet hair styling, scissor finish, face trim, and neat hygiene shaping.",
      price: "₹599",
      serviceId: "haircut-styling",
    },
    {
      id: "nail",
      label: "Nail Clipping",
      description:
        "Safe nail trimming and smooth filing with organic paw cream hydration.",
      price: "₹399",
      serviceId: "nail-clipping",
    },
  ],
  services: [
    {
      id: "spa-bath",
      title: "Bath & Spa",
      shortTitle: "Bath & Spa",
      category: "Spa",
      description: "Premium wash and conditioning",
      fullDescription:
        "Warm aromatherapy bubble bath with organic oat shampoo, gentle towel wrap, fluff blow-dry, and relaxing massage.",
      price: "₹399",
      duration: "45 Mins",
      image:
        "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=85",
      fallbackImage:
        "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85",
      iconType: "bath",
      featuredInGrid: true,
      gridOrder: 1,
    },
    {
      id: "haircut-styling",
      title: "Haircut & Styling",
      shortTitle: "Haircut & Styling",
      category: "Dog",
      description: "Professional pet hair styling",
      fullDescription:
        "Breed-specific precision scissor trim, full coat shaping, de-matting, and adorable bow finishing.",
      price: "₹599",
      duration: "60 Mins",
      image:
        "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=900&q=85",
      fallbackImage:
        "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=900&q=85",
      iconType: "scissors",
      featuredInGrid: true,
      gridOrder: 2,
    },
    {
      id: "nail-clipping",
      title: "Nail Clipping",
      shortTitle: "Nail Trimming",
      category: "Hygiene",
      description: "Nail trimming and filing",
      fullDescription:
        "Safe, stress-free nail clipping with professional pet clippers, smooth filing, and soothing paw balm.",
      price: "₹399",
      duration: "20 Mins",
      image:
        "https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?auto=format&fit=crop&w=900&q=85",
      fallbackImage:
        "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85",
      iconType: "nail",
      featuredInGrid: true,
      gridOrder: 3,
    },
    {
      id: "teeth-cleaning",
      title: "Teeth Cleaning",
      shortTitle: "Teeth Cleaning",
      category: "Hygiene",
      description: "Oral hygiene and mouth spray",
      fullDescription:
        "Gentle enzymatic teeth brushing, tartar removal, fresh mint breath care, and gum wellness check.",
      price: "₹599",
      duration: "25 Mins",
      image:
        "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85",
      fallbackImage:
        "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85",
      iconType: "teeth",
      featuredInGrid: true,
      gridOrder: 4,
    },
    {
      id: "dog-grooming",
      title: "Dog Grooming",
      category: "Dog",
      description: "Complete dog grooming services",
      fullDescription:
        "End-to-end grooming for all dog breeds: spa bath, blow dry, brushing, haircut, nail clipping, ear & eye cleaning, and paw balm.",
      price: "₹1,499",
      duration: "90 Mins",
      image:
        "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "cat-grooming",
      title: "Cat Grooming",
      category: "Cat",
      description: "Gentle grooming and hygiene care",
      fullDescription:
        "Low-stress feline grooming with quiet dryers, gentle mat removal, coat conditioning, nail trim, and sanitary hygiene.",
      price: "₹1,299",
      duration: "60 Mins",
      image:
        "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "ear-cleaning",
      title: "Ear Cleaning",
      category: "Hygiene",
      description: "Gentle ear cleaning",
      fullDescription:
        "Soothing vet-approved ear cleanser wipe to remove wax, dirt, and odor while preventing infections.",
      price: "₹299",
      duration: "15 Mins",
      image:
        "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "eye-cleaning",
      title: "Eye Cleaning",
      category: "Hygiene",
      description: "Eye area hygiene care",
      fullDescription:
        "Tear-stain removal and gentle eye-contour hygiene wipe using mild botanical solutions.",
      price: "₹299",
      duration: "15 Mins",
      image:
        "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "paw-care",
      title: "Paw Care",
      category: "Hygiene",
      description: "Paw cream and under-paw cleaning",
      fullDescription:
        "Deep under-paw fur trimming, gentle pad wash, and nourishing organic shea-butter paw cream massage.",
      price: "₹349",
      duration: "20 Mins",
      image:
        "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "brushing-combing",
      title: "Brushing & Combing",
      category: "Spa",
      description: "Coat maintenance",
      fullDescription:
        "Thorough de-shedding, undercoat brushing, and knot detangling to keep your pet's coat silky and mat-free.",
      price: "₹499",
      duration: "30 Mins",
      image:
        "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "full-body-dry",
      title: "Full Body Dry",
      category: "Spa",
      description: "Professional pet drying",
      fullDescription:
        "Temperature-controlled, low-noise velocity drying and fluffing for a soft, moisture-free coat.",
      price: "₹449",
      duration: "25 Mins",
      image:
        "https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "sanitary-trim",
      title: "Sanitary Trim",
      category: "Hygiene",
      description: "Hygiene-related hair trimming",
      fullDescription:
        "Careful, hygienic trimming around sensitive areas, belly, and paws to keep your pet clean every day.",
      price: "₹399",
      duration: "20 Mins",
      image:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "full-grooming",
      title: "Full Grooming",
      category: "Dog",
      description: "Complete pet grooming care",
      fullDescription:
        "Our signature head-to-tail grooming experience: Spa bath, conditioner, full body dry, breed haircut, nail & ear care, teeth & paw treatment, perfume & serum.",
      price: "₹1,699",
      duration: "105 Mins",
      image:
        "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=900&q=85",
    },
    {
      id: "doorstep-grooming",
      title: "Doorstep Grooming",
      category: "Doorstep",
      description: "Grooming at the customer's home",
      fullDescription:
        "Full salon-quality grooming right inside your home. Ideal for anxious pets, puppies, senior dogs, and indoor cats.",
      price: "₹1,499",
      duration: "75 Mins",
      image:
        "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=900&q=85",
    },
  ],
  monthlyPackage: {
    id: "monthly-2999",
    brandTitle: "NANCY PET GROOMING",
    title: "Monthly Complete Care Package",
    price: "₹2,999",
    period: "/ Month",
    tagline: "Complete care. Every month.",
    week1And3Title: "1st & 3rd Week",
    week1And3Subtitle: "Spa Bath",
    week1And3Items: [
      "Premium wash",
      "Conditioner",
      "Full body dry",
      "Teeth cleaning",
      "Mouth spray",
      "Brushing & combing",
      "Nail clipping",
      "Ear cleaning",
      "Eye cleaning",
      "Paw cream",
      "Perfume",
      "Serum",
    ],
    week2And4Title: "2nd & 4th Week",
    week2And4Subtitle: "Best Service",
    week2And4Items: [
      "All spa bath services",
      "Sanitary trim",
      "Nail filing",
      "Under-paw cleaning",
      "Hygiene area cleaning",
    ],
  },
  about: {
    intro:
      "Nancy Pet Grooming offers safe, hygienic and professional grooming services to keep your pets clean, healthy and happy. With a passion for animal care and gentle handling, we treat every dog and cat like royalty.",
    vision:
      "To become the most trusted and loving pet grooming brand, making stress-free, hygienic, and salon-grade pet care accessible at our centre and right at your doorstep.",
    mission:
      "Delivering compassionate, breed-appropriate grooming using skin-safe products, sanitized tools, and certified groomers who prioritize your pet's comfort above all.",
    expertise:
      "Our certified pet stylists are trained in canine and feline coat care, breed-standard haircuts, gentle handling of anxious or senior pets, and early skin/ear hygiene checks.",
    teamInfo:
      "Led by passionate animal lovers and experienced pet groomers, our team ensures calm one-on-one attention with zero rushed sessions.",
    hygieneStandards:
      "Every clipper blade, comb, scissor, and towel is sanitized and UV-sterilized between appointments. Fresh water and clean mats are used for every pet.",
    productsAndEquipment:
      "We exclusively use pH-balanced, paraben-free, oatmeal & aloe-based pet shampoos, organic paw balms, and low-noise velocity dryers.",
    whyChooseUs: [
      {
        title: "Certified & Gentle Groomers",
        desc: "Trained professionals who handle anxious, playful, and senior pets with patience and love.",
      },
      {
        title: "100% Sanitized & Hygienic",
        desc: "Hospital-grade tool sterilization and fresh towels for every single grooming session.",
      },
      {
        title: "Doorstep & Salon Convenience",
        desc: "Visit our calm grooming centre or invite our mobile groomers straight to your home.",
      },
      {
        title: "Transparent WhatsApp Enquiries",
        desc: "Instant communication, honest pricing, and ₹2,999/month complete care packages.",
      },
    ],
    image: "/images/hero-bg.png",
  },
  doorstep: {
    intro:
      "Skip the travel stress and traffic! Nancy Pet Grooming brings a complete, hygienic pet spa experience straight to your living room or balcony.",
    coverageAreas: [
      "Banjara Hills & Jubilee Hills",
      "Madhapur, Gachibowli & Kondapur",
      "Kukatpally & Miyapur",
      "Secunderabad & Begumpet",
      "LB Nagar & Uppal",
      "All surrounding city neighborhoods",
    ],
    benefits: [
      {
        title: "Zero Travel Stress",
        desc: "No car sickness or cage anxiety—your pet stays relaxed in their familiar home environment.",
      },
      {
        title: "One-on-One Attention",
        desc: "Your pet receives undivided focus from our groomer without distractions from other animals.",
      },
      {
        title: "Hygienic & Mess-Free",
        desc: "We bring portable mats, sanitized tools, towels, and clean up thoroughly after grooming.",
      },
      {
        title: "Safe for Cats & Senior Pets",
        desc: "Ideal for indoor cats, unvaccinated puppies, and senior dogs who prefer staying home.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "WhatsApp or Call Us",
        desc: "Message us on WhatsApp or call 9177661059 with your pet's breed, age, and location.",
      },
      {
        step: "02",
        title: "Confirm Time Slot",
        desc: "Pick a convenient morning, afternoon, or evening slot that fits your schedule.",
      },
      {
        step: "03",
        title: "Groomer Arrives Equipped",
        desc: "Our certified groomer arrives with sanitized clippers, organic shampoos, dryers, and towels.",
      },
      {
        step: "04",
        title: "Clean & Happy Pet",
        desc: "Enjoy a freshly bathed, trimmed, and scented pet without stepping outside your door.",
      },
    ],
    chargesNote:
      "Doorstep grooming starts at ₹1,499 per session (or cover all 4 weeks with our ₹2,999/Month package). Final quote depends on breed & coat size.",
    faqs: [
      {
        q: "What do I need to provide at home for doorstep grooming?",
        a: "Just access to a water tap/bathroom or balcony area and a standard electrical plug point for our low-noise dryer. We bring everything else!",
      },
      {
        q: "Do you groom cats at home?",
        a: "Yes! Home grooming is actually the best and least stressful way to groom indoor cats.",
      },
      {
        q: "How do you ensure cleanliness after the session?",
        a: "We use protective grooming sheets and hair catchers, and our groomer sweeps and cleans the workspace before leaving.",
      },
      {
        q: "How can I enquire or schedule a doorstep visit?",
        a: "Simply click the WhatsApp or Call Now button (9177661059) to confirm your slot directly with our team.",
      },
    ],
  },
  gallery: [
    {
      id: "g1",
      title: "Shih Tzu Royal Trim",
      category: "Haircut & Styling",
      type: "image",
      url: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=900&q=85",
      caption: "Teddy bear face trim & bow finish",
    },
    {
      id: "g2",
      title: "Golden Retriever Spa Transformation",
      category: "Before & After",
      type: "image",
      url: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85",
      beforeUrl:
        "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=900&q=85",
      afterUrl:
        "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85",
      caption: "From muddy coat to silky golden shine",
    },
    {
      id: "g2b",
      title: "Shih Tzu Teddy Bear Makeover",
      category: "Before & After",
      type: "image",
      url: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=900&q=85",
      beforeUrl:
        "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=900&q=85",
      afterUrl:
        "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=900&q=85",
      caption: "Full de-matting, scissor trim & bow styling",
    },
    {
      id: "g2c",
      title: "Poodle Fluffy Spa & Styling",
      category: "Before & After",
      type: "image",
      url: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85",
      beforeUrl:
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=85",
      afterUrl:
        "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85",
      caption: "Deep conditioning bath & round puff finish",
    },
    {
      id: "g3",
      title: "Ragdoll Cat Gentle Grooming",
      category: "Dogs & Cats",
      type: "image",
      url: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85",
      caption: "Stress-free feline de-shedding & bath",
    },
    {
      id: "g4",
      title: "Toy Poodle Show Styling",
      category: "Haircut & Styling",
      type: "image",
      url: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85",
      caption: "Precision scissor styling for Poodles",
    },
    {
      id: "g5",
      title: "Nancy Hygiene & Spa Studio",
      category: "Grooming Centre",
      type: "image",
      url: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=85",
      caption: "Our calm, sanitized grooming studio",
    },
    {
      id: "g6",
      title: "Happy Customer Pet — Bruno",
      category: "Customer Pets",
      type: "image",
      url: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85",
      caption: "Bruno after his 2nd week Best Service session",
    },
    {
      id: "g7",
      title: "Bubble Bath & Blow Dry Reel",
      category: "Videos",
      type: "video",
      url: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85",
      caption: "Watch how gentle our 1st & 3rd week Spa Bath is!",
    },
  ],
  testimonials: [
    {
      id: "t1",
      name: "Ananya Sharma",
      petName: "Coco (Shih Tzu)",
      rating: 5,
      text: "Nancy Pet Grooming is our absolute favorite! The ₹2,999 monthly package keeps Coco spotless all month, and the groomers are so patient.",
      service: "Monthly Package ₹2,999",
    },
    {
      id: "t2",
      name: "Rahul Verma",
      petName: "Max (Golden Retriever)",
      rating: 5,
      text: "Booked their doorstep grooming via WhatsApp. They arrived on time, cleaned up everything, and Max smelled amazing for weeks!",
      service: "Doorstep Grooming",
    },
    {
      id: "t3",
      name: "Priya Nair",
      petName: "Milo (Persian Cat)",
      rating: 5,
      text: "Milo usually hates grooming, but their gentle cat grooming service at home was completely stress-free. Highly recommended!",
      service: "Cat Grooming",
    },
  ],
  enquiries: [],
};

export function getWhatsAppUrl(
  phoneWithCountryCode: string,
  message: string
): string {
  const cleanNumber = phoneWithCountryCode.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function getCallUrl(phone: string): string {
  const cleanNumber = phone.replace(/[^0-9+]/g, "");
  return `tel:+91${cleanNumber.replace(/^91/, "")}`;
}
