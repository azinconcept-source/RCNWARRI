/**
 * Partnership Page Data — Source of truth: https://rcnwarri.org/partnership/
 * Verbatim copy, RKS Mission & Vision table, committee responsibilities, commitment,
 * bank & international giving details, and all 3 forms (Partner Commitment, Paystack, Receipt Upload).
 */

export type PartnershipSectionId =
  | 'partner-with-us'
  | 'about-rks'
  | 'rks-mission-vision'
  | 'rks-objectives'
  | 'rks-committee'
  | 'partnership-commitment'
  | 'partnership-registration'
  | 'make-partnership-payment'
  | 'submit-payment-receipt';

export const PARTNERSHIP_PAGE_META = {
  title: 'Partner with Us (Land/Building Project) - RCN Warri',
  heroHeading: 'Partner with Us (Land/Building Project)',
  breadcrumbHome: 'Home',
  breadcrumbCurrent: 'Partner with Us (Land/Building Project)',
  aboutHeading: 'REMNANT KINGDOM STEWARD',
  commitmentFormTitle: 'PARTNER COMMITMENT FORM',
  commitmentFormSubtitle: 'Kindly fill this form to become a partner',
  paystackHeading: 'Make Payment',
  offlineHeader: 'For Offline Payment',
};

export const RKS_INTRO_PARAGRAPHS: string[] = [
  'This serves to provide a systematic framework for the ministry’s partnership initiative in direct fulfillment of the corporate mandate of the network.',
  'In view of the various projects embarked by the ministry, it necessitates that we strategically build a storehouse of resources in anticipation of the day-to-day demands of the work.',
  'The ministry is saddled with a huge task to bear the yoke side-by-side the Master, hence the need to create this platform to accommodate the various cares: in-reach and out-reach, of this divine assignment',
];

export const RKS_MISSION_VISION = {
  missionLead:
    'To Effectively mobilize and deploy resources for the building of an apostolic community where the weak becomes strong for an active participation in the ministry of the Word and prayers through',
  missionItems: [
    '– Missions and Outreaches',
    '– Church Planting and Support',
    '– Welfare and Helps',
    '– Community Development Initiatives',
  ],
  visionText:
    'Raising strong Kingdom pillars. We aim to raise people, who are passionately committed to the advancement of God’s Kingdom by first giving themselves to the Lord and then the resources entrusted in their hands to His work.',
};

export const RKS_OBJECTIVES_PARAGRAPHS: Array<{ beforeBold?: string; bold?: string; afterBold: string }> = [
  {
    afterBold:
      'RCN Remnant Kingdom Stewards (RKS) covers the global network of believers, who are committed to the Biblical principles of righteous living.',
  },
  {
    afterBold:
      'Our goal is to connect with the committed pillars of the ministry, provide a detailed reporting system and reinforce the set objectives of the ministry.',
  },
  {
    afterBold:
      'The result is an informed platform for various forms of financial engagement that strengthen the mutuality of our covenant relationship as we see in 2 Corinthians 9:6-14.',
  },
  {
    beforeBold: 'The early church forged such a synergy in resources in Acts 4:32 that greatly impacted the degree of power available to ',
    bold: 'the Apostle',
    afterBold: ' in Acts 4:33 and ensured that no one lacked. Acts 4:34',
  },
];

export const RKS_COMMITTEE_INTRO =
  'The committee members are persons in the ministry who have shared the vision with the Set-Man in ensuring that the mandate of the Lord committed to him, towards building a strong Apostolic Christian Community, is actualized.';

export const RKS_COMMITTEE_RESPONSIBILITIES_LEAD =
  'Our responsibilities therefore are outlined as follows:';

export const RKS_COMMITTEE_RESPONSIBILITIES: string[] = [
  'Develop and manage a database of partners',
  'Organize events for partners such as partners conferences and gala dinner',
  'Periodic articles and newsletters posted on the website for partners',
  'Prayer requests and partners’ welfare',
  'Reporting and audit of funds from partners.',
];

export const RKS_COMMITMENT_PARAGRAPHS: Array<{ beforeBold?: string; bold?: string; afterBold: string }> = [
  {
    afterBold:
      'Becoming a RKS Partner requires a sacrificial commitment from each partner to first give himself or herself to God in a consecrated lifestyle.',
  },
  {
    afterBold:
      'Every act of generosity must be channeled from right and honest living. Every committed partner must be intentional and Spirit-driven.',
  },
  {
    beforeBold: 'We look forward to your being committed to the mandate given to God’s Servant, ',
    bold: 'Apostle Arome Osayi',
    afterBold: ', in uplifting him and the ministry before God in prayers, that the work of God may continually advance.',
  },
  {
    afterBold:
      'We desire volunteered time and skill to fit the needs that arise in-house and commitment of financial resources on periodic basis as each partner is able.',
  },
  {
    afterBold:
      'Here attached is a detailed form for potential partners to fill with their information, after which a unique membership number will be assigned to each RKS partner so they can, from time to time, be updated with relevant information from the ministry and with respect to their RKS membership status.',
  },
  {
    afterBold:
      'Robust communication will be established between each partner and the ministry to receive notifications about all our events and outreaches as we progress.',
  },
];

export const PARTNERSHIP_CURRENCIES = ['Naira', 'USD', 'GBP', 'EURO'] as const;

export const PARTNERSHIP_FREQUENCIES = [
  'Monthly',
  'Bi-Monthly',
  'Quarterly',
  'Annually',
  'One off payment',
] as const;

export const PARTNERSHIP_COMM_CHANNELS = ['SMS', 'Call', 'Email', 'Whatsapp'] as const;

export const PARTNERSHIP_PHONE_CODES = [
  { code: '+234', label: 'Nigeria (+234)' },
  { code: '+44', label: 'United Kingdom (+44)' },
  { code: '+1', label: 'USA / Canada (+1)' },
  { code: '+233', label: 'Ghana (+233)' },
  { code: '+27', label: 'South Africa (+27)' },
  { code: '+256', label: 'Uganda (+256)' },
  { code: '+254', label: 'Kenya (+254)' },
] as const;

export const PARTNERSHIP_OFFLINE_DETAILS = {
  intro:
    'You can make direct transfers to any of the following bank accounts listed below depending on your currency.',
  bankName: 'Guaranty Trust Bank',
  accountName: 'RCN Ministry Warri',
  gtbAccounts: [
    { label: 'Naira Account Number', number: '0685087438' },
    { label: 'Dollar Account Number', number: '0685087445' },
    { label: 'Pounds Account Number', number: '0685087452' },
    { label: 'Euros Account Number', number: '0685087469' },
  ],
  otherOptions: [
    'PayPal – @RCNWarri',
    'TapTap, WorldRemit, Remitly, etc',
  ],
  usaCanada: {
    heading: 'USA and Canada:',
    zelle: 'RCNMinistryWarri@gmail.com',
    cashApp: '$RCNWarri',
    bankLabel: 'Also you can send to these bank details:',
    bankName: 'JPMorgan Chase Bank NA',
    accountNumber: '000000763677603',
  },
  ghana: {
    heading: 'Ghana:',
    lines: [
      'GCB Bank PLC',
      'PAPPS Transfer',
      'Remnant Christian Network Warri',
      '2034483129',
      'First Bank',
    ],
  },
};

export const PARTNERSHIP_SCROLL_TARGETS: Record<PartnershipSectionId, string> = {
  'partner-with-us': 'partnership-hero',
  'about-rks': 'about-rks',
  'rks-mission-vision': 'rks-mission-vision',
  'rks-objectives': 'rks-objectives',
  'rks-committee': 'rks-committee',
  'partnership-commitment': 'partnership-commitment',
  'partnership-registration': 'partnership-registration',
  'make-partnership-payment': 'make-partnership-payment',
  'submit-payment-receipt': 'submit-payment-receipt',
};
