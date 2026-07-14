/**
 * Static data store — portfolio items and services.
 * In production these would come from MongoDB via the API.
 * The GET /api/portfolio route serves this data.
 */

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  liveUrl: string;
  description: string;
  tags: string[];
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface PricingPlan {
  planName: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlight: boolean;
  cta: string;
}

export interface Testimonial {
  name: string;
  review: string;
  image: string;
  business: string;
  rating: number;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "1",
    title: "Arcadia Finance",
    category: "Web App",
    image: "/portfolio/arcadia.jpg",
    liveUrl: "https://arcadia.finance",
    description: "Real-time trading dashboard handling $2B in daily volume.",
    tags: ["Next.js", "TypeScript", "WebSocket"],
  },
  {
    id: "2",
    title: "Bloom Health",
    category: "Mobile + Web",
    image: "/portfolio/bloom.jpg",
    liveUrl: "https://bloomhealth.app",
    description: "Patient-first telehealth platform — iOS, Android, web.",
    tags: ["React Native", "Node.js", "MongoDB"],
  },
  {
    id: "3",
    title: "Strata CMS",
    category: "SaaS Platform",
    image: "/portfolio/strata.jpg",
    liveUrl: "https://stratacms.io",
    description: "Headless CMS with visual builder, 200+ components.",
    tags: ["Next.js", "Tailwind", "PostgreSQL"],
  },
  {
    id: "4",
    title: "Nova Logistics",
    category: "Enterprise Platform",
    image: "/portfolio/nova.jpg",
    liveUrl: "https://novalogistics.com",
    description: "Supply-chain visibility across 40 countries.",
    tags: ["React", "Express", "MongoDB"],
  },
  {
    id: "5",
    title: "Velox E-Commerce",
    category: "E-Commerce",
    image: "/portfolio/velox.jpg",
    liveUrl: "https://velox.shop",
    description: "High-conversion storefront with headless commerce.",
    tags: ["Next.js", "Stripe", "Shopify"],
  },
  {
    id: "6",
    title: "PulseHR",
    category: "HR SaaS",
    image: "/portfolio/pulsehr.jpg",
    liveUrl: "https://pulsehr.io",
    description: "HR management suite used by 300+ companies.",
    tags: ["React", "Node.js", "Redis"],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    icon: "WB",
    title: "Business Websites",
    description:
      "High-converting marketing sites that turn visitors into clients. Fast, SEO-optimised, and built to sell.",
    features: ["Custom design", "Mobile-first", "SEO ready", "Lead forms", "WhatsApp integration"],
  },
  {
    icon: "EC",
    title: "E-Commerce Stores",
    description:
      "Shopify and custom storefronts built for maximum conversions. Payments, inventory, and analytics included.",
    features: ["Product catalogue", "Stripe / Razorpay", "Inventory management", "Order tracking", "Admin dashboard"],
  },
  {
    icon: "MA",
    title: "Mobile Applications",
    description:
      "Cross-platform iOS and Android apps built in React Native. One codebase, two stores, shipped in weeks.",
    features: ["iOS + Android", "Push notifications", "Offline support", "App Store submission", "Analytics"],
  },
  {
    icon: "WA",
    title: "Custom Web Apps",
    description:
      "SaaS platforms, dashboards, and internal tools. We handle the full stack — frontend to database.",
    features: ["Full-stack development", "REST APIs", "Auth & roles", "Real-time features", "Cloud deployment"],
  },
  {
    icon: "SP",
    title: "SEO & Performance",
    description:
      "Technical SEO audits, Core Web Vitals fixes, and content strategy to rank on page one.",
    features: ["Technical audit", "Core Web Vitals", "Content strategy", "Link building", "Monthly reporting"],
  },
  {
    icon: "SM",
    title: "Support & Maintenance",
    description:
      "Keep your site running at peak performance. Monthly updates, security patches, and priority support.",
    features: ["Monthly updates", "Security monitoring", "Performance checks", "Priority response", "Backups"],
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    planName: "Starter",
    price: "₹24,999",
    period: "one-time",
    description: "Perfect for small businesses that need an online presence fast.",
    highlight: false,
    cta: "Get Started",
    features: [
      "5-page website",
      "Mobile responsive",
      "Contact form",
      "WhatsApp button",
      "Basic SEO",
      "1 month support",
    ],
  },
  {
    planName: "Growth",
    price: "₹59,999",
    period: "one-time",
    description: "For businesses serious about converting visitors into clients.",
    highlight: true,
    cta: "Start Growth Build",
    features: [
      "10-page website",
      "Custom design",
      "Lead capture system",
      "WhatsApp + Email integration",
      "Advanced SEO",
      "Portfolio section",
      "Google Analytics",
      "3 months support",
    ],
  },
  {
    planName: "Scale",
    price: "₹1,29,999",
    period: "one-time",
    description: "Full-stack solution for businesses ready to dominate their market.",
    highlight: false,
    cta: "Let's Talk",
    features: [
      "Unlimited pages",
      "Custom web app / SaaS",
      "Admin dashboard",
      "CRM integration",
      "Payment gateway",
      "Full analytics suite",
      "Priority support 6 months",
      "Free hosting setup",
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Rohit Sharma",
    review:
      "PixelCraft delivered our e-commerce site in 3 weeks. Sales went up 40% in the first month. Genuinely impressive.",
    image: "/testimonials/rohit.jpg",
    business: "Sharma Electronics, Delhi",
    rating: 5,
  },
  {
    name: "Priya Mehta",
    review:
      "They didn't just build a website — they built a sales machine. Our inquiry rate tripled.",
    image: "/testimonials/priya.jpg",
    business: "Mehta Law Associates, Mumbai",
    rating: 5,
  },
  {
    name: "Arjun Kapoor",
    review:
      "Professional team, on-time delivery, and the site looks better than agencies charging 5× the price.",
    image: "/testimonials/arjun.jpg",
    business: "Kapoor Realty, Pune",
    rating: 5,
  },
  {
    name: "Sunita Reddy",
    review:
      "The WhatsApp integration alone paid for the website in the first week. Highly recommend.",
    image: "/testimonials/sunita.jpg",
    business: "Reddy Dental Clinic, Hyderabad",
    rating: 5,
  },
];
