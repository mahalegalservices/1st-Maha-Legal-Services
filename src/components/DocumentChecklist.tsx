import React, { useState } from 'react';
import { CheckSquare, Square, FileText, UserCheck, Users, Copy, Check } from 'lucide-react';

export const DocumentChecklist: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'landlord' | 'tenant' | 'witnesses'>('landlord');
  const [copied, setCopied] = useState(false);

  const checklistData = {
    landlord: [
      { id: 'l1', title: 'Original Aadhaar Card', desc: 'Must be linked with an active mobile phone number to receive UIDAI OTP verification.' },
      { id: 'l2', title: 'PAN Card Copy', desc: 'Mandatory for income tax and identity verification as the licensor.' },
      { id: 'l3', title: 'Proof of Property Ownership', desc: 'Recent Electricity Bill in owner’s name, Maintenance Bill, or registered Index II / Sale Deed.' },
      { id: 'l4', title: 'Power of Attorney (If Applicable)', desc: 'Required only if the registered owner is an NRI or unable to execute directly.' }
    ],
    tenant: [
      { id: 't1', title: 'Original Aadhaar Card', desc: 'Active mobile number linked with Aadhaar for biometric identity check.' },
      { id: 't2', title: 'PAN Card Copy', desc: 'Required as official financial identity for agreement records.' },
      { id: 't3', title: 'Permanent Address Proof', desc: 'Voter ID, Passport, or native residence document for police verification intimation.' },
      { id: 't4', title: 'Company ID / Employment Letter', desc: 'Required by many Co-operative Housing Societies for society move-in NOC.' }
    ],
    witnesses: [
      { id: 'w1', title: 'Two Adult Witnesses (Age 18+)', desc: 'Must be physically present or available during biometric scanning with their original Aadhaar cards.' },
      { id: 'w2', title: 'Witness Aadhaar Cards', desc: 'Linked with active mobile numbers for OTP authentication.' },
      { id: 'w3', title: 'Witness Contact Particulars', desc: 'Full residential addresses and contact numbers.' }
    ]
  };

  const handleCopy = () => {
    const textToCopy = `*Maha Legal Services - Maharashtra Leave & License Document Checklist*\n\n` +
      `LANDLORD / LICENSOR:\n` + checklistData.landlord.map(i => `• ${i.title}: ${i.desc}`).join('\n') + `\n\n` +
      `TENANT / LICENSEE:\n` + checklistData.tenant.map(i => `• ${i.title}: ${i.desc}`).join('\n') + `\n\n` +
      `WITNESSES (2 Required):\n` + checklistData.witnesses.map(i => `• ${i.title}: ${i.desc}`).join('\n');

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-white rounded-2xl border border-line shadow-xs p-6 sm:p-8 my-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-line gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-navy font-bold block mb-1">
            Preparation Guide
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-ink">Required Documents Checklist</h3>
          <p className="text-sm text-muted mt-1">Review the documents needed before starting your e-registration.</p>
        </div>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-line hover:bg-blue-ice text-ink transition self-start sm:self-auto"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-muted" />}
          <span>{copied ? 'Checklist Copied!' : 'Copy Full Checklist'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-line mt-6 gap-2 sm:gap-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab('landlord')}
          className={`flex items-center gap-2 pb-3 text-sm font-semibold border-b-2 transition whitespace-nowrap ${
            activeTab === 'landlord'
              ? 'border-navy text-navy'
              : 'border-transparent text-muted hover:text-ink'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>Landlord / Owner</span>
        </button>

        <button
          onClick={() => setActiveTab('tenant')}
          className={`flex items-center gap-2 pb-3 text-sm font-semibold border-b-2 transition whitespace-nowrap ${
            activeTab === 'tenant'
              ? 'border-navy text-navy'
              : 'border-transparent text-muted hover:text-ink'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Tenant / Licensee</span>
        </button>

        <button
          onClick={() => setActiveTab('witnesses')}
          className={`flex items-center gap-2 pb-3 text-sm font-semibold border-b-2 transition whitespace-nowrap ${
            activeTab === 'witnesses'
              ? 'border-navy text-navy'
              : 'border-transparent text-muted hover:text-ink'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Two Witnesses</span>
        </button>
      </div>

      {/* Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        {checklistData[activeTab].map((item) => (
          <div key={item.id} className="p-4 rounded-xl bg-surface border border-line flex items-start gap-3">
            <CheckSquare className="w-4 h-4 text-brand shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-ink">{item.title}</h4>
              <p className="text-[11px] text-muted mt-1 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
