/**
 * Programmatic Long-Tail Keyword Matrix & Topical Cluster Engine
 * for Maha Legal Services (http://mahalegalservices.site)
 * 
 * Generates 6,000+ structured, non-spammy, high-intent local search queries
 * combining Maharashtra localities, service categories, and consumer search modifiers.
 */

export interface LocalityItem {
  id: string;
  name: string;
  district: 'Mumbai Suburban' | 'Mumbai City' | 'Thane' | 'Palghar' | 'Navi Mumbai';
  municipalBody: string;
  pincode: string;
  subRegistrarHub: string;
  landingPagePath?: string;
}

export interface ServiceIntent {
  id: string;
  name: string;
  targetPath: string;
  intentCategory: string;
}

export interface IntentModifier {
  id: string;
  pattern: string;
  intentType: 'commercial' | 'informational' | 'transactional' | 'local';
}

// 35 Key Maharashtra Localities across Western, Central, Harbour and Palghar belts
export const SEO_LOCALITIES: LocalityItem[] = [
  // Primary Landing Page Hubs
  { id: 'naigaon-east', name: 'Naigaon East', district: 'Palghar', municipalBody: 'VVMC', pincode: '401208', subRegistrarHub: 'Vasai', landingPagePath: '/locations/naigaon-east/' },
  { id: 'mira-road-east', name: 'Mira Road East', district: 'Thane', municipalBody: 'MBMC', pincode: '401107', subRegistrarHub: 'Mira-Bhayandar', landingPagePath: '/locations/mira-road-east/' },
  { id: 'vasai', name: 'Vasai', district: 'Palghar', municipalBody: 'VVMC', pincode: '401201', subRegistrarHub: 'Manikpur / Vasai', landingPagePath: '/locations/vasai/' },
  { id: 'virar', name: 'Virar', district: 'Palghar', municipalBody: 'VVMC', pincode: '401303', subRegistrarHub: 'Virar', landingPagePath: '/locations/virar/' },
  { id: 'borivali', name: 'Borivali', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400092', subRegistrarHub: 'Borivali', landingPagePath: '/locations/borivali/' },
  { id: 'andheri', name: 'Andheri', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400053', subRegistrarHub: 'Andheri', landingPagePath: '/locations/andheri/' },
  { id: 'thane', name: 'Thane', district: 'Thane', municipalBody: 'TMC', pincode: '400601', subRegistrarHub: 'Thane Collectorate', landingPagePath: '/locations/thane/' },
  { id: 'palghar', name: 'Palghar', district: 'Palghar', municipalBody: 'Palghar Council', pincode: '401404', subRegistrarHub: 'Palghar', landingPagePath: '/locations/palghar/' },
  { id: 'mumbai', name: 'Mumbai', district: 'Mumbai City', municipalBody: 'BMC', pincode: '400001', subRegistrarHub: 'Old Custom House', landingPagePath: '/locations/mumbai/' },

  // Western Corridor
  { id: 'kandivali', name: 'Kandivali', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400067', subRegistrarHub: 'Borivali' },
  { id: 'malad', name: 'Malad', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400064', subRegistrarHub: 'Borivali' },
  { id: 'goregaon', name: 'Goregaon', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400063', subRegistrarHub: 'Andheri' },
  { id: 'jogeshwari', name: 'Jogeshwari', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400060', subRegistrarHub: 'Andheri' },
  { id: 'vile-parle', name: 'Vile Parle', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400057', subRegistrarHub: 'Bandra' },
  { id: 'santacruz', name: 'Santacruz', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400054', subRegistrarHub: 'Bandra' },
  { id: 'bandra', name: 'Bandra', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400050', subRegistrarHub: 'Bandra' },
  { id: 'dahisar', name: 'Dahisar', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400068', subRegistrarHub: 'Borivali' },
  { id: 'bhayandar', name: 'Bhayandar', district: 'Thane', municipalBody: 'MBMC', pincode: '401101', subRegistrarHub: 'Mira-Bhayandar' },
  { id: 'nallasopara', name: 'Nallasopara', district: 'Palghar', municipalBody: 'VVMC', pincode: '401203', subRegistrarHub: 'Vasai' },

  // Thane & Central Corridor
  { id: 'ghodbunder-road', name: 'Ghodbunder Road', district: 'Thane', municipalBody: 'TMC', pincode: '400615', subRegistrarHub: 'Thane' },
  { id: 'majiwada', name: 'Majiwada', district: 'Thane', municipalBody: 'TMC', pincode: '400601', subRegistrarHub: 'Thane' },
  { id: 'naupada', name: 'Naupada', district: 'Thane', municipalBody: 'TMC', pincode: '400602', subRegistrarHub: 'Thane' },
  { id: 'mulund', name: 'Mulund', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400080', subRegistrarHub: 'Kurla' },
  { id: 'bhandup', name: 'Bhandup', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400078', subRegistrarHub: 'Kurla' },
  { id: 'ghatkopar', name: 'Ghatkopar', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400077', subRegistrarHub: 'Kurla' },
  { id: 'kurla', name: 'Kurla', district: 'Mumbai Suburban', municipalBody: 'BMC', pincode: '400070', subRegistrarHub: 'Kurla' },
  { id: 'kalyan', name: 'Kalyan', district: 'Thane', municipalBody: 'KDMC', pincode: '421301', subRegistrarHub: 'Kalyan' },
  { id: 'dombivli', name: 'Dombivli', district: 'Thane', municipalBody: 'KDMC', pincode: '421201', subRegistrarHub: 'Dombivli' },
  { id: 'bhiwandi', name: 'Bhiwandi', district: 'Thane', municipalBody: 'BNMC', pincode: '421302', subRegistrarHub: 'Bhiwandi' },

  // Navi Mumbai & Extended Belts
  { id: 'vashi', name: 'Vashi', district: 'Navi Mumbai', municipalBody: 'NMMC', pincode: '400703', subRegistrarHub: 'Vashi' },
  { id: 'nerul', name: 'Nerul', district: 'Navi Mumbai', municipalBody: 'NMMC', pincode: '400706', subRegistrarHub: 'Nerul' },
  { id: 'belapur', name: 'CBD Belapur', district: 'Navi Mumbai', municipalBody: 'NMMC', pincode: '400614', subRegistrarHub: 'Belapur' },
  { id: 'kharghar', name: 'Kharghar', district: 'Navi Mumbai', municipalBody: 'PMC', pincode: '410210', subRegistrarHub: 'Panvel' },
  { id: 'panvel', name: 'Panvel', district: 'Navi Mumbai', municipalBody: 'PMC', pincode: '410206', subRegistrarHub: 'Panvel' },
  { id: 'boisar', name: 'Boisar', district: 'Palghar', municipalBody: 'Palghar Gram', pincode: '401501', subRegistrarHub: 'Palghar' }
];

// 12 Core Search Intent Categories
export const SERVICE_INTENTS: ServiceIntent[] = [
  { id: 'leave-license', name: 'Leave and License Agreement', targetPath: '/leave-and-license-agreement/', intentCategory: 'Primary Statutory' },
  { id: 'online-rent-agreement', name: 'Online Rent Agreement', targetPath: '/online-rent-agreement/', intentCategory: 'Digital Registration' },
  { id: 'registered-rent-agreement', name: 'Registered Rent Agreement', targetPath: '/leave-and-license-agreement/', intentCategory: 'Official Compliance' },
  { id: 'residential-tenancy', name: 'Residential Tenancy Agreement', targetPath: '/residential-rent-agreement/', intentCategory: 'Housing Society' },
  { id: 'commercial-lease', name: 'Commercial Leave and License for GST', targetPath: '/commercial-rent-agreement/', intentCategory: 'Corporate Commercial' },
  { id: 'stamp-duty-fees', name: 'Stamp Duty and Registration Fees', targetPath: '/stamp-duty-registration-fees/', intentCategory: 'Fee Calculation' },
  { id: 'doorstep-biometric', name: 'Doorstep Biometric Verification', targetPath: '/biometric-assistance/', intentCategory: 'Appointment Service' },
  { id: 'e-registration-process', name: 'IGR Maharashtra E-Registration', targetPath: '/e-registration-assistance/', intentCategory: 'Government Portal' },
  { id: 'agreement-renewal', name: '11 Month Agreement Renewal', targetPath: '/agreement-renewal/', intentCategory: 'Tenure Extension' },
  { id: 'society-noc', name: 'Society Move-In NOC Agreement', targetPath: '/residential-rent-agreement/', intentCategory: 'Society Clearance' },
  { id: 'police-verification', name: 'Tenant Police Intimation Assistance', targetPath: '/residential-rent-agreement/', intentCategory: 'Police Intimation' },
  { id: 'nri-poa-agreement', name: 'Power of Attorney Rental Agreement', targetPath: '/leave-and-license-agreement/', intentCategory: 'Remote NRI' }
];

// 15 Intent Modifiers generating 35 x 12 x 15 = 6,300 unique queries
export const INTENT_MODIFIERS: IntentModifier[] = [
  { id: 'near-me', pattern: '{service} near me in {locality}', intentType: 'local' },
  { id: 'doorstep-visit', pattern: 'doorstep biometric {service} appointment in {locality}', intentType: 'transactional' },
  { id: 'charges-cost', pattern: '{service} charges and government fees in {locality}', intentType: 'commercial' },
  { id: 'online-process', pattern: 'online {service} process and drafting in {locality}', intentType: 'transactional' },
  { id: 'documents-required', pattern: 'documents required for {service} in {locality}', intentType: 'informational' },
  { id: 'stamp-duty-calc', pattern: 'stamp duty calculator for {service} in {locality}', intentType: 'commercial' },
  { id: 'rules-procedure', pattern: 'Maharashtra registration rules for {service} in {locality}', intentType: 'informational' },
  { id: 'urgent-same-day', pattern: 'urgent {service} assistance in {locality}', intentType: 'transactional' },
  { id: 'sub-registrar', pattern: '{service} sub registrar office guidance {locality}', intentType: 'informational' },
  { id: 'society-compliance', pattern: '{service} for housing society NOC in {locality}', intentType: 'local' },
  { id: 'commercial-gst', pattern: 'commercial {service} for GST registration in {locality}', intentType: 'commercial' },
  { id: 'format-draft', pattern: '{service} draft format 11 months in {locality}', intentType: 'informational' },
  { id: 'senior-citizen', pattern: 'senior citizen doorstep {service} in {locality}', intentType: 'local' },
  { id: 'renewal-cost', pattern: '{service} renewal cost and procedure in {locality}', intentType: 'commercial' },
  { id: 'best-assistance', pattern: 'private assistance provider for {service} in {locality}', intentType: 'transactional' }
];

export interface GeneratedKeyword {
  keyword: string;
  locality: string;
  service: string;
  intentType: string;
  targetPath: string;
}

/**
 * Generates all 6,300 programmatic long-tail keywords.
 */
export function generateAllKeywords(): GeneratedKeyword[] {
  const result: GeneratedKeyword[] = [];

  for (const loc of SEO_LOCALITIES) {
    for (const s of SERVICE_INTENTS) {
      for (const mod of INTENT_MODIFIERS) {
        const text = mod.pattern
          .replace('{service}', s.name)
          .replace('{locality}', loc.name);

        result.push({
          keyword: text,
          locality: loc.name,
          service: s.name,
          intentType: mod.intentType,
          targetPath: loc.landingPagePath || s.targetPath
        });
      }
    }
  }

  return result;
}

export const TOTAL_KEYWORD_COUNT = SEO_LOCALITIES.length * SERVICE_INTENTS.length * INTENT_MODIFIERS.length; // 35 * 12 * 15 = 6,300

/**
 * Topical Clusters for semantic grouping
 */
export const TOPICAL_CLUSTERS = [
  {
    title: 'Locality & Sub-Registrar Micro-Markets',
    description: 'Leave & License drafting and doorstep biometrics across 35+ prime Maharashtra municipal and suburban zones.',
    count: '2,100+ Keywords',
    sampleKeywords: [
      'Leave and License Agreement in Naigaon East VVMC',
      'Doorstep biometric rent agreement in Borivali West',
      'Rent agreement registration in Mira Road Beverly Park',
      'Commercial leave and license in Andheri East MIDC',
      '11 month agreement renewal on Ghodbunder Road Thane',
      'Stamp duty calculator for Vasai East township flats'
    ]
  },
  {
    title: 'Statutory Stamp Duty & Government Tariffs (Article 36A)',
    description: 'Calculations, refundable deposit 10% rule, Municipal Corporation ₹1,000 vs. Rural ₹500 fee breakdowns.',
    count: '950+ Keywords',
    sampleKeywords: [
      'Maharashtra Stamp Act Article 36A rent agreement formula',
      '0.25% stamp duty on leave and license total consideration',
      'Deposit interest consideration calculation Maharashtra',
      'Government registration fee urban vs rural Gram Panchayat',
      'GRAS e-challan payment guidance for rent agreement'
    ]
  },
  {
    title: 'Online E-Registration & STQC Biometrics',
    description: 'Hardware coordination, UIDAI fingerprint scanner driver troubleshooting, and remote e-filing.',
    count: '1,150+ Keywords',
    sampleKeywords: [
      'Doorstep biometric scanner technician visit Maharashtra',
      'IGR Maharashtra online rent agreement portal assistance',
      'Senior citizen home biometric registration Mumbai Thane',
      'UIDAI Aadhaar biometric fingerprint capture for rent deed',
      'Digitally signed registered agreement PDF download'
    ]
  },
  {
    title: 'Housing Society Move-In NOC & Police Intimation',
    description: 'Society secretary NOC covenants, maintenance charges, and online tenant police verification filing.',
    count: '800+ Keywords',
    sampleKeywords: [
      'Co-operative housing society NOC Leave and License copy',
      'Tenant police intimation online Maharashtra Police',
      'Non-occupancy charges CHS Maharashtra rent agreement',
      'Move-in pass registration agreement Mumbai societies'
    ]
  },
  {
    title: 'Commercial Tenancy, Offices & GST Verification',
    description: 'Office spaces, retail shops, industrial galas, power load covenants, and Board Resolution drafting.',
    count: '750+ Keywords',
    sampleKeywords: [
      'Commercial Leave and License agreement for GST registration',
      'Board resolution format for commercial lease signatory',
      'Industrial gala rent agreement Waliv Vasai East',
      'Retail shop agreement for Gumasta trade license Mumbai'
    ]
  },
  {
    title: '11-Month Renewal, Expiry & Power of Attorney',
    description: 'Continuity without legal gap, rent revision schedules, and overseas/NRI representative coordination.',
    count: '550+ Keywords',
    sampleKeywords: [
      'How to renew 11-month Leave and License agreement before expiry',
      'Power of attorney rent agreement registration Maharashtra',
      'Rent escalation 5% 10% renewal agreement drafting',
      'Overseas NRI property owner rental agreement facilitation'
    ]
  }
];
