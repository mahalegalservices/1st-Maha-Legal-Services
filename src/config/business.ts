/**
 * Maha Legal Services - Central Business Configuration
 * 
 * Edit this file to update business contact information, domain URLs,
 * WhatsApp number, and analytics tracking IDs.
 */

export const BUSINESS_CONFIG = {
  name: "Maha Legal Services",
  shortName: "Maha Legal",
  tagline: "Maharashtra Leave & License and Rental Agreement Assistance",
  primaryDomain: "https://mahalegalservices.site",
  
  // Verified contact phone and WhatsApp number
  whatsappNumber: "919820516670",
  phoneDisplay: "+91 98205 16670",
  verifiedPhoneAvailable: true,
  email: "support@mahalegalservices.co.in",
  hours: "Monday – Saturday: 10:00 AM to 7:00 PM IST (By Prior Appointment)",
  
  // Geographic Scope
  state: "Maharashtra",
  country: "India",
  primaryServiceHubs: [
    "Naigaon East",
    "Mira Road East",
    "Vasai",
    "Virar",
    "Borivali",
    "Andheri",
    "Thane",
    "Palghar",
    "Mumbai"
  ],

  // Legal & Regulatory Identity
  businessType: "Independent Private Service Provider",
  legalEntityNotice: "Maha Legal Services is an independent private documentation and process facilitation service. We are NOT a government authority, department, court, law firm, advocate, or government-authorized registration agency. We provide third-party clerical, drafting, biometric coordination, and procedural assistance for Leave & License and rental agreements under the Maharashtra Stamp Act.",
  
  // Analytics Configuration (Enter real IDs when supplied by client)
  analytics: {
    gaMeasurementId: "", // e.g., 'G-XXXXXXXXXX'
    googleAdsId: "",     // e.g., 'AW-XXXXXXXXXX'
    gscVerificationToken: "", // HTML meta tag verification content
  },

  // Stamp Duty Reference Data (as per Maharashtra Stamp Act 1958, Article 36A)
  stampDutyRules: {
    lastVerifiedDate: "October 2026",
    stampDutyRatePercent: 0.25, // 0.25% of taxable consideration
    municipalRegistrationFee: 1000, // Rs 1,000 for Municipal Corporation areas
    ruralRegistrationFee: 500,     // Rs 500 for Rural / Gram Panchayat areas
    officialPortalName: "Department of Registration & Stamps, Government of Maharashtra (IGR Maharashtra)",
    officialPortalUrl: "https://igrmaharashtra.gov.in",
  }
};

/**
 * Generates an encoded WhatsApp API link with contextual prefilled text.
 * Falls back to an interactive prompt if the phone number is pending client verification.
 */
export function getWhatsAppUrl(prefilledText: string): { url: string; isConfigured: boolean } {
  const num = BUSINESS_CONFIG.whatsappNumber;
  const isConfigured = num !== "REPLACE_WITH_VERIFIED_NUMBER" && num.trim().length >= 10;
  
  if (!isConfigured) {
    return {
      url: "#whatsapp-unconfigured",
      isConfigured: false
    };
  }
  
  const encodedText = encodeURIComponent(prefilledText.trim());
  return {
    url: `https://wa.me/${num}?text=${encodedText}`,
    isConfigured: true
  };
}
