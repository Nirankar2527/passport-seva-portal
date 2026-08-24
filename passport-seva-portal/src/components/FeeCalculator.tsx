import React, { useState } from 'react';
import { Calculator, IndianRupee, Info, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

export const FeeCalculator: React.FC = () => {
  const { t } = useLanguage();
  const [service, setService] = useState<'FRESH_REISSUE' | 'LOST_DAMAGED' | 'PCC' | 'SURRENDER'>('FRESH_REISSUE');
  const [ageGroup, setAgeGroup] = useState<'ADULT' | 'MINOR' | 'SENIOR'>('ADULT');
  const [scheme, setScheme] = useState<'NORMAL' | 'TATKAAL'>('NORMAL');
  const [bookletSize, setBookletSize] = useState<'36' | '60'>('36');

  // Fee calculation logic according to official MEA Passport Rules Schedule II
  let baseFee = 1500;
  let tatkaalFee = 0;
  let description = '';

  if (service === 'FRESH_REISSUE') {
    if (ageGroup === 'MINOR') {
      baseFee = 1000;
      tatkaalFee = scheme === 'TATKAAL' ? 2000 : 0;
      description = 'Minor (Below 18 years) - 5 Years Validity / 36 Pages';
    } else {
      baseFee = bookletSize === '60' ? 2000 : 1500;
      tatkaalFee = scheme === 'TATKAAL' ? 2000 : 0;
      description = `Adult (10 Years Validity) - ${bookletSize} Pages Booklet under ${scheme} Scheme`;
    }
  } else if (service === 'LOST_DAMAGED') {
    baseFee = bookletSize === '60' ? 3500 : 3000;
    tatkaalFee = scheme === 'TATKAAL' ? 2000 : 0;
    description = `Replacement of Lost/Damaged Passport (${bookletSize} Pages)`;
  } else if (service === 'PCC') {
    baseFee = 500;
    tatkaalFee = 0;
    description = 'Police Clearance Certificate (PCC) for Employment/Immigration';
  } else if (service === 'SURRENDER') {
    baseFee = 500;
    tatkaalFee = 0;
    description = 'Surrender of Indian Passport upon acquiring foreign nationality';
  }

  // Senior Citizen 10% concession under Normal scheme for fresh passports
  const discount = ageGroup === 'SENIOR' && service === 'FRESH_REISSUE' && scheme === 'NORMAL' ? Math.round(baseFee * 0.1) : 0;
  const totalPayable = baseFee + tatkaalFee - discount;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6" id="fee-calculator-view">
      <div className="border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2">
          <span className="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
            {t('nav_fee_calc', 'Passport Fee Calculator')}
          </span>
          <span className="text-xs text-slate-500">Official MEA Fee Structure (Schedule II)</span>
        </div>
        <h2 className="text-xl font-bold text-slate-900 mt-1">
          {t('fee_calc_title', 'Calculate Applicable Passport Fees Online')}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
          {t('fee_calc_subtitle', 'Select service parameters to determine exact government statutory fees payable via SBI ePay, Net Banking, or UPI.')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Parameters */}
        <div className="lg:col-span-2 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">1. Service Applying For</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { id: 'FRESH_REISSUE', label: 'Fresh / Normal Re-issue' },
                { id: 'LOST_DAMAGED', label: 'Lost / Damaged Passport' },
                { id: 'PCC', label: 'Police Clearance Certificate (PCC)' },
                { id: 'SURRENDER', label: 'Surrender Certificate / Renunciation' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setService(s.id as any)}
                  className={`p-3 rounded-xl border text-xs font-bold text-left transition ${
                    service === s.id
                      ? 'border-emerald-600 bg-emerald-50/60 text-emerald-900 ring-1 ring-emerald-500'
                      : 'border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {service !== 'PCC' && service !== 'SURRENDER' && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">2. Applicant Age Group</label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'ADULT', label: 'Adult (18 to 65 yrs)' },
                    { id: 'MINOR', label: 'Minor (Below 18 yrs)' },
                    { id: 'SENIOR', label: 'Senior Citizen (65+ yrs)' },
                  ].map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setAgeGroup(a.id as any)}
                      className={`p-3 rounded-xl border text-xs font-bold text-center transition ${
                        ageGroup === a.id
                          ? 'border-emerald-600 bg-emerald-50/60 text-emerald-900 ring-1 ring-emerald-500'
                          : 'border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">3. Application Scheme</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'NORMAL', label: 'Normal Scheme' },
                      { id: 'TATKAAL', label: 'Tatkaal Scheme' },
                    ].map((sc) => (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setScheme(sc.id as any)}
                        className={`p-3 rounded-xl border text-xs font-bold text-center transition ${
                          scheme === sc.id
                            ? 'border-orange-600 bg-orange-50/60 text-orange-900 ring-1 ring-orange-500'
                            : 'border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {sc.label}
                      </button>
                    ))}
                  </div>
                </div>

                {ageGroup !== 'MINOR' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">4. Booklet Size</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: '36', label: '36 Pages Standard' },
                        { id: '60', label: '60 Pages Jumbo' },
                      ].map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setBookletSize(b.id as any)}
                          className={`p-3 rounded-xl border text-xs font-bold text-center transition ${
                            bookletSize === b.id
                              ? 'border-blue-600 bg-blue-50/60 text-blue-900 ring-1 ring-blue-500'
                              : 'border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Dynamic Calculation Summary Card */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Calculator className="w-5 h-5 text-amber-400" />
              <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider">Fee Breakdown</h3>
            </div>

            <p className="text-xs text-slate-400 mb-4">{description}</p>

            <div className="space-y-3 text-xs border-t border-slate-800 pt-4">
              <div className="flex justify-between items-center text-slate-300">
                <span>Base Application Statutory Fee:</span>
                <span className="font-mono font-bold text-white">₹{baseFee}</span>
              </div>

              {tatkaalFee > 0 && (
                <div className="flex justify-between items-center text-orange-300">
                  <span>Tatkaal Fast-Track Surcharge:</span>
                  <span className="font-mono font-bold">+₹{tatkaalFee}</span>
                </div>
              )}

              {discount > 0 && (
                <div className="flex justify-between items-center text-emerald-300">
                  <span>Senior Citizen 10% Concession:</span>
                  <span className="font-mono font-bold">-₹{discount}</span>
                </div>
              )}

              <div className="flex justify-between items-center text-slate-400 text-[11px] pt-1">
                <span>Online Payment Gateway Charges:</span>
                <span className="text-emerald-400 font-semibold">₹0 (Free UPI/RuPay)</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4 mt-6">
            <span className="text-xs uppercase tracking-wider text-slate-400 block">Total Amount Payable</span>
            <div className="flex items-baseline gap-1 text-3xl font-extrabold text-amber-400 mt-1">
              <span>₹</span>
              <span>{totalPayable}</span>
              <span className="text-xs text-slate-400 font-normal ml-2">INR</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-2">
              Valid for online payment through SBI ePay, Internet Banking, Credit/Debit Cards, UPI, or SBI Bank Challan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
