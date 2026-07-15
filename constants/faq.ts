export interface Faq { question: string; answer: string; }

export const FAQ_BADGE_TEXT = "Questions, answered";
export const FAQ_HEADING = { rest: "Everything you need", highlighted: "to know." };
export const FAQ_HELP_TEXT = "Still have a question? Tell us what you’re planning and we’ll point you in the right direction.";
export const FAQ_CONTACT_LABEL = "Talk to our team";

export const FAQS: Faq[] = [
  { question: "How long does a typical project take?", answer: "Most projects take between 6–12 weeks depending on complexity. Simple websites might take 4–6 weeks, while e-commerce platforms or custom apps can take 12–16 weeks. We provide a detailed timeline during our discovery phase." },
  { question: "Do you provide ongoing support after launch?", answer: "Absolutely. All our plans include support for the duration specified. We also offer maintenance packages for long-term support, updates, and improvements. Most clients stay with us for ongoing optimization." },
  { question: "What is included in your support?", answer: "Support includes bug fixes, minor updates, security patches, performance optimization, and technical consulting. Hosting and domain management support is also included. We typically respond within 24 hours." },
  { question: "Can you help with my existing website?", answer: "Yes. We can redesign, rebuild, or significantly improve existing websites. We often audit sites and provide recommendations for improvements in design, performance, and user experience." },
  { question: "Do you provide SEO services?", answer: "Yes, all our projects include basic SEO optimization. For deeper SEO work, we offer additional services including keyword research, content strategy, link building, and ongoing optimization." },
  { question: "Can you integrate third-party tools and services?", answer: "Yes, we regularly integrate payment processors such as Stripe, PayPal, and Razorpay, along with CRM systems, email platforms, analytics, appointment systems, and custom APIs." },
  { question: "What if I need changes after launch?", answer: "Changes are easy and affordable. You’ll receive a content management system where appropriate, so you can make updates yourself, or our team can handle them for you. Revision hours are included in every support plan." },
  { question: "How much does hosting cost?", answer: "Hosting costs depend on traffic, storage, and product requirements. We use reliable premium providers and recommend the right setup before launch. We can also review your current hosting if you already have it." },
];
