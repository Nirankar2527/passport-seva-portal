import React, { useState } from 'react';
import { FileCheck, CheckCircle2, ShieldAlert, Sparkles, Printer, Info, HelpCircle } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

export const DocumentAdvisor: React.FC = () => {
  const { t } = useLanguage();
  const [applicantType, setApplicantType] = useState<'ADULT' | 'MINOR' | 'SENIOR' | 'GOVT'>('ADULT');
  const [serviceRequired, setServiceRequired] = useState<'FRESH' | 'REISSUE_EXPIRED' | 'REISSUE_LOST' | 'CHANGE_NAME'>('FRESH');
  const [nonEcrEligible, setNonEcrEligible] = useState<boolean>(true);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6" id="document-advisor-view">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-blue-100 text-blue-800 text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
              {t('nav_doc_advisor', 'Official Document Advisor')}
            </span>
            <span className="text-xs text-slate-500">Ministry of External Affairs Guidelines</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mt-1">
            {t('doc_advisor_title', 'Check Required Documents for Your Application')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            {t('doc_advisor_subtitle', 'Select your profile to view the exact list of acceptable original documents and self-attested photocopies.')}
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition self-start"
        >
          <Printer className="w-4 h-4" /> Print Checklist
        </button>
      </div>

      {/* Filter Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">1. Applicant Category</label>
          <select
            value={applicantType}
            onChange={(e) => setApplicantType(e.target.value as any)}
            className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="ADULT">Adult (18 to 65 Years)</option>
            <option value="MINOR">Minor (Below 18 Years)</option>
            <option value="SENIOR">Senior Citizen (65+ Years)</option>
            <option value="GOVT">Government / PSU Employee</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">2. Service Required</label>
          <select
            value={serviceRequired}
            onChange={(e) => setServiceRequired(e.target.value as any)}
            className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="FRESH">Fresh Passport (First Time)</option>
            <option value="REISSUE_EXPIRED">Re-issue (Validity Expired / Exhausted Pages)</option>
            <option value="REISSUE_LOST">Re-issue (Lost or Damaged Passport)</option>
            <option value="CHANGE_NAME">Re-issue (Change in Name / Spouse Details)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">3. Non-ECR Category</label>
          <select
            value={nonEcrEligible ? 'YES' : 'NO'}
            onChange={(e) => setNonEcrEligible(e.target.value === 'YES')}
            className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="YES">Eligible for Non-ECR (Graduates / Matriculates / Tax Payers)</option>
            <option value="NO">ECR (Emigration Check Required)</option>
          </select>
        </div>
      </div>

      {/* Dynamic Results Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {/* Proof of Date of Birth */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-blue-700 font-bold text-sm">
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
            <h4>Proof of Date of Birth (Any 1)</h4>
          </div>
          <ul className="space-y-2 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span><strong>Aadhaar Card / e-Aadhaar</strong> (Must have complete DD/MM/YYYY)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span><strong>Birth Certificate</strong> issued by Municipal Authority or Registrar of Births</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span><strong>Matriculation / 10th Standard Certificate</strong> issued by recognized educational board</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span><strong>PAN Card</strong> issued by Income Tax Department</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span><strong>Driving License</strong> (Valid Smart Card license)</span>
            </li>
          </ul>
        </div>

        {/* Proof of Present Address */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <h4>Proof of Present Address (Any 1)</h4>
          </div>
          <ul className="space-y-2 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">•</span>
              <span><strong>Aadhaar Card / e-Aadhaar</strong> with current residential address</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">•</span>
              <span><strong>Electricity / Water / Landline Bill</strong> (Last 2 months in applicant&apos;s name)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">•</span>
              <span><strong>Photo Passbook of Scheduled Public/Private Bank</strong> with minimum 1 year active transaction history</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">•</span>
              <span><strong>Registered Rent Agreement</strong> (Executed for minimum 1 year)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">•</span>
              <span><strong>Spouse&apos;s Passport Copy</strong> (Matching present address + marriage certificate)</span>
            </li>
          </ul>
        </div>

        {/* Non-ECR & Additional Mandatory Annexures */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-orange-700 font-bold text-sm">
            <CheckCircle2 className="w-4 h-4 text-orange-600" />
            <h4>Non-ECR Proof & Annexures</h4>
          </div>
          <ul className="space-y-2 text-xs text-slate-700">
            {nonEcrEligible && (
              <>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span><strong>Matriculation (10th) or Degree Certificate</strong> (Self-attested copy)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-500 font-bold">•</span>
                  <span><strong>Income Tax Assessment Order</strong> / ITR copy (For tax payers)</span>
                </li>
              </>
            )}
            {applicantType === 'MINOR' && (
              <li className="flex items-start gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span><strong>Annexure &apos;D&apos; / Annexure &apos;C&apos;</strong>: Signed parent declaration & passport copies of both parents</span>
              </li>
            )}
            {applicantType === 'GOVT' && (
              <li className="flex items-start gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span><strong>Prior Intimation Letter (Annexure &apos;H&apos;) / NOC (Annexure &apos;G&apos;)</strong> from employer</span>
              </li>
            )}
            {serviceRequired === 'REISSUE_LOST' && (
              <li className="flex items-start gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span><strong>Police FIR / Lost Certificate + Annexure &apos;F&apos;</strong> explaining circumstances of loss</span>
              </li>
            )}
            {serviceRequired === 'REISSUE_EXPIRED' && (
              <li className="flex items-start gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span><strong>Old Original Passport</strong> along with self-attested first 2 and last 2 pages</span>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Note Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3 text-xs text-blue-900">
        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <strong className="block font-bold">Important PSK Note:</strong>
          All original documents must be produced at the Passport Seva Kendra (PSK) during your appointment for electronic scanning and instant physical return. Photographs are captured live at Counter A.
        </div>
      </div>
    </div>
  );
};
