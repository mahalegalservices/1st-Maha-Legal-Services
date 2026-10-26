import { BUSINESS_CONFIG } from '../config/business';

export interface CalculationInput {
  monthlyRent: number;
  durationMonths: number;
  refundableDeposit: number;
  nonRefundableDeposit: number;
  locationType: 'municipal' | 'rural';
}

export interface CalculationResult {
  totalRentAmount: number;
  depositConsideration: number;
  totalConsideration: number;
  stampDutyAmount: number;
  registrationFee: number;
  estimatedTotalGovtFees: number;
  lastVerifiedDate: string;
}

/**
 * Calculates Maharashtra Leave & License Stamp Duty & Registration fees
 * based on Maharashtra Stamp Act (Schedule I, Article 36A).
 * 
 * Note: Formula:
 * 1. Total License Fee = Monthly Rent * Months
 * 2. Deposit Consideration = (Refundable Deposit * 10% * (Months / 12)) + Non-Refundable Deposit
 * 3. Total Consideration = Total License Fee + Deposit Consideration
 * 4. Stamp Duty = 0.25% of Total Consideration (rounded up to nearest multiple)
 * 5. Registration Fee = Rs. 1,000 for Urban / Municipal Corporation limits; Rs. 500 for Rural.
 */
export function calculateMaharashtraFees(input: CalculationInput): CalculationResult {
  const { monthlyRent, durationMonths, refundableDeposit, nonRefundableDeposit, locationType } = input;

  const validRent = Math.max(0, Number(monthlyRent) || 0);
  const validMonths = Math.max(1, Number(durationMonths) || 11);
  const validRefundable = Math.max(0, Number(refundableDeposit) || 0);
  const validNonRefundable = Math.max(0, Number(nonRefundableDeposit) || 0);

  const totalRentAmount = validRent * validMonths;
  const yearsEquivalent = validMonths / 12;
  
  // 10% interest per annum on refundable deposit considered as equivalent rent consideration
  const depositInterestConsideration = Math.round(validRefundable * 0.10 * yearsEquivalent);
  const depositConsideration = depositInterestConsideration + validNonRefundable;

  const totalConsideration = totalRentAmount + depositConsideration;

  // 0.25% stamp duty
  let stampDutyAmount = Math.ceil(totalConsideration * (BUSINESS_CONFIG.stampDutyRules.stampDutyRatePercent / 100));
  // Statutory minimum stamp duty
  if (stampDutyAmount < 100 && totalConsideration > 0) {
    stampDutyAmount = 100;
  }

  // Registration fee
  const registrationFee = locationType === 'municipal' 
    ? BUSINESS_CONFIG.stampDutyRules.municipalRegistrationFee 
    : BUSINESS_CONFIG.stampDutyRules.ruralRegistrationFee;

  const estimatedTotalGovtFees = stampDutyAmount + registrationFee;

  return {
    totalRentAmount,
    depositConsideration,
    totalConsideration,
    stampDutyAmount,
    registrationFee,
    estimatedTotalGovtFees,
    lastVerifiedDate: BUSINESS_CONFIG.stampDutyRules.lastVerifiedDate,
  };
}
