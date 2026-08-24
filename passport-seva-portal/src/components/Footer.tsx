import React from 'react';
import { ExternalLink, PhoneCall } from 'lucide-react';
import { useLanguage } from '../utils/i18n';
import { NationalEmblem } from './NationalEmblem';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-400 text-xs mt-16 border-t border-slate-800" id="site-footer">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1 */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                <NationalEmblem size="sm" />
              </div>
              <span className="text-white font-bold text-sm tracking-tight">{t('portal_name', 'Passport Seva')}</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              {t('mea', 'विदेश मंत्रालय | Ministry of External Affairs')}, {t('gov_india', 'Government of India')}.
            </p>
            <div className="pt-1">
              <span className="inline-block bg-slate-800/80 text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded border border-slate-700">
                ISO 9001:2015 Certified Portal
              </span>
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-2">
            <h3 className="text-white font-bold text-xs uppercase tracking-wider mb-2">Essential Services</h3>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li><a href="#apply" className="hover:text-white transition">{t('apply_new_btn', 'Apply for Fresh Passport')}</a></li>
              <li><a href="#reissue" className="hover:text-white transition">Re-issue / Renewal of Passport</a></li>
              <li><a href="#track" className="hover:text-white transition">{t('nav_track', 'Track Status')}</a></li>
              <li><a href="#pcc" className="hover:text-white transition">Police Clearance Certificate (PCC)</a></li>
              <li><a href="#tatkaal" className="hover:text-white transition">Tatkaal Scheme Advisory</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-2">
            <h3 className="text-white font-bold text-xs uppercase tracking-wider mb-2">Important Portals</h3>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li><a href="https://mea.gov.in" target="_blank" rel="noreferrer" className="hover:text-white transition flex items-center gap-1">Ministry of External Affairs <ExternalLink className="w-2.5 h-2.5" /></a></li>
              <li><a href="https://india.gov.in" target="_blank" rel="noreferrer" className="hover:text-white transition flex items-center gap-1">National Portal of India <ExternalLink className="w-2.5 h-2.5" /></a></li>
              <li><a href="https://madad.gov.in" target="_blank" rel="noreferrer" className="hover:text-white transition flex items-center gap-1">MADAD Consular Services <ExternalLink className="w-2.5 h-2.5" /></a></li>
              <li><a href="https://indiapost.gov.in" target="_blank" rel="noreferrer" className="hover:text-white transition flex items-center gap-1">India Post Speed Post Tracking <ExternalLink className="w-2.5 h-2.5" /></a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="space-y-3">
            <h3 className="text-white font-bold text-xs uppercase tracking-wider mb-2">Citizen Support</h3>
            <div className="bg-slate-800/80 p-3.5 rounded-lg border border-slate-700 text-xs">
              <div className="flex items-center gap-1.5 text-slate-300">
                <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-semibold">{t('call_centre', 'National Call Centre:')}</span>
              </div>
              <strong className="text-white text-base block mt-1 font-mono">1800-258-1800</strong>
              <span className="text-[11px] text-slate-400 block mt-1">{t('call_centre_time', 'Available 8:00 AM - 10:00 PM IST')}</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Content Owned, Maintained and Updated by Ministry of External Affairs, Government of India.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Passport Seva, Ministry of External Affairs, Government of India. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-200 cursor-pointer">Accessibility Statement</span>
            <span>•</span>
            <span className="hover:text-slate-200 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-200 cursor-pointer">Terms of Use</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
