/**
 * Contact Page Data — Source of truth: https://rcnwarri.org/contact/
 * All copy, map coordinates, contact cards, and form labels match the live RCN Warri Contact page.
 */

export type ContactSectionId =
  | 'contact-info'
  | 'send-an-enquiry'
  | 'prayer-requests'
  | 'counselling';

export interface ContactInfoCard {
  id: string;
  bgColor: string;
  icon: 'location' | 'mail' | 'phone' | 'group';
  lines: string[];
  subtitle: string;
  href?: string;
}

export const CONTACT_PAGE_META = {
  title: 'Contact - RCN Warri',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=5.7440%2C5.5210%2C5.7620%2C5.5330&layer=mapnik&marker=5.5270559%2C5.7530567',
  mapTitle: 'Remnant Christian Network Warri — 116 Okumagba Avenue, Warri',
  formHeading: 'We would like to hear from you',
  formSubtitle: 'for enquiries, prayers or counseling',
};

export const CONTACT_INFO_CARDS: ContactInfoCard[] = [
  {
    id: 'address',
    bgColor: '#f7a145',
    icon: 'location',
    lines: ['116 Okumagba Avenue, opposite Ojagbugbe junction'],
    subtitle: 'Get all the Information',
    href: '/visit/',
  },
  {
    id: 'email',
    bgColor: '#d14f42',
    icon: 'mail',
    lines: ['rcnwarri@yahoo.com,', 'rcnwarri@gmail.com,', 'contact@rcnwarri.org'],
    subtitle: 'Send us a Message',
    href: 'mailto:contact@rcnwarri.org',
  },
  {
    id: 'phone',
    bgColor: '#a2473e',
    icon: 'phone',
    lines: ['09134040610'],
    subtitle: 'Give us a Call',
    href: 'tel:09134040610',
  },
  {
    id: 'connect',
    bgColor: '#424555',
    icon: 'group',
    lines: ['Join us', 'mail us', 'call us'],
    subtitle: 'Stay together with Us',
    href: '#contact-form-section',
  },
];

export const CONTACT_SECTION_DEFAULTS: Record<ContactSectionId, { subject: string; scrollTarget: string }> = {
  'contact-info': { subject: '', scrollTarget: 'contact-top' },
  'send-an-enquiry': { subject: 'General Enquiry', scrollTarget: 'contact-form-section' },
  'prayer-requests': { subject: 'Prayer Request', scrollTarget: 'contact-form-section' },
  counselling: { subject: 'Counselling Request', scrollTarget: 'contact-form-section' },
};
