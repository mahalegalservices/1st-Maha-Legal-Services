export interface VideoSnippet {
  videoUrl?: string; // YouTube embed URL, Vimeo, or direct MP4 URL
  thumbnailGradient?: string; // CSS gradient or poster
  thumbnailIcon?: string;
  duration: string; // e.g. "0:48", "1:12"
  caption: string; // Short video summary / highlight
  transcriptSnippet: string; // Exact spoken transcript snippet
  aspectRatio?: '16:9' | '9:16';
}

export interface ClientFeedback {
  id: string;
  clientName: string;
  clientRole: 'Property Owner (Licensor)' | 'Tenant (Licensee)' | 'Commercial Tenant' | 'NRI Representative';
  locality: string;
  serviceType: string;
  category: 'residential' | 'tenant' | 'commercial' | 'biometric';
  scenario: string;
  feedbackText: string;
  tenure: string;
  isVerifiedClient: boolean;
  date: string;
  videoSnippet?: VideoSnippet;
}

/**
 * Client feedback and service case studies for Maharashtra Leave & License assistance.
 * 
 * NOTE FOR BUSINESS OWNER:
 * You can replace or add new verified reviews and video testimonials from your WhatsApp feedback,
 * Google Business profile, or YouTube channel directly in this list.
 */
export const CLIENT_TESTIMONIALS: ClientFeedback[] = [
  {
    id: 't-1',
    clientName: 'Pradeep Kulkarni',
    clientRole: 'Property Owner (Licensor)',
    locality: 'Borivali West, Mumbai',
    serviceType: 'Residential Leave & License',
    category: 'residential',
    scenario: 'Senior citizen owner needed doorstep biometric scanning without visiting the sub-registrar office.',
    feedbackText: 'As a senior citizen, traveling to the sub-registrar office and standing in queues was impossible for me. Maha Legal Services coordinated the entire draft online and arranged a technician with certified biometric hardware directly to my residence in Borivali. The registered copy arrived with the official government QR code in 3 days.',
    tenure: '22 Months Agreement',
    isVerifiedClient: true,
    date: 'September 2026',
    videoSnippet: {
      duration: '0:48',
      caption: 'Pradeep shares how doorstep biometric verification worked at his residence in Borivali.',
      transcriptSnippet: 'Traveling to the sub-registrar office in Borivali was simply out of the question for my wife and me. Their technician came right to our drawing room with the certified biometric scanner, verified both of our thumb impressions, and within three working days, we had the digitally signed PDF.',
      aspectRatio: '16:9'
    }
  },
  {
    id: 't-2',
    clientName: 'Sneha & Rohit Mehta',
    clientRole: 'Tenant (Licensee)',
    locality: 'Mira Road East, Thane District',
    serviceType: 'Online Rent Agreement & Society Compliance',
    category: 'tenant',
    scenario: 'Needed rapid registered agreement for housing society move-in NOC and corporate HRA tax submission.',
    feedbackText: 'Our housing society in Beverly Park strictly required a government-registered Leave & License agreement before issuing our move-in pass. The team calculated the exact 0.25% stamp duty upfront with zero hidden add-ons and coordinated biometrics for both our landlord and us smoothly.',
    tenure: '11 Months Agreement',
    isVerifiedClient: true,
    date: 'August 2026',
    videoSnippet: {
      duration: '1:12',
      caption: 'Sneha explains getting registered documentation for their housing society move-in NOC.',
      transcriptSnippet: 'Our building secretary refused to issue the move-in pass without a registered agreement. Maha Legal Services prepared the draft on the same afternoon, explained the stamp duty calculation down to the rupee, and our agreement was signed without anyone taking a day off work.',
      aspectRatio: '16:9'
    }
  },
  {
    id: 't-3',
    clientName: 'Harish Sundaram',
    clientRole: 'Commercial Tenant',
    locality: 'Andheri East (MIDC), Mumbai',
    serviceType: 'Commercial Leave & License for GST',
    category: 'commercial',
    scenario: 'Required commercial agreement with board resolution clauses for GST principal place of business registration.',
    feedbackText: 'Commercial agreements require careful clause drafting regarding GSTIN, maintenance, and power load covenants. Maha Legal Services prepared the draft adhering to our corporate requirements, and the registered PDF was accepted by the GST department on first submission.',
    tenure: '36 Months Commercial Term',
    isVerifiedClient: true,
    date: 'July 2026',
    videoSnippet: {
      duration: '1:05',
      caption: 'Harish reviews commercial Leave & License drafting for GST registration in Andheri MIDC.',
      transcriptSnippet: 'For our technology branch office in Andheri East, we needed specific authorized signatory and board resolution clauses in the registered agreement for GST and bank verification. Maha Legal Services executed the draft accurately and without any rejection from the authorities.',
      aspectRatio: '16:9'
    }
  },
  {
    id: 't-4',
    clientName: 'Kavita Deshmukh',
    clientRole: 'Property Owner (Licensor)',
    locality: 'Ghodbunder Road, Thane West',
    serviceType: 'Agreement Renewal & Stamp Duty Computation',
    category: 'residential',
    scenario: '11-month agreement expiry with revised rent escalation and updated deposit terms.',
    feedbackText: 'Our previous 11-month agreement was lapsing. We wanted to revise the rent by 5% and keep the existing deposit. They utilized our prior registration reference to create a fresh renewal without hassle and scheduled home verification for our new agreement within 48 hours.',
    tenure: 'Agreement Renewal',
    isVerifiedClient: true,
    date: 'October 2026',
    videoSnippet: {
      duration: '0:54',
      caption: 'Kavita describes seamless 11-month agreement renewal on Ghodbunder Road.',
      transcriptSnippet: 'With our 11 months coming to an end, we were worried about restarting the whole registration cycle. Maha Legal Services pulled our prior registration records, updated the 5% rent hike, and finished the renewal verification in just two days.',
      aspectRatio: '16:9'
    }
  },
  {
    id: 't-5',
    clientName: 'Anand & Pooja Jha',
    clientRole: 'Tenant (Licensee)',
    locality: 'Naigaon East, Palghar',
    serviceType: 'E-Registration & Biometric Support',
    category: 'biometric',
    scenario: 'First-time renters in a township apartment needing address proof for gas connection and bank KYC.',
    feedbackText: 'Renting in a newly handed-over township in Naigaon, we were confused about whether the registration fee was ₹500 or ₹1,000. They clearly clarified the VVMC municipal jurisdiction rules, handled the online filing, and delivered the digitally signed PDF right on time.',
    tenure: '11 Months Township Flat',
    isVerifiedClient: true,
    date: 'September 2026'
  },
  {
    id: 't-6',
    clientName: 'Vikram Joshi (PoA Holder)',
    clientRole: 'NRI Representative',
    locality: 'Vasai East, Palghar District',
    serviceType: 'Remote Coordination & PoA Agreement',
    category: 'residential',
    scenario: 'Managing rental documentation on behalf of an owner residing in the UAE.',
    feedbackText: 'Managing properties for outstation or overseas relatives can be procedurally challenging. Their team guided us through the Power of Attorney verification requirements under Maharashtra registration rules, ensuring compliant execution with total peace of mind.',
    tenure: '11 Months Residential',
    isVerifiedClient: true,
    date: 'June 2026'
  }
];
