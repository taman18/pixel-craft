export const CONTACT_EMAIL = "contact.pixelcraft64@gmail.com";
export const CONTACT_PHONE_DISPLAY = "+91 734 752 6454";
export const CONTACT_WHATSAPP_NUMBER = "917347526454";

export function whatsappHref(message = "I want a website") {
  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function mailtoHref(subject?: string) {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${CONTACT_EMAIL}${query}`;
}
