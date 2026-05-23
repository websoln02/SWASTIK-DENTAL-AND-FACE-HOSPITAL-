import { 
  Treatment, 
  WhyChooseItem, 
  TransformationItem, 
  Review, 
  GalleryItem, 
  FAQItem, 
  BlogItem 
} from "./types";

export const CLINIC_INFO = {
  name: "Swastik Dental And Face Hospital",
  tagline: "Advanced Dental & Facial Aesthetic Care",
  location: "Vadodara, Gujarat",
  rating: 5.0,
  reviewsCount: 232,
  phone: "+91 91068 55351",
  phoneFormatted: "9106855351",
  whatsappUrl: "https://wa.me/919106855351?text=Hello%2C%20I%20would%20like%20to%20book%20a%20priority%20consultation%20at%20Swastik%20Dental%20and%20Face%20Hospital.",
  email: "info@swastikdentalhospital.com",
  timings: "Open Till 8:30 PM (Mon - Sat: 9:00 AM - 1:00 PM, 4:00 PM - 8:30 PM)",
  shortTimings: "Mon-Sat: 9 AM - 1 PM, 4 PM - 8:30 PM",
  address: "F/202, Narayan Elegance, Above Ujjivan Bank, Besides Basundi Restaurant, Doshi Hospital, Harni Rd, Sangam Society, Outside Karelibagh, Vadodara, Gujarat 390022",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690.662243283254!2d73.2117578!3d22.3304589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc5711b7a2bb1%3A0xc392bead885c3dbb!2sSwastik%20Dental%20%26%20Face%20Clinic!5e0!3m2!1sen!2sin!4v1703000000000!5m2!1sen!2sin",
  highlights: [
    "Women-Owned Practice",
    "5.0 ★ Highly Rated Hospital",
    "Painless Clinical Technology",
    "State of the Art Facilities",
    "Sterilized Air & Water Filtration",
  ],
};

export const TREATMENTS: Treatment[] = [
  {
    id: "dental-implants",
    title: "Dental Implants",
    category: "dental",
    shortDesc: "Premium lifelong tooth replacement with high-grade titanium and computer-guided accuracy.",
    longDesc: "Restore your complete jaw functionality and youthful profile with our premium grade bio-compatible titanium dental implants. At Swastik, we utilize cutting-edge CBCT imaging scans and digital planning software to ensure 100% precision, minimal discomfort, and extraordinarily high success rates.",
    iconName: "FileCheck",
    duration: "45 - 90 mins (Per Implant)",
    benefits: [
      "Natural tooth appearance and texture",
      "Prevents bone loss and facial collapse",
      "Lifetime durability with proper care",
      "No damage to adjacent natural teeth"
    ],
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "smile-design",
    title: "Smile Designing (Veneers)",
    category: "dental",
    shortDesc: "Bespoke smile transformations utilizing premium ultra-thin porcelain veneers.",
    longDesc: "Harmonize your teeth layout, spacing, scale, and color density with customized Digital Smile Designs (DSD). Our specialist cosmetic dentists sculpt and craft ultra-thin luxury composite or porcelain veneers that mimic nature, giving you the ultimate confident, radiant smile.",
    iconName: "Sparkles",
    duration: "2 - 3 Sessions",
    benefits: [
      "Perfect facial proportions alignment",
      "Stain-resistant high-lustre glaze",
      "Correction of micro-chips and alignment slips",
      "Instant confidence elevate"
    ],
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "root-canal",
    title: "Microscope Root Canal",
    category: "dental",
    shortDesc: "Ultra-painless root canal therapies resolved in a single, relaxed session.",
    longDesc: "Eliminate dental pain while saving your organic tooth structure. Guided by advanced endodontic microscopes and rotary dental files, our painless root canal treatments successfully cleanse infections deep inside the root canal. Fast, quiet, precise, and completely secure.",
    iconName: "ShieldAlert",
    duration: "45 mins (Single Visit)",
    benefits: [
      "Completely painless with localized anesthetic",
      "Prevents extraction of natural teeth",
      "Halts spread of pulp infection to jawbone",
      "Reinforced with premium zirconium crowns"
    ],
    image: "https://images.unsplash.com/photo-1579684389782-64d84b5e902a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "aligners-braces",
    title: "Clear Aligners & Braces",
    category: "dental",
    shortDesc: "Virtually invisible, comfortable aligners custom-made to align teeth seamlessly.",
    longDesc: "Straighten your smile discreetly with modern Clear Aligners or customized orthodontic braces. Ideal for professionals and teens alike, these precise scanning-based aligners apply calculated, gentle pressure to transition your teeth into a perfectly balanced posture.",
    iconName: "Activity",
    duration: "6 - 18 Months Plan",
    benefits: [
      "Unnoticeably clear cosmetic profile",
      "Removable for effortless eating and flossing",
      "No painful metal brackets or wire pricks",
      "Saves healthy bone structures from stresses"
    ],
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "facial-rejuvenation",
    title: "Facial Rejuvenation & Aesthetics",
    category: "aesthetic",
    shortDesc: "Enhance facial contours, soften lines, and restore glowing aesthetic vitality.",
    longDesc: "Complement your gorgeous smile with advanced facial aesthetics. Our specialist-led face hospital provides medical-grade anti-aging therapies, dermal volume contouring, and advanced skin revitalization. We focus on natural-looking, balanced outcomes that highlight your natural beauty.",
    iconName: "UserCheck",
    duration: "30 - 60 mins",
    benefits: [
      "Smooths dynamic wrinkles and fine lines",
      "Restores volume lost via natural aging",
      "Refines cheekbones, lips, and jaw structure",
      "Non-surgical with absolutely zero downtime"
    ],
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "teeth-whitening",
    title: "Laser Teeth Whitening",
    category: "dental",
    shortDesc: "Safely achieve up to 8 shades brighter teeth in a quick 45-minute treatment.",
    longDesc: "Eradicate tough discoloration caused by aging, coffee, or lifestyle habits. Our hospital-grade cold laser teeth whitening activates premium, enamel-safe bleaching gels without causing sensitivity, providing long-lasting brilliant results.",
    iconName: "Heart",
    duration: "45 mins",
    benefits: [
      "Instant multi-shade improvement",
      "Enamel-safe, doctor-monitored protection",
      "Uniform, streak-free deep stain extraction",
      "Desensitizing shielding integrated"
    ],
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    category: "dental",
    shortDesc: "Artistic repair of chips, cracks, and gaps using premium composite resins.",
    longDesc: "Achieve visual symmetry with modern dental bonding, cosmetic recontouring, and custom gum lifting. Using the highest quality light-cured composite materials, we mend tiny cracks, fill gaps, and build teeth profiles in a single convenient visit.",
    iconName: "Award",
    duration: "30 - 60 mins",
    benefits: [
      "Instant cosmetic alignment fixes",
      "Color-matched precisely to adjacent teeth",
      "No healthy enamel reduction required",
      "Very friendly on budget and duration"
    ],
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pediatric-dentistry",
    title: "Pediatric Dentistry (Kids)",
    category: "preventive",
    shortDesc: "Incredibly gentle, friendly, and non-intimidating dental care for your child.",
    longDesc: "Build healthy, lifelong dental habits in our delightful, stress-free setting. From friendly preventative sealants and fluorides to gentle pulp therapies, we treat children with specialized, patient, and warm communication styles.",
    iconName: "Smile",
    duration: "30 mins",
    benefits: [
      "Highly creative, playful pediatric care",
      "Cavity protection with specialized sealants",
      "Monitored growth pattern for jaw systems",
      "Completely positive clinic memories"
    ],
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "full-mouth-rehab",
    title: "Full Mouth Rehabilitation",
    category: "dental",
    shortDesc: "Complete reconstruction of smile, occlusion, and comfort for severe cases.",
    longDesc: "For patients experiencing multiple failing teeth, heavy wear, or jaw discomfort. This highly integrated therapy combines implants, crowns, and aesthetic correctives to rebuild proper vertical dimension, muscular balance, and flawless aesthetics.",
    iconName: "Shield",
    duration: "Multiple Stages",
    benefits: [
      "Re-establishes optimal chewing and speech",
      "Relieves chronic TMJ jaw joint pain",
      "Full aesthetic lift of your facial profile",
      "Carefully staged for maximum comfort"
    ],
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "jawline-facial-consult",
    title: "Jawline & Facial Aesthetics",
    category: "aesthetic",
    shortDesc: "Non-surgical contouring for clean jawlines, double chin reductions, and balance.",
    longDesc: "Align your profile with precision jawline styling. Under precise parameters at our Face Hospital, we assess muscle structure, fat density, and skeletal harmony to customize non-surgical sculpting that elevates structure and jaw definitions safely.",
    iconName: "User",
    duration: "30 - 45 mins",
    benefits: [
      "Accentuates lower mandibular contour",
      "Improves symetry from all profiles",
      "Combats early jowling and laxity",
      "Creates natural, elegant visual lift"
    ],
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gum-treatment",
    title: "Laser Gum Treatments",
    category: "dental",
    shortDesc: "Gentle therapy for bleeding gums, bad breath, and advanced periodontitis.",
    longDesc: "Protect your internal jaw foundation from bacterial attacks. Our advanced laser-assisted gingival therapies disinfect deep pockets, dissolve mineral scale, and stimulate natural fiber attachment back onto the roots, ensuring strong, healthy gum support.",
    iconName: "Activity",
    duration: "45 mins",
    benefits: [
      "Halts bleeding and chronic bad breath",
      "Secures loose teeth inside bone sockets",
      "Laser technology reduces post-op swelling",
      "Fast recovery and very comfortable healing"
    ],
    image: "https://images.unsplash.com/photo-1579684389782-64d84b5e902a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "preventive-care",
    title: "Preventive Dental Care",
    category: "preventive",
    shortDesc: "Comprehensive clinical health analysis, decay indexing, and scaling.",
    longDesc: "An ounce of prevention is worth a pound of cure. Ensure your smile stays beautiful and clean with routine dental maintenance, ultrasonic dental plaque charting, oral tissue cancer screens, and helpful personalized technique advice.",
    iconName: "Sparkles",
    duration: "30 mins",
    benefits: [
      "Locates tiny micro-cavities prior to pain",
      "Removes harmful dark tartar stains and plaque",
      "Long-term protection from gum infection",
      "Saves thousands on complex future dental work"
    ],
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800"
  }
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: "experts",
    title: "Highly Experienced Specialists",
    description: "Our dedicated panel of maxillofacial surgeons, implantologists, and cosmetic dentists bring elite clinical skills and extensive experience to every procedure.",
    iconName: "Award"
  },
  {
    id: "tech",
    title: "Cutting-Edge Clinical Technology",
    description: "From low-radiation 3D imaging to precision dental lasers and operating microscopes, we invest heavily in technologies that make treatments safer and more accurate.",
    iconName: "Cpu"
  },
  {
    id: "painless",
    title: "The Swastik Painless Promise",
    description: "We utilize advanced localized anesthetics, computer-controlled flow tools, and highly soothing techniques to transform dental appointments into dynamic, comfortable experiences.",
    iconName: "Heart"
  },
  {
    id: "luxury",
    title: "Luxury Patient Experience",
    description: "Enjoy a fully air-conditioned environment, ergonomically styled treatment chairs, patient entertainment screens, customizable music, and private consultation lounges.",
    iconName: "Sparkles"
  },
  {
    id: "women-owned",
    title: "Women-Owned Practice",
    description: "Proudly led by compassionate and meticulous female healthcare experts who champion a details-oriented, patient-first approach to wellness.",
    iconName: "User"
  },
  {
    id: "sterilization",
    title: "Supreme Sterilization Standards",
    description: "We enforce absolute safety with class-B autoclaves, sterile biological indicator spore checks on every cycle, and isolated water line filtering for absolute hygiene.",
    iconName: "Shield"
  },
  {
    id: "personalized",
    title: "Personalized Treatment Design",
    description: "No two smiles are alike. We develop complete visual design plans tailored specifically to your unique anatomy, schedule, and budgetary comfort.",
    iconName: "FolderCheck"
  },
  {
    id: "trusted",
    title: "Trusted by Families",
    description: "Backed by over 232 perfect 5.0 ★ Google reviews and generations of smiles, we are proud to be Vadodara's premium family dental care hospital.",
    iconName: "Users"
  }
];

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: "trans-1",
    title: "Premium Porcelain Veneers",
    description: "Corrected severe color discoloration, minor alignment spacing discrepancies, and micro-fractures to curate a gorgeous, high-confidence smile.",
    beforeImg: "https://images.unsplash.com/photo-1579684389782-64d84b5e902a?auto=format&fit=crop&q=80&w=600&blur=10",
    afterImg: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600",
    category: "dental"
  },
  {
    id: "trans-2",
    title: "Advanced Teeth Whitening",
    description: "Advanced deep whitening dissolved hard yellow organic compound stains on the enamel surface to elevate brightness by 6 high-contrast shades.",
    beforeImg: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600&blur=15",
    afterImg: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
    category: "dental"
  },
  {
    id: "trans-3",
    title: "Facial Aesthetic Contouring",
    description: "Redefined chin proportions and lowered minor dynanic crease folds, creating a beautifully refreshed, youthful facial composition.",
    beforeImg: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600&blur=10",
    afterImg: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=600",
    category: "aesthetic"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Dr. Ananya Shah",
    location: "Vadodara",
    rating: 5,
    treatmentName: "Smile Designing",
    comment: "Excellent experience! The attention to detail during my veneers process was outstanding. Being an academic myself, I noticed how they maintain a top-of-the-line sterilization chain. My new smile looks beautifully natural and feels so comfortable.",
    date: "2 weeks ago",
    avatarLetter: "A"
  },
  {
    id: "rev-2",
    name: "Rajesh Patel",
    location: "Karelibagh, Vadodara",
    rating: 5,
    treatmentName: "Dental Implants",
    comment: "I was extremely nervous about getting dental implants, but their Swastik Painless Promise is absolutely real! The computer-guided process was perfectly fast, and Dr. and staff ensured I was comfortable during every step. I highly recommend Swastik to anyone searching for dental implants in Vadodara.",
    date: "1 month ago",
    avatarLetter: "R"
  },
  {
    id: "rev-3",
    name: "Meera Trivedi",
    location: "Harni Road, Vadodara",
    rating: 5,
    treatmentName: "Facial Rejuvenation",
    comment: "The finest combination of advanced dental care and premium facial aesthetics! Checked in for skin aesthetic treatments and teeth whitening. The space is beautiful and hygienic, keeping to top luxury standards. Excellent results!",
    date: "3 weeks ago",
    avatarLetter: "M"
  },
  {
    id: "rev-4",
    name: "Vikram Rathod",
    location: "Vadodara",
    rating: 5,
    treatmentName: "Root Canal Therapy",
    comment: "A truly modern dental clinic. The clinic is equipped with a digital dental microscope. My root canal was completely painless, done in just one quick afternoon session. Kudos to the women-leaders who run this facility!",
    date: "2 months ago",
    avatarLetter: "V"
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Luxury Clinical Lounge & Reception",
    category: "interior",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "wide"
  },
  {
    id: "gal-2",
    title: "Advanced Treatment Chamber 1",
    category: "treatment",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "square"
  },
  {
    id: "gal-3",
    title: "Premium Cosmetic Consultations",
    category: "staff",
    image: "https://images.unsplash.com/photo-1579684389782-64d84b5e902a?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "video"
  },
  {
    id: "gal-4",
    title: "Sterile Operating Microscope System",
    category: "equipment",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "square"
  },
  {
    id: "gal-5",
    title: "Soft Rest & Aesthetic Consult Lobby",
    category: "interior",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "video"
  },
  {
    id: "gal-6",
    title: "Precision CBCT 3D Facial Imaging Scan",
    category: "equipment",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "wide"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Are dental treatments at Swastik fully painless?",
    answer: "Yes. Our 'Swastik Painless Promise' incorporates modern medical anesthetic technology, computed flow control, ultra-fine microscopic delivery needles, and relaxing care protocols to guarantee that you experience minimal to absolutely no discomfort during treatments.",
    category: "general"
  },
  {
    id: "faq-2",
    question: "Do you specialize in dental implants and how safe are they?",
    answer: "Absolutely. Dental Implants are one of our core specialties. We use top-tier bio-compatible titanium implants from premium global manufacturers. Guided by our 3D CBCT digital diagnostics system, implant placement is highly predictable, safe, and holds an outstanding 98%+ success rate.",
    category: "services"
  },
  {
    id: "faq-3",
    question: "What cosmetic smile design procedures do you provide?",
    answer: "We offer complete smile makeovers including custom Handcrafted Porcelain Veneers, Digital Smile Designing (DSD), composite cosmetic bonding, gum contouring, and advanced cool-laser teeth whitening to restructure color, shape, and tooth alignment.",
    category: "cosmetic"
  },
  {
    id: "faq-4",
    question: "Are clear aligners and orthodontic braces available?",
    answer: "Yes, we provide state-of-the-art clear aligners (virtually invisible custom trays) in addition to high-grade ceramic and classic metal braces. Aligners allow you to align your teeth discreetly, and comfortably, and are fully removable.",
    category: "orthodontics"
  },
  {
    id: "faq-5",
    question: "How can I schedule a priority consultation?",
    answer: "You can easily schedule your consultation by clicking our 'Book Appointment' button on the website and filling out your preferred date/time, calling us directly at +91 91068 55351, or sending a quick ping to our priority WhatsApp service.",
    category: "general"
  },
  {
    id: "faq-6",
    question: "Why should I choose a combined Dental & Facial Hospital?",
    answer: "A beautiful smile is not just about the teeth — it relies on perfect harmony between your lips, cheekbones, jaw alignment, and skin elasticity. Our dental and facial aesthetic integration enables comprehensive treatment planning to orchestrate premium, globally-balanced youthful rejuvenation.",
    category: "general"
  }
];

export const BLOG_PREVIEWS: BlogItem[] = [
  {
    id: "blog-1",
    title: "5 Secrets to Retaining Pristine Enamel Lustre Long-Term",
    excerpt: "Discover the best preventative care routines and modern dietary habits that combat daily staining and retain organic tooth polish.",
    category: "Dental Wellness",
    readTime: "4 min read",
    date: "May 18, 2026",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=450"
  },
  {
    id: "blog-2",
    title: "Clear Aligners vs. Traditional Ceramic Braces: Which Is Ideal?",
    excerpt: "We analyze comfort, transparency levels, overall lifestyle balance, hygiene profiles, and investment options transparently.",
    category: "Orthodontics",
    readTime: "6 min read",
    date: "April 29, 2026",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=450"
  },
  {
    id: "blog-3",
    title: "Facial Aesthetics & Smile Makeovers: The Dual Transformation Journey",
    excerpt: "How blending subtle skin contour rejuvenations with meticulous dental veneers shapes the ultimate aesthetic symmetry.",
    category: "Aesthetic Care",
    readTime: "5 min read",
    date: "March 15, 2026",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=450"
  }
];
