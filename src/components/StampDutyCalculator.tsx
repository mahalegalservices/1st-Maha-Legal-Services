import React, { useState, useId } from 'react';
import { Calculator, Info, CheckCircle2, ArrowRight } from 'lucide-react';
import { calculateMaharashtraFees } from '../utils/calculator';
import { BUSINESS_CONFIG } from '../config/business';

interface CalculatorProps {
  onEnquireWithValues?: (details: string) => void;
  title?: string;
  subtitle?: string;
}

export const StampDutyCalculator: React.FC<CalculatorProps> = ({
  onEnquireWithValues,
  title = "Maharashtra Leave & License Stamp Duty Calculator",
  subtitle = "Calculate your estimated statutory stamp duty and registration fees under the Maharashtra Stamp Act (Article 36A)."
}) => {
  const [monthlyRent, setMonthlyRent] = useState<number>(20000);
  const [durationMonths, setDurationMonths] = useState<number>(11);
  const [refundableDeposit, setRefundableDeposit] = useState<number>(50000);
  const [nonRefundableDeposit, setNonRefundableDeposit] = useState<number>(0);
  const [locationType, setLocationType] = useState<'municipal' | 'rural'>('municipal');

  const rentId = useId();
  const durationId = useId();
  const refundableId = useId();
  const nonRefundableId = useId();

  const result = calculateMaharashtraFees({
    monthlyRent,
    durationMonths,
    refundableDeposit,
    nonRefundableDeposit,
    locationType
  });

  const handleEnquire = () => {
    const summary = `Rent: ₹${monthlyRent}/mo, Duration: ${durationMonths} mos, Deposit: ₹${refundableDeposit}, Area: ${locationType === 'municipal' ? 'Municipal Corporation (₹1,000 Reg fee)' : 'Rural/Panchayat (₹500 Reg fee)'}. Est. Govt Fees: ₹${result.estimatedTotalGovtFees.toLocaleString('en-IN')}`;
    if (onEnquireWithValues) {
      onEnquireWithValues(summary);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E6E3ED] shadow-xs overflow-hidden my-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#22214F] to-[#351A76] text-white p-6 sm:p-8 border-b border-[#B8A0FF]/30">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-xl bg-white/10 text-[#B8A0FF]">
            <Calculator className="w-5 h-5" />
          </div>
          <span className="text-xs uppercase tracking-widest text-[#B8A0FF] font-semibold">Official Rules Formula</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">{title}</h3>
        <p className="text-sm text-white/80 mt-1 max-w-2xl">{subtitle}</p>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Controls */}
        <div className="lg:col-span-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={rentId} className="block text-xs font-semibold text-[#24243A] uppercase tracking-wider mb-1.5">
                Monthly Rent (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6B80] font-medium">₹</span>
                <input
                  id={rentId}
                  type="number"
                  min="0"
                  step="500"
                  value={monthlyRent || ''}
                  onChange={(e) => setMonthlyRent(Number(e.target.value) || 0)}
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-[#E6E3ED] focus:border-[#351A76] focus:ring-1 focus:ring-[#351A76] outline-none text-[#24243A] font-medium text-sm transition"
                  placeholder="e.g. 20000"
                />
              </div>
            </div>

            <div>
              <label htmlFor={durationId} className="block text-xs font-semibold text-[#24243A] uppercase tracking-wider mb-1.5">
                Agreement Tenure (Months)
              </label>
              <select
                id={durationId}
                value={durationMonths}
                onChange={(e) => setDurationMonths(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E3ED] focus:border-[#351A76] focus:ring-1 focus:ring-[#351A76] outline-none text-[#24243A] font-medium text-sm transition bg-white"
              >
                <option value={11}>11 Months (Standard)</option>
                <option value={12}>12 Months (1 Year)</option>
                <option value={22}>22 Months</option>
                <option value={24}>24 Months (2 Years)</option>
                <option value={36}>36 Months (3 Years)</option>
                <option value={60}>60 Months (5 Years Max L&L)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={refundableId} className="block text-xs font-semibold text-[#24243A] uppercase tracking-wider mb-1.5">
                Refundable Security Deposit (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6B80] font-medium">₹</span>
                <input
                  id={refundableId}
                  type="number"
                  min="0"
                  step="5000"
                  value={refundableDeposit || ''}
                  onChange={(e) => setRefundableDeposit(Number(e.target.value) || 0)}
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-[#E6E3ED] focus:border-[#351A76] focus:ring-1 focus:ring-[#351A76] outline-none text-[#24243A] font-medium text-sm transition"
                  placeholder="e.g. 50000"
                />
              </div>
              <p className="text-[11px] text-[#6B6B80] mt-1">10% p.a. interest is factored as consideration by rule</p>
            </div>

            <div>
              <label htmlFor={nonRefundableId} className="block text-xs font-semibold text-[#24243A] uppercase tracking-wider mb-1.5">
                Non-Refundable Deposit / Premium (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6B80] font-medium">₹</span>
                <input
                  id={nonRefundableId}
                  type="number"
                  min="0"
                  step="1000"
                  value={nonRefundableDeposit || ''}
                  onChange={(e) => setNonRefundableDeposit(Number(e.target.value) || 0)}
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-[#E6E3ED] focus:border-[#351A76] focus:ring-1 focus:ring-[#351A76] outline-none text-[#24243A] font-medium text-sm transition"
                  placeholder="Usually 0"
                />
              </div>
              <p className="text-[11px] text-[#6B6B80] mt-1">100% added to consideration if applicable</p>
            </div>
          </div>

          {/* Location jurisdiction switch */}
          <div>
            <label className="block text-xs font-semibold text-[#24243A] uppercase tracking-wider mb-2">
              Property Location Jurisdiction
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition ${locationType === 'municipal' ? 'border-[#351A76] bg-[#F3E8F8]/60' : 'border-[#E6E3ED] hover:border-[#B8A0FF]'}`}>
                <input
                  type="radio"
                  name="locationType"
                  value="municipal"
                  checked={locationType === 'municipal'}
                  onChange={() => setLocationType('municipal')}
                  className="mt-0.5 text-[#351A76] focus:ring-[#351A76]"
                />
                <div>
                  <span className="block text-xs font-bold text-[#24243A]">Municipal Corporation Limit</span>
                  <span className="block text-[11px] text-[#6B6B80] mt-0.5">BMC Mumbai, Thane, Vasai-Virar, Mira-Bhayandar, Navi Mumbai, etc.</span>
                  <span className="inline-block mt-1 text-[11px] font-semibold text-[#351A76]">Registration Fee: ₹1,000</span>
                </div>
              </label>

              <label className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition ${locationType === 'rural' ? 'border-[#351A76] bg-[#F3E8F8]/60' : 'border-[#E6E3ED] hover:border-[#B8A0FF]'}`}>
                <input
                  type="radio"
                  name="locationType"
                  value="rural"
                  checked={locationType === 'rural'}
                  onChange={() => setLocationType('rural')}
                  className="mt-0.5 text-[#351A76] focus:ring-[#351A76]"
                />
                <div>
                  <span className="block text-xs font-bold text-[#24243A]">Rural / Gram Panchayat Limit</span>
                  <span className="block text-[11px] text-[#6B6B80] mt-0.5">Rural villages, tribal belts outside Municipal boundary</span>
                  <span className="inline-block mt-1 text-[11px] font-semibold text-[#351A76]">Registration Fee: ₹500</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Calculation Summary Card */}
        <div className="lg:col-span-5 bg-[#F5F5F7] rounded-2xl p-6 border border-[#E6E3ED] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E3ED]">
              <span className="text-xs font-bold text-[#6B6B80] uppercase tracking-wider">Statutory Fee Breakdown</span>
              <span className="text-[11px] text-[#6B6B80]">Verified: {result.lastVerifiedDate}</span>
            </div>

            <div className="py-4 space-y-3 text-sm">
              <div className="flex justify-between text-[#6B6B80]">
                <span>Total Rent ({durationMonths} mos)</span>
                <span className="font-semibold text-[#24243A]">₹{result.totalRentAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#6B6B80]">
                <span className="flex items-center gap-1">
                  Deposit Consideration
                  <span title="10% interest per annum on refundable deposit as per standard formula" className="inline-flex cursor-help">
                    <Info className="w-3.5 h-3.5 text-[#6B6B80]" />
                  </span>
                </span>
                <span className="font-semibold text-[#24243A]">₹{result.depositConsideration.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#6B6B80] pt-2 border-t border-dashed border-[#E6E3ED]">
                <span className="font-medium text-[#24243A]">Total Taxable Consideration</span>
                <span className="font-bold text-[#24243A]">₹{result.totalConsideration.toLocaleString('en-IN')}</span>
              </div>

              <div className="pt-3 border-t border-[#E6E3ED] space-y-2">
                <div className="flex justify-between text-[#24243A]">
                  <span className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Stamp Duty (0.25%)
                  </span>
                  <span className="font-bold text-[#24243A]">₹{result.stampDutyAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#24243A]">
                  <span className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Govt. Registration Fee
                  </span>
                  <span className="font-bold text-[#24243A]">₹{result.registrationFee.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#F3E8F8] rounded-xl border border-[#B8A0FF]/40 mt-2">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="text-xs font-semibold uppercase text-[#351A76] tracking-wider block">Estimated Official Govt. Fees</span>
                  <span className="text-[11px] text-[#351A76]/80">Stamp Duty + Registration Fee</span>
                </div>
                <span className="text-2xl font-extrabold text-[#351A76]">
                  ₹{result.estimatedTotalGovtFees.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6E3ED]">
            {onEnquireWithValues ? (
              <button
                type="button"
                onClick={handleEnquire}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-[#FF3154] hover:bg-[#E02646] text-white text-sm font-semibold rounded-xl shadow-xs transition active:scale-[0.98]"
              >
                <span>Proceed With This Estimate</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <p className="text-xs text-[#6B6B80] text-center">
                Government stamp duty and registration fees are statutory charges paid to the Department of Registration & Stamps, Maharashtra.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Legal Reference & Verification Notice */}
      <div className="bg-[#F5F5F7] px-6 sm:px-8 py-3.5 border-t border-[#E6E3ED] text-xs text-[#6B6B80] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span>Statutory Authority: </span>
          <span className="font-medium text-[#24243A]">{BUSINESS_CONFIG.stampDutyRules.officialPortalName}</span>
          <span> (Article 36A, Maharashtra Stamp Act)</span>
        </div>
        <div>
          <span>Last Verified: </span>
          <span className="font-medium text-[#24243A]">{result.lastVerifiedDate}</span>
        </div>
      </div>
    </div>
  );
};
