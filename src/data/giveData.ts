/**
 * Give Page Data — Source of truth: https://rcnwarri.org/paystack-give/
 * All copy, Paystack form options, GTBank multi-currency accounts, and offline receipt fields
 * match the live RCN Warri Give page.
 */

export type GiveSectionId =
  | 'paystack-give'
  | 'general-donations'
  | 'special-giving'
  | 'giving-testimonies'
  | 'giving-payment-information';

export interface BankCurrencyAccount {
  id: string;
  label: string;
  currency: string;
  accountNumber: string;
}

export const GIVE_PAGE_META = {
  title: '“Honour the Lord with your substance…” - RCN Warri',
  heroHeading: '“Honour the Lord with your substance…”',
  breadcrumbHome: 'Home',
  breadcrumbCurrent: '“Honour the Lord with your substance…”',
  paystackHeading: 'Please fill the form below to make payments',
  offlineHeading: 'For offline payments',
  offlineIntro:
    'You can make direct transfers to any of the following bank accounts listed below depending on your currency.',
  bankDetailsLabel: 'Bank details:',
  bankName: 'Guarantee Trust Bank',
  accountName: 'RCN Ministry Warri',
  receiptIntro:
    'After your transfer is successful, you could fill the boxes below and if it is convenient for you attach your receipt or teller.',
};

export const GIVE_RECURRING_OPTIONS = [
  'None',
  'Daily',
  'Weekly',
  'Monthly',
  'Biannually',
  'Annually',
] as const;

export const GIVE_CATEGORIES = [
  'Offering',
  'Tithe',
  'Seed',
  'Land/Building Partnership',
  'Others',
] as const;

export type GiveCategory = (typeof GIVE_CATEGORIES)[number];

export const GIVE_BANK_ACCOUNTS: BankCurrencyAccount[] = [
  { id: 'ngn', label: 'Naira Account Number', currency: 'NGN', accountNumber: '0685087438' },
  { id: 'usd', label: 'Dollar Account Number', currency: 'USD', accountNumber: '0685087445' },
  { id: 'gbp', label: 'Pounds Account Number', currency: 'GBP', accountNumber: '0685087452' },
  { id: 'eur', label: 'Euros Account Number', currency: 'EUR', accountNumber: '0685087469' },
];

export const GIVE_SECTION_DEFAULTS: Record<
  GiveSectionId,
  { defaultCategory: GiveCategory; scrollTarget: string }
> = {
  'paystack-give': { defaultCategory: 'Offering', scrollTarget: 'give-hero' },
  'general-donations': { defaultCategory: 'Offering', scrollTarget: 'give-paystack-section' },
  'special-giving': { defaultCategory: 'Seed', scrollTarget: 'give-paystack-section' },
  'giving-testimonies': { defaultCategory: 'Offering', scrollTarget: 'give-offline-receipt' },
  'giving-payment-information': { defaultCategory: 'Offering', scrollTarget: 'give-offline-section' },
};
