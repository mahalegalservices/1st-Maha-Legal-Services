export interface ServiceDetail {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  tagline: string;
  metaDescription: string;
  iconName: string;
  summary: string;
  whoNeedsThis: string[];
  keySteps: { title: string; desc: string }[];
  faqs: { question: string; answer: string }[];
  disclaimerNote: string;
}

export interface LocationDetail {
  slug: string;
  path: string;
  name: string;
  region: string;
  jurisdictionInfo: string;
  nearbyHubs: { name: string; path: string }[];
  postalContext: string;
  localIntro: string;
  popularPropertyTypes: string[];
  serviceAvailability: string;
  biometricNote: string;
  faqs: { question: string; answer: string }[];
}

export const SERVICES_LIST: ServiceDetail[] = [
  {
    slug: 'leave-and-license-agreement',
    path: '/leave-and-license-agreement/',
    title: 'Maharashtra Leave & License Agreement Assistance',
    shortTitle: 'Leave & License Agreement',
    tagline: 'Standardized, compliant documentation assistance for landlords and licensees across Maharashtra.',
    metaDescription: 'Assistance with Maharashtra Leave & License agreements. Expert drafting, e-registration procedural guidance, stamp duty calculation, and appointment setup.',
    iconName: 'FileCheck',
    summary: 'A Leave & License agreement is the statutory instrument recognized under Section 24 and Chapter VII of the Maharashtra Rent Control Act, 1999. In Maharashtra, registering this agreement is mandatory under Section 55 of the Act. We provide end-to-end procedural guidance from drafting terms to biometric coordination.',
    whoNeedsThis: [
      'Property owners (Licensors) leasing flats, apartments, or bungalows',
      'Tenants (Licensees) requiring registered proof of residence for bank accounts, gas connection, or passport',
      'Co-operative Housing Societies demanding registered agreement copies for NOC compliance',
      'Non-resident Indian (NRI) owners managing property through authorized representatives'
    ],
    keySteps: [
      { title: 'Information & Document Review', desc: 'Share draft terms, landlord and tenant details, electricity bill/Index II for address verification.' },
      { title: 'Drafting & Clause Customization', desc: 'Preparation of the standardized Maharashtra agreement draft including lock-in periods, notice terms, and maintenance covenants.' },
      { title: 'Government Fee Estimation', desc: 'Accurate computation of statutory stamp duty (0.25%) and registration fees (Rs 1,000/500) via official channels.' },
      { title: 'E-Registration & Biometrics', desc: 'Coordination of UIDAI Aadhaar e-verification or appointment coordination where applicable.' },
      { title: 'Official Registered Copy', desc: 'Assistance in tracking government approval and obtaining the digitally signed registered PDF agreement.' }
    ],
    faqs: [
      {
        question: 'Is registration of a Leave and License agreement mandatory in Maharashtra?',
        answer: 'Yes. Under Section 55 of the Maharashtra Rent Control Act, 1999, every agreement for leave and license or tenancy entered into between a landlord and a tenant or licensee must be in writing and registered under the Registration Act, 1908. The responsibility of registration lies primarily on the landlord.'
      },
      {
        question: 'Can the agreement be registered online without visiting a sub-registrar office?',
        answer: 'Yes, Maharashtra operates an e-Registration module via the Department of Registration & Stamps (IGR Maharashtra) allowing biometric Aadhaar verification from supported computers with certified fingerprint scanners, eliminating the physical queue at the Joint Sub-Registrar office.'
      },
      {
        question: 'What is the standard validity period for a Leave & License agreement?',
        answer: 'Typically, residential agreements are executed for 11 months, 22 months, or up to 60 months. Agreements exceeding 60 months are categorized under lease deeds with differing stamp duty schedules.'
      }
    ],
    disclaimerNote: 'Official stamp duty and registration fees are statutory government levies. Maha Legal Services provides independent procedural and drafting facilitation and is not a government agency.'
  },
  {
    slug: 'online-rent-agreement',
    path: '/online-rent-agreement/',
    title: 'Online Rent Agreement Assistance in Maharashtra',
    shortTitle: 'Online Rent Agreement',
    tagline: 'Fast, remote drafting and e-filing coordination from the comfort of your home.',
    metaDescription: 'Complete online rent agreement documentation in Maharashtra. Remote drafting, Aadhaar biometric coordination, and certified copy retrieval assistance.',
    iconName: 'Laptop',
    summary: 'Skip the inconvenience of travel and physical sub-registrar queues. We guide both landlords and tenants through the state-approved online Leave & License workflow, managing draft creation, party verification, and appointment setups.',
    whoNeedsThis: [
      'Busy working professionals with limited time to visit government sub-registrar offices',
      'Landlords and tenants residing in different cities or states within India',
      'Families seeking doorstep biometric hardware assistance in supported localities',
      'Tenants requiring quick official documentation for company HRA claims'
    ],
    keySteps: [
      { title: 'Digital Submission', desc: 'Submit basic party particulars, property details, and agreement terms via our secure form or WhatsApp.' },
      { title: 'Draft Verification', desc: 'Review the legal clauses, rent schedule, deposit terms, and party names for spell-check accuracy.' },
      { title: 'Biometric Verification Scheduling', desc: 'Schedule doorstep biometric scanning (in supported areas) or remote online verification guidance.' },
      { title: 'Sub-Registrar Approval Tracking', desc: 'Monitor the status on the IGR Maharashtra portal until the Joint Sub-Registrar approves the submission.' }
    ],
    faqs: [
      {
        question: 'Are Aadhaar cards required for online rent agreement registration?',
        answer: 'Yes. For the online e-registration system of the Maharashtra Government, both the Licensor (Owner), Licensee (Tenant), and two witnesses must possess valid Aadhaar numbers linked to fingerprint biometrics.'
      },
      {
        question: 'How long does online registration take?',
        answer: 'Drafting and biometric verification can usually be scheduled within 24 to 48 hours. After biometric submission, the government Sub-Registrar office typically approves and issues the digitally signed copy within 2 to 4 working days, subject to government server and departmental workload.'
      }
    ],
    disclaimerNote: 'We facilitate procedural submission through official government portals. We cannot alter official government server processing speeds or departmental verification timelines.'
  },
  {
    slug: 'residential-rent-agreement',
    path: '/residential-rent-agreement/',
    title: 'Residential Rental Agreement Assistance',
    shortTitle: 'Residential Rental Agreement',
    tagline: 'Comprehensive documentation support tailored specifically for flats, housing society apartments, and independent homes.',
    metaDescription: 'Residential rental agreement assistance in Maharashtra. Protect landlord and tenant interests with properly structured clauses and society compliance.',
    iconName: 'Home',
    summary: 'Renting a home in Maharashtra involves specific local housing society regulations, police intimation requirements, and statutory rent control provisions. We help ensure your residential agreement covers all essential conditions clearly.',
    whoNeedsThis: [
      'Apartment owners in Co-operative Housing Societies (CHS)',
      'Tenants moving into rented premises needing society move-in approvals',
      'Landlords seeking standard clauses for painting, appliance upkeep, and lock-in durations',
      'Expats or relocation candidates seeking compliant local residential proof'
    ],
    keySteps: [
      { title: 'Society & Tenancy Clause Structuring', desc: 'Incorporate society maintenance guidelines, parking allocations, and pet policies.' },
      { title: 'Identity & Address Document Gathering', desc: 'Assist in checking valid residential utility bills and PAN/Aadhaar compliance.' },
      { title: 'Execution & Registration Filing', desc: 'Assist in submitting through the IGR Maharashtra portal with government stamp duty.' },
      { title: 'Police Verification Guidance', desc: 'Provide instructions on filing the mandatory tenant police verification with Maharashtra Police.' }
    ],
    faqs: [
      {
        question: 'Does the residential agreement include tenant police verification?',
        answer: 'Police verification is a separate statutory requirement enforced by local police commissionerates across Maharashtra. While our primary service is agreement documentation and registration assistance, we guide clients on how to complete the online tenant police intimation.'
      },
      {
        question: 'Can society non-occupancy charges be mentioned in the agreement?',
        answer: 'Yes, clear clauses can be added specifying whether the licensor or licensee bears monthly society maintenance charges and statutory non-occupancy charges.'
      }
    ],
    disclaimerNote: 'Housing society by-laws vary. Our documentation assistance ensures standard legal alignment without replacing society-specific permissions.'
  },
  {
    slug: 'commercial-rent-agreement',
    path: '/commercial-rent-agreement/',
    title: 'Commercial Rental Agreement Assistance',
    shortTitle: 'Commercial Rental Agreement',
    tagline: 'Tailored Leave & License drafting for retail shops, offices, warehouses, and industrial spaces.',
    metaDescription: 'Commercial rent agreement assistance in Maharashtra. Custom commercial clauses, GST details, power load specs, and registration process guidance.',
    iconName: 'Building2',
    summary: 'Commercial tenancies involve substantial investments, fit-out periods, GST implications, municipal trade license compliance, and clear indemnity provisions. We assist business owners and property holders in preparing robust documentation.',
    whoNeedsThis: [
      'Retail shop owners and franchise operators needing agreements for Shop & Establishment (Gumasta) license',
      'Corporate office tenants requiring registered agreements for GST registration and bank accounts',
      'Warehouse and logistics hub operators across Thane, Bhiwandi, Vasai, and Palghar belts',
      'Commercial property investors leasing office units in Mumbai, BKC, and Navi Mumbai'
    ],
    keySteps: [
      { title: 'Commercial Term Customization', desc: 'Drafting rent escalation schedules (e.g. 5% annually), fit-out rent-free periods, and signage rights.' },
      { title: 'GST & Corporate Entity Details', desc: 'Verifying authorized signatory resolutions, Board Resolutions, and GSTIN representation.' },
      { title: 'Stamp Duty Computation', desc: 'Computing applicable commercial stamp duties based on tenure and advance considerations.' },
      { title: 'Registration Execution', desc: 'Assisting in scheduling the biometric or sub-registrar appointment as suited to corporate entities.' }
    ],
    faqs: [
      {
        question: 'Can a registered commercial Leave & License agreement be used to obtain a GST number?',
        answer: 'Yes. A registered Leave & License agreement accompanied by the property electricity bill is recognized by the GST department and municipal authorities as valid principal place of business proof.'
      },
      {
        question: 'What if a company is signing the commercial agreement?',
        answer: 'If one or both parties is a Private Limited company or LLP, a Board Resolution or Partner Authorization Letter naming the authorized signatory is required alongside the signatory’s Aadhaar and PAN.'
      }
    ],
    disclaimerNote: 'Commercial lease deeds exceeding 5 years (60 months) require deed registration under distinct stamp slabs. We advise on Leave & License arrangements up to 60 months.'
  },
  {
    slug: 'stamp-duty-registration-fees',
    path: '/stamp-duty-registration-fees/',
    title: 'Maharashtra Stamp Duty & Registration Fee Guide',
    shortTitle: 'Stamp Duty & Fee Guide',
    tagline: 'Transparent statutory fee calculations under Maharashtra Stamp Act Article 36A.',
    metaDescription: 'Complete guide to Maharashtra Leave and License stamp duty (0.25%) and registration fees (Rs 1,000 / Rs 500). Interactive calculator and legal breakdown.',
    iconName: 'Calculator',
    summary: 'Understanding government charges shouldn’t be confusing. We demystify the exact calculation formulas established under the Maharashtra Stamp Act 1958 (Article 36A), explaining how security deposits, monthly rent, and municipal jurisdiction influence your official fees.',
    whoNeedsThis: [
      'Tenants and landlords budgeting agreement costs before signing',
      'Parties deciding how to split statutory registration and stamp duty expenses',
      'Real estate brokers assisting clients with accurate statutory cost breakdowns'
    ],
    keySteps: [
      { title: 'Calculate Monthly Rent Total', desc: 'Multiply monthly license fee by agreement tenure (e.g., 11 months or 24 months).' },
      { title: 'Compute Deposit Consideration', desc: 'Factor in 10% per annum on refundable deposit + 100% of non-refundable deposits.' },
      { title: 'Apply 0.25% Stamp Duty Rate', desc: 'Compute 0.25% of total consideration, subject to minimum statutory rounds.' },
      { title: 'Add Statutory Registration Fee', desc: 'Rs 1,000 for Municipal Corporation limits (BMC, TMC, VVMC, etc.) or Rs 500 for rural areas.' }
    ],
    faqs: [
      {
        question: 'Who is legally responsible for paying the stamp duty in Maharashtra?',
        answer: 'Under Section 55 of the Maharashtra Rent Control Act, 1999, the responsibility of ensuring the agreement is registered lies on the landlord. However, in practice, the agreement cost is mutually shared or borne by the licensee as decided in the contract terms.'
      },
      {
        question: 'Are there hidden charges added to government fees?',
        answer: 'No. Government stamp duty and registration fees are paid via government e-Challan / GRAS. Our private service fee for drafting, coordination, and biometric hardware assistance is quoted separately and transparently.'
      }
    ],
    disclaimerNote: 'Fee rates referenced are based on Maharashtra Stamp Act Article 36A. Figures are educational and may vary with statutory amendments.'
  },
  {
    slug: 'e-registration-assistance',
    path: '/e-registration-assistance/',
    title: 'Maharashtra E-Registration Process Assistance',
    shortTitle: 'E-Registration Process',
    tagline: 'Step-by-step facilitation through the official IGR Maharashtra electronic portal.',
    metaDescription: 'Step-by-step assistance with Maharashtra IGR e-registration. We assist with data entry, challan payment, Aadhaar validation, and status tracking.',
    iconName: 'ShieldCheck',
    summary: 'The Maharashtra Inspector General of Registration (IGR) pioneered citizen-friendly e-Registration for Leave & License agreements. However, technical requirements—such as biometric device drivers, Java/browser plugins, and precise data entry—often cause transaction failures. We handle the technical friction on your behalf.',
    whoNeedsThis: [
      'Individuals experiencing biometric scanner driver errors on government portals',
      'Parties wishing to avoid sub-registrar paperwork and standing in long queues',
      'Citizens seeking reliable support to avoid document rejections'
    ],
    keySteps: [
      { title: 'Portal Profile & Property Entry', desc: 'Accurate data input into the official IGR Maharashtra system.' },
      { title: 'Government E-Challan Generation', desc: 'Assistance in generating and paying the GRAS stamp duty and registration fee challan.' },
      { title: 'Biometric Capture & Thumb Verification', desc: 'Smooth execution of UIDAI Aadhaar biometric fingerprint capture.' },
      { title: 'Joint Sub-Registrar Review & Approval', desc: 'Real-time tracking of government audit and digital signature generation.' }
    ],
    faqs: [
      {
        question: 'What happens if biometric fingerprint verification fails during e-registration?',
        answer: 'If a senior citizen or individual experiences repeated biometric mismatches due to faint fingerprints, alternate verification methods or sub-registrar physical appointments can be arranged.'
      },
      {
        question: 'Is the digitally signed e-registration copy valid in court and banks?',
        answer: 'Yes. Documents registered through the Maharashtra IGR e-registration portal feature a digital signature and official government QR code, holding full legal evidentiary value under the Information Technology Act, 2000 and the Registration Act, 1908.'
      }
    ],
    disclaimerNote: 'We act as an independent documentation facilitator assisting citizens with the e-registration portal. We have no authority to approve or reject submissions, which rests solely with the government Sub-Registrar.'
  },
  {
    slug: 'biometric-assistance',
    path: '/biometric-assistance/',
    title: 'Biometric Appointment & Hardware Assistance',
    shortTitle: 'Biometric Assistance',
    tagline: 'Doorstep fingerprint verification assistance in supported localities across Maharashtra.',
    metaDescription: 'Doorstep biometric verification for online rent agreements in Mumbai, Thane, Vasai-Virar, and Palghar. Certified hardware and scheduling assistance.',
    iconName: 'Fingerprint',
    summary: 'Online e-registration requires STQC-certified optical fingerprint scanners and webcam photo verification conforming to UIDAI and IGR Maharashtra specifications. We coordinate appointment slots and doorstep technician visits in select coverage areas.',
    whoNeedsThis: [
      'Elderly landlords unable to commute to registration offices',
      'Busy working couples needing weekend or evening biometric appointments',
      'Users without personal STQC-certified biometric scanner equipment',
      'Multiple co-owners or witnesses needing coordinated time slots'
    ],
    keySteps: [
      { title: 'Pre-Check Aadhaar Linkage', desc: 'Confirm that active mobile numbers are linked with Aadhaar for OTP verification.' },
      { title: 'Slot & Location Booking', desc: 'Fix a mutually convenient date and time window for the doorstep visit.' },
      { title: 'On-Site Biometric & Photo Capture', desc: 'Our trained assistant arrives with certified biometric hardware and captures necessary verification.' },
      { title: 'Submission Confirmation', desc: 'Verify successful capture receipt before the technician departs.' }
    ],
    faqs: [
      {
        question: 'Is doorstep biometric service available everywhere in Maharashtra?',
        answer: 'Doorstep service is available by appointment in supported micro-markets including Mumbai, Thane, Mira Road, Vasai, Virar, Borivali, Andheri, and Palghar urban areas. For unsupported or remote areas, we provide guidance on alternative authorized centers.'
      },
      {
        question: 'Can the landlord and tenant complete biometrics separately at different times?',
        answer: 'Yes. The Maharashtra e-registration system allows asynchronous signing. The landlord can complete verification at their location, and the tenant can complete it at theirs, provided both are completed within the government workflow window.'
      }
    ],
    disclaimerNote: 'Doorstep visits are subject to staff availability, scheduled appointments, and verified locality coverage. Equipment is used strictly for authorized IGR verification.'
  },
  {
    slug: 'agreement-renewal',
    path: '/agreement-renewal/',
    title: 'Agreement Renewal & Expiry Assistance',
    shortTitle: 'Agreement Renewal',
    tagline: 'Timely re-registration and smooth continuity before your 11-month tenure lapses.',
    metaDescription: 'Renew your Maharashtra Leave & License agreement before expiry. Seamless drafting, updated rent revisions, and quick re-registration assistance.',
    iconName: 'RefreshCw',
    summary: 'Continuing a tenancy beyond the initial term without a renewed registered agreement exposes property owners to legal vulnerability and deprives tenants of valid address proof. We provide fast renewal assistance using your previous agreement details.',
    whoNeedsThis: [
      'Landlords and tenants nearing the end of an 11-month or 22-month agreement',
      'Parties agreeing to a rent escalation (e.g. 5% or 10%) or revised deposit',
      'Tenants requiring continuous uninterrupted address proof for school admissions or passport renewals'
    ],
    keySteps: [
      { title: 'Prior Agreement Review', desc: 'Provide previous registered document registration number for fast data retrieval.' },
      { title: 'Revised Terms Agreement', desc: 'Specify new monthly rent, revised duration, and any altered deposit figures.' },
      { title: 'Fresh Government Filing', desc: 'Compute new statutory stamp duty and file the fresh renewal agreement on IGR.' },
      { title: 'Fresh Biometric Sign-off', desc: 'Complete quick renewal biometric verification.' }
    ],
    faqs: [
      {
        question: 'Can an expired Leave and License agreement be backdated or extended on stamp paper?',
        answer: 'No. Maharashtra law mandates that each new term must be executed as a fresh registered agreement. Agreements cannot be backdated or legally extended through an informal stamp paper annexure.'
      },
      {
        question: 'How early before expiry should we initiate the renewal process?',
        answer: 'We recommend initiating the renewal process 15 to 30 days before the current agreement expiration date to ensure continuous legal coverage without gap.'
      }
    ],
    disclaimerNote: 'Renewal constitutes a new statutory transaction under Maharashtra law and requires fresh payment of statutory government stamp duty and registration fees.'
  }
];

export const LOCATIONS_LIST: LocationDetail[] = [
  {
    slug: 'naigaon-east',
    path: '/locations/naigaon-east/',
    name: 'Naigaon East',
    region: 'Palghar District / Vasai-Virar Sub-Region',
    jurisdictionInfo: 'Falls under the Vasai-Virar City Municipal Corporation (VVMC) and the Vasai Joint Sub-Registrar jurisdiction.',
    nearbyHubs: [
      { name: 'Vasai', path: '/locations/vasai/' },
      { name: 'Mira Road East', path: '/locations/mira-road-east/' },
      { name: 'Virar', path: '/locations/virar/' }
    ],
    postalContext: 'PIN Codes: 401208, 401202. Prominent residential hubs include Mittal Enclave, Parasnath Nagari, Juchandra, and Sunteck WestWorld.',
    localIntro: 'Naigaon East has experienced rapid residential growth with major modern township projects, attracting working professionals commuting toward Mumbai and Thane. Many first-time rental property investors here require transparent Leave & License documentation for both local and outstation tenants.',
    popularPropertyTypes: ['1 BHK and 2 BHK township flats', 'Studio apartments in newly developed gated societies', 'Rental properties near Naigaon railway station & Juchandra junction'],
    serviceAvailability: 'Doorstep biometric appointments and remote online documentation assistance are available across Naigaon East by prior appointment.',
    biometricNote: 'Doorstep biometric assistance is scheduled on designated weekly slots. Online remote verification guidance is available Monday through Saturday.',
    faqs: [
      {
        question: 'Are properties in Naigaon East subject to Municipal Corporation registration fees?',
        answer: 'Yes. Properties in Naigaon East fall within the Vasai-Virar City Municipal Corporation (VVMC) limits, so the statutory registration fee is Rs. 1,000 as mandated by the Maharashtra Government.'
      },
      {
        question: 'Can you assist with rental agreements for Sunteck WestWorld or Mittal Enclave in Naigaon East?',
        answer: 'Yes, we regularly assist owners and tenants in major Naigaon East residential complexes with compliant Leave & License drafting and e-registration coordination.'
      }
    ]
  },
  {
    slug: 'mira-road-east',
    path: '/locations/mira-road-east/',
    name: 'Mira Road East',
    region: 'Thane District / Western Suburbs Peripheral',
    jurisdictionInfo: 'Administered by the Mira-Bhayandar Municipal Corporation (MBMC) under the Joint Sub-Registrar Mira-Bhayandar office.',
    nearbyHubs: [
      { name: 'Borivali', path: '/locations/borivali/' },
      { name: 'Naigaon East', path: '/locations/naigaon-east/' },
      { name: 'Thane', path: '/locations/thane/' }
    ],
    postalContext: 'PIN Code: 401107. Key localities include Shanti Nagar, Beverly Park, Kanakia Spaces, Pleasant Park, and Silver Park.',
    localIntro: 'Mira Road East is one of the most vibrant rental destinations on the Western suburban corridor, offering excellent connectivity to Mumbai and Ghodbunder Road Thane. Given stringent housing society guidelines and active tenant verification norms by MBMC and local police, having a registered Leave & License agreement is strictly mandatory for peace of mind.',
    popularPropertyTypes: ['1 BHK, 2 BHK, and 3 BHK housing society apartments', 'Commercial retail shops along Kanakia Road and Mira-Bhayandar Road', 'Studio flats in older co-operative societies'],
    serviceAvailability: 'Doorstep biometric technician visits and online e-registration available across all Mira Road East sectors by appointment.',
    biometricNote: 'Same-day or next-day biometric slots are frequently available for Mira Road East residents upon timely submission of document copies.',
    faqs: [
      {
        question: 'Do housing societies in Mira Road East require police verification along with the agreement?',
        answer: 'Yes, almost all CHS in Mira Road East require a copy of the registered agreement and online police verification receipt before allowing tenant move-in.'
      },
      {
        question: 'Can an NRI owner living abroad execute a rent agreement for a flat in Mira Road East?',
        answer: 'Yes. An NRI landlord can execute the agreement either via authorized Power of Attorney (PoA) in India or through remote coordination as permitted under Maharashtra e-registration guidelines.'
      }
    ]
  },
  {
    slug: 'vasai',
    path: '/locations/vasai/',
    name: 'Vasai',
    region: 'Palghar District / MMR North',
    jurisdictionInfo: 'Governed by the Vasai-Virar City Municipal Corporation (VVMC) with Sub-Registrar offices at Vasai and Manikpur.',
    nearbyHubs: [
      { name: 'Naigaon East', path: '/locations/naigaon-east/' },
      { name: 'Virar', path: '/locations/virar/' },
      { name: 'Mira Road East', path: '/locations/mira-road-east/' }
    ],
    postalContext: 'PIN Codes: 401201 (Vasai West), 401202 (Vasai East). Major hubs include Manikpur, Evershine City, Ambadi Road, and Waliv Industrial Area.',
    localIntro: 'From historic residential neighborhoods in Vasai West to thriving industrial and residential clusters in Vasai East (such as Evershine City and Waliv), Vasai has a vast rental ecosystem. Both residential families and small business tenants benefit from our structured agreement documentation assistance.',
    popularPropertyTypes: ['Residential 1/2 BHK apartments', 'Independent row houses and villas in Vasai West', 'Commercial industrial galas and warehouses in Waliv & Sativali'],
    serviceAvailability: 'Comprehensive Leave & License documentation and biometric appointment coordination available across Vasai East and West.',
    biometricNote: 'Biometric appointments are scheduled daily. Advance booking of 24 hours is recommended for weekend home visits.',
    faqs: [
      {
        question: 'Do commercial industrial galas in Vasai East require registered Leave & License?',
        answer: 'Yes. For industrial galas in Waliv, Vasai East, a registered agreement is necessary to apply for GST, industrial power connections, and VVMC factory licenses.'
      },
      {
        question: 'Where is the physical Sub-Registrar office located if we need manual registration?',
        answer: 'The Joint Sub-Registrar Vasai offices are located near Manikpur. However, our e-registration service allows you to complete the entire process without visiting the office.'
      }
    ]
  },
  {
    slug: 'virar',
    path: '/locations/virar/',
    name: 'Virar',
    region: 'Palghar District / Western Railway Terminal',
    jurisdictionInfo: 'Administered by VVMC under the Joint Sub-Registrar Virar jurisdiction.',
    nearbyHubs: [
      { name: 'Vasai', path: '/locations/vasai/' },
      { name: 'Naigaon East', path: '/locations/naigaon-east/' },
      { name: 'Palghar', path: '/locations/palghar/' }
    ],
    postalContext: 'PIN Codes: 401303 (Virar West), 401305 (Virar East). Key hubs include Bolinj, Global City, Yazoo Park road, and Manvelpada.',
    localIntro: 'Virar features large-scale planned townships like Global City and Bolinj, alongside affordable residential hubs in Virar East. With thousands of rental transactions taking place every month, our team ensures hassle-free drafting, accurate stamp duty computation, and prompt biometric scheduling for owners and licensees.',
    popularPropertyTypes: ['Township apartments in Global City and Bolinj', 'Affordable 1 RK and 1 BHK units in Virar East', 'Commercial retail premises near Virar station'],
    serviceAvailability: 'Doorstep biometric visits and online filing assistance available throughout Virar East & West.',
    biometricNote: 'Technician visits are organized on fixed daily schedules across Global City, Bolinj, and station vicinity.',
    faqs: [
      {
        question: 'How much is the registration fee for a residential rental agreement in Virar?',
        answer: 'Because Virar falls under the Vasai-Virar City Municipal Corporation (VVMC), the official government registration fee is Rs. 1,000, in addition to the 0.25% stamp duty on the consideration amount.'
      },
      {
        question: 'Can you assist if the tenant is shifting from outside Maharashtra to Virar?',
        answer: 'Yes. As long as the tenant has a valid Indian Aadhaar card linked with active biometrics, their identity can be verified through the official online system.'
      }
    ]
  },
  {
    slug: 'borivali',
    path: '/locations/borivali/',
    name: 'Borivali',
    region: 'Mumbai Suburban District / Western Suburbs',
    jurisdictionInfo: 'Administered by the Brihanmumbai Municipal Corporation (BMC) / Mumbai Suburban Collectorate. Sub-Registrar offices at Borivali.',
    nearbyHubs: [
      { name: 'Andheri', path: '/locations/andheri/' },
      { name: 'Mira Road East', path: '/locations/mira-road-east/' },
      { name: 'Mumbai', path: '/locations/mumbai/' }
    ],
    postalContext: 'PIN Codes: 400091, 400092, 400103. Key localities: IC Colony, Shimpoli, Gorai, Eksar, Chikuwadi, and Magathane.',
    localIntro: 'Borivali is a prime residential gateway in Mumbai Suburban District, home to well-established Co-operative Housing Societies with stringent compliance standards. We assist landlords, senior citizens, and tenants across Borivali West and East with prompt Leave & License drafting and doorstep biometric coordination.',
    popularPropertyTypes: ['Co-operative Housing Society 2 BHK & 3 BHK flats', 'Redeveloped high-rise luxury apartments', 'Corporate branch offices and retail shops along SV Road and Link Road'],
    serviceAvailability: 'Doorstep biometric service available across all sectors of Borivali West and East.',
    biometricNote: 'Flexible timing slots including early morning and evening appointments available upon prior confirmation.',
    faqs: [
      {
        question: 'Are Borivali housing societies strict about Leave and License registration?',
        answer: 'Yes, almost every registered housing society in Borivali strictly prohibits moving in without a copy of the government-registered Leave and License agreement.'
      },
      {
        question: 'Can doorstep biometric technicians visit senior citizen landlords in Borivali?',
        answer: 'Yes, we regularly coordinate doorstep biometric visits for senior citizens, ensuring they do not have to travel to government registration offices.'
      }
    ]
  },
  {
    slug: 'andheri',
    path: '/locations/andheri/',
    name: 'Andheri',
    region: 'Mumbai Suburban District / Central Business Corridor',
    jurisdictionInfo: 'Governed by BMC (K/East and K/West wards) under Mumbai Suburban Registration jurisdiction.',
    nearbyHubs: [
      { name: 'Borivali', path: '/locations/borivali/' },
      { name: 'Mumbai', path: '/locations/mumbai/' },
      { name: 'Thane', path: '/locations/thane/' }
    ],
    postalContext: 'PIN Codes: 400053 (Andheri West), 400069 (Andheri East), 400058. Key hubs: Lokhandwala, Versova, MIDC, Chakala, Marol, and JB Nagar.',
    localIntro: 'Andheri is a dual hub of commercial corporate offices in Andheri East (MIDC, SEEPZ, Chakala) and residential hotspots in Andheri West (Lokhandwala, Oshiwara, Versova). We cater to high-frequency corporate rentals, expat leases, and residential agreements with tailored clauses and speedy e-registration coordination.',
    popularPropertyTypes: ['Corporate commercial offices in MIDC & Chakala', 'Luxury residential apartments in Lokhandwala & Versova', 'Studio flats and serviced residences for creative & IT professionals'],
    serviceAvailability: 'Comprehensive commercial and residential rental agreement assistance available throughout Andheri East and West.',
    biometricNote: 'Dedicated slots for corporate signatories and residential clients available Monday through Saturday.',
    faqs: [
      {
        question: 'Can you handle commercial Leave & License agreements for companies located in Andheri East MIDC?',
        answer: 'Yes. We assist corporate entities with appropriate board resolution documentation, authorized signatory verification, and e-registration filing.'
      },
      {
        question: 'What is the government registration fee for an Andheri apartment?',
        answer: 'Since Andheri is within the Municipal Corporation of Greater Mumbai (BMC), the statutory registration fee is Rs. 1,000.'
      }
    ]
  },
  {
    slug: 'thane',
    path: '/locations/thane/',
    name: 'Thane',
    region: 'Thane District / MMR North-East',
    jurisdictionInfo: 'Governed by the Thane Municipal Corporation (TMC) and the Thane District Registration Collectorate.',
    nearbyHubs: [
      { name: 'Mumbai', path: '/locations/mumbai/' },
      { name: 'Mira Road East', path: '/locations/mira-road-east/' },
      { name: 'Andheri', path: '/locations/andheri/' }
    ],
    postalContext: 'PIN Codes: 400601, 400602, 400607, 400610. Key areas: Ghodbunder Road, Majiwada, Vasant Vihar, Pokhran Roads, Naupada, and Wagle Estate.',
    localIntro: 'Thane is a major metropolis with sprawling high-rise residential complexes along Ghodbunder Road and major commercial/IT hubs in Wagle Estate. Rental documentation demands accuracy regarding parking rights, society move-in protocols, and municipal compliance. We provide complete documentation support tailored for Thane property owners.',
    popularPropertyTypes: ['High-rise township apartments along Ghodbunder Road', 'Commercial IT offices and business parks in Wagle Estate', 'Traditional residential housing in Naupada and Panchpakhadi'],
    serviceAvailability: 'Doorstep biometric visits and online assistance available throughout Thane West, Thane East, and Ghodbunder Road.',
    biometricNote: 'Daily technician rounds covering Majiwada, Hiranandani Estate, Kasarvadavali, and Naupada.',
    faqs: [
      {
        question: 'Is online rent agreement registration accepted by Thane housing societies?',
        answer: 'Yes. The digitally signed e-registration document issued by the Maharashtra Government IGR is the standard recognized proof across all Thane societies and police stations.'
      },
      {
        question: 'How do you coordinate agreements for properties on Ghodbunder Road?',
        answer: 'We collect agreement details digitally, prepare the draft, and dispatch a doorstep biometric technician directly to your residence on Ghodbunder Road by prior appointment.'
      }
    ]
  },
  {
    slug: 'palghar',
    path: '/locations/palghar/',
    name: 'Palghar',
    region: 'Palghar District Headquarters',
    jurisdictionInfo: 'Administered under Palghar Municipal Council / District Collectorate and Palghar Sub-Registrar Office.',
    nearbyHubs: [
      { name: 'Virar', path: '/locations/virar/' },
      { name: 'Vasai', path: '/locations/vasai/' },
      { name: 'Naigaon East', path: '/locations/naigaon-east/' }
    ],
    postalContext: 'PIN Code: 401404. Prominent areas include Palghar City, Tarapur MIDC, Boisar industrial belt, and Kelva.',
    localIntro: 'As the district headquarters with booming industrial belts nearby like Tarapur and Boisar, Palghar attracts engineers, industrial workforce, and government personnel looking for rental accommodation. We assist both rural and municipal rental documentation in accordance with Palghar district registration procedures.',
    popularPropertyTypes: ['Industrial worker rental units in Boisar / Palghar periphery', 'Residential flats in Palghar town', 'Commercial retail spaces near Palghar Railway Station'],
    serviceAvailability: 'Online e-registration assistance and coordinated biometric appointment scheduling available for Palghar district.',
    biometricNote: 'Biometric appointments in Palghar town are scheduled on designated appointment days; online remote guidance is available daily.',
    faqs: [
      {
        question: 'Is the registration fee different in Palghar rural / Gram Panchayat areas?',
        answer: 'Yes. In Maharashtra, if a property falls in a rural or Village Panchayat jurisdiction outside Municipal Council/Corporation boundaries, the statutory registration fee is Rs. 500 instead of Rs. 1,000.'
      },
      {
        question: 'Can industrial housing agreements in Boisar-Tarapur be processed online?',
        answer: 'Yes, Leave & License agreements for residential premises rented to company employees can be processed seamlessly through the online e-registration system.'
      }
    ]
  },
  {
    slug: 'mumbai',
    path: '/locations/mumbai/',
    name: 'Mumbai',
    region: 'Mumbai Metropolitan Region (City & Suburban)',
    jurisdictionInfo: 'Covered under Brihanmumbai Municipal Corporation (BMC), Mumbai City Collectorate, and Mumbai Suburban Collectorate.',
    nearbyHubs: [
      { name: 'Borivali', path: '/locations/borivali/' },
      { name: 'Andheri', path: '/locations/andheri/' },
      { name: 'Thane', path: '/locations/thane/' }
    ],
    postalContext: 'Covers South Mumbai (400001–400037), Western Suburbs (400049–400104), and Eastern Suburbs (400070–400088).',
    localIntro: 'As India’s financial capital, Mumbai has the country’s most dynamic rental market, ranging from heritage residences in South Mumbai to high-end towers in Worli, Bandra, BKC, Powai, and Chembur. In a city where time is of the essence, our streamlined Leave & License assistance eliminates the stress of sub-registrar visits with full legal compliance.',
    popularPropertyTypes: ['Luxury multi-bedroom apartments in South & Central Mumbai', 'Corporate lease residences in Bandra-Kurla Complex (BKC) & Powai', 'Redeveloped suburban housing society flats'],
    serviceAvailability: 'Prompt doorstep biometric coordination and online drafting assistance across Mumbai City and Suburban districts.',
    biometricNote: 'Flexible appointment slots available across Mumbai with weekend and evening scheduling options.',
    faqs: [
      {
        question: 'Why is a registered Leave and License agreement crucial in Mumbai?',
        answer: 'In Mumbai, Section 55 of the Maharashtra Rent Control Act makes registration mandatory. Beyond legal compliance, banks, credit card providers, passport offices, and Mumbai Police tenant intimation systems strictly require a valid registered agreement.'
      },
      {
        question: 'Can you handle agreements where the owner is traveling outside India?',
        answer: 'Yes. We frequently guide overseas landlords on completing procedural requirements through authorized representatives or remote e-registration mechanisms compliant with IGR Maharashtra rules.'
      }
    ]
  }
];

export const GENERAL_FAQS = [
  {
    question: 'What is the difference between a Rent Agreement and a Leave & License Agreement in Maharashtra?',
    answer: 'In Maharashtra, residential tenancies are legally governed as Leave and License agreements under the Indian Easements Act, 1882 and Section 24 of the Maharashtra Rent Control Act, 1999. Unlike a traditional lease which creates proprietary tenancy rights in the property, a Leave & License agreement grants a permissive right to occupy without transferring tenancy ownership, offering superior statutory protection to property owners.'
  },
  {
    question: 'Is Maha Legal Services a government department or an official registration authority?',
    answer: 'No. Maha Legal Services is an independent private documentation and procedural facilitation service. We are not a government office, department, court, law firm, advocate, or government-authorized agency. We provide third-party assistance to citizens for drafting agreements, computing fees, and coordinating biometrics. Official registration authority rests solely with the Joint Sub-Registrar under the Department of Registration & Stamps, Government of Maharashtra.'
  },
  {
    question: 'What documents are required from the Landlord, Tenant, and Witnesses?',
    answer: 'Standard requirements include: (1) Aadhaar Cards of Landlord, Tenant, and two Witnesses, (2) PAN Cards of Landlord and Tenant, (3) Recent Electricity Bill, Maintenance Bill, or Index II copy for property address proof. All parties must have their mobile numbers active for UIDAI OTP validation if using online biometrics.'
  },
  {
    question: 'How are government stamp duty and registration fees paid?',
    answer: 'Government fees are paid through the official Government Receipt Accounting System (GRAS / e-Challan) or authorized banking e-SBTR channels directly to the Department of Registration & Stamps, Maharashtra. We provide clear, itemized calculations so you know exactly what is statutory government fee versus our private service charge.'
  },
  {
    question: 'Can biometric verification be conducted at our doorstep?',
    answer: 'Yes, in supported service locations (including Mumbai, Thane, Mira Road, Vasai, Virar, Borivali, Andheri, Naigaon East, and Palghar), we coordinate doorstep visits by trained biometric technicians with certified STQC hardware by prior appointment.'
  },
  {
    question: 'How do I download the registered Leave & License agreement once approved?',
    answer: 'Once the Sub-Registrar digitally signs the document, it is downloadable in PDF format with an official government barcode, QR code, and MH registration number. We assist in monitoring approval and delivering the digital copy directly to your email or WhatsApp.'
  }
];

export const UI_TRANSLATIONS = {
  en: {
    heroBadge: 'Independent Private Documentation Service',
    heroTitle: 'Leave & License & Rent Agreement Assistance in Maharashtra',
    heroSubtitle: 'Professional assistance with rental agreement documentation, registration processes, stamp duty guidance, and appointment coordination in supported locations across Maharashtra.',
    enquireWhatsApp: 'Enquire on WhatsApp',
    exploreServices: 'Explore Services',
    calculateFees: 'Calculate Stamp Duty',
    quickNotice: 'Independent Private Service Provider. Not affiliated with any government department.',
    disclaimerBar: 'Maha Legal Services is an independent private service provider. We are not a government office, department, law firm, or advocate.',
    contactHeadline: 'Need Assistance With Your Agreement?',
    verifiedLocations: 'Supported Coverage Locations',
    callToSchedule: 'Book Appointment',
    stepsHeadline: 'How Our Assistance Process Works',
  },
  mr: {
    heroBadge: 'स्वतंत्र खाजगी दस्तऐवज सहाय्य सेवा',
    heroTitle: 'महाराष्ट्रात लिव्ह अँड लायसन्स आणि भाडे करार सहाय्य',
    heroSubtitle: 'भाडे करार दस्तऐवजीकरण, नोंदणी प्रक्रिया, मुद्रांक शुल्क मार्गदर्शन आणि बायोमेट्रिक समन्वय यासाठी व्यावसायिक खाजगी सहाय्य.',
    enquireWhatsApp: 'व्हॉट्सॲपवर चौकशी करा',
    exploreServices: 'आमच्या सेवा पहा',
    calculateFees: 'मुद्रांक शुल्क गणना',
    quickNotice: 'स्वतंत्र खाजगी सेवा प्रदाता. कोणत्याही सरकारी विभागाशी संलग्न नाही.',
    disclaimerBar: 'महा लीगल सर्व्हिसेस ही एक स्वतंत्र खाजगी सेवा आहे. आम्ही कोणतेही सरकारी कार्यालय किंवा वकील नाही.',
    contactHeadline: 'आपल्या भाडे करारासाठी सहाय्य हवे आहे का?',
    verifiedLocations: 'सेवा क्षेत्रे',
    callToSchedule: 'अपॉइंटमेंट बुक करा',
    stepsHeadline: 'आमची प्रक्रिया कशी चालते',
  },
  hi: {
    heroBadge: 'स्वतंत्र निजी दस्तावेज़ीकरण सहायता सेवा',
    heroTitle: 'महाराष्ट्र में लीव एंड लाइसेंस और रेंट एग्रीमेंट सहायता',
    heroSubtitle: 'किराया अनुबंध दस्तावेज़ीकरण, ई-पंजीकरण प्रक्रिया, स्टांप शुल्क मार्गदर्शन और बायोमेट्रिक समन्वय के लिए पेशेवर सहायता।',
    enquireWhatsApp: 'व्हाट्सएप पर पूछताछ करें',
    exploreServices: 'सेवाएं देखें',
    calculateFees: 'स्टांप शुल्क कैलकुलेटर',
    quickNotice: 'स्वतंत्र निजी सेवा प्रदाता। किसी भी सरकारी विभाग से संबद्ध नहीं।',
    disclaimerBar: 'महा लीगल सर्विसेज एक स्वतंत्र निजी सेवा प्रदाता है। हम कोई सरकारी कार्यालय या वकील नहीं हैं।',
    contactHeadline: 'क्या आपको एग्रीमेंट सहायता की आवश्यकता है?',
    verifiedLocations: 'समर्थित सेवा क्षेत्र',
    callToSchedule: 'अपॉइंटमेंट बुक करें',
    stepsHeadline: 'हमारी कार्य प्रक्रिया',
  }
};
