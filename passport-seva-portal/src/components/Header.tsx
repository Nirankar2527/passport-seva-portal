import React, { useState } from 'react';
import {
  FileText,
  Search,
  Calendar,
  Calculator,
  Bell,
  Globe,
  Menu,
  X,
  FileCheck2,
  Sparkles,
  Home,
  LogOut,
  UserPlus,
  Lock,
  ChevronDown
} from 'lucide-react';
import { UserAccount } from '../types';
import { useLanguage, LanguageCode } from '../utils/i18n';
import { NationalEmblem } from './NationalEmblem';

interface Props {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  fontSize: 'small' | 'normal' | 'large';
  onSetFontSize: (size: 'small' | 'normal' | 'large') => void;
  unreadCount: number;
  currentUser: UserAccount | null;
  onOpenAuth: (mode: 'LOGIN' | 'REGISTER') => void;
  onLogout: () => void;
}

export const Header: React.FC<Props> = ({
  activeTab,
  onSelectTab,
  fontSize,
  onSetFontSize,
  unreadCount,
  currentUser,
  onOpenAuth,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { id: 'DASHBOARD', label: t('nav_home', 'Home / Dashboard'), icon: Home },
    { id: 'APPLY', label: t('nav_apply', 'Apply for Passport'), icon: FileText },
    { id: 'TRACK', label: t('nav_track', 'Track Status'), icon: Search },
    { id: 'SPECIMEN', label: t('nav_specimen', 'Specimen E-Passport'), icon: Sparkles },
    { id: 'APPOINTMENTS', label: t('nav_appointments', 'PSK Availability'), icon: Calendar },
    { id: 'DOC_ADVISOR', label: t('nav_doc_advisor', 'Document Advisor'), icon: FileCheck2 },
    { id: 'FEE_CALC', label: t('nav_fee_calc', 'Fee Calculator'), icon: Calculator },
    { id: 'NOTIFICATIONS', label: t('nav_notifications', 'Notifications'), icon: Bell, badge: unreadCount },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-sm" id="site-header">
      {/* Tricolor Ribbon Bar */}
      <div className="h-1 w-full grid grid-cols-3">
        <div className="bg-[#FF9933]"></div>
        <div className="bg-white"></div>
        <div className="bg-[#138808]"></div>
      </div>

      {/* Top Accessibility & Gov Bar */}
      <div className="bg-[#0B2545] text-white text-xs px-4 py-1.5 border-b border-slate-700/60">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-200 font-medium">
            <span className="font-semibold text-slate-100 hidden sm:inline">{t('gov_india', 'भारत सरकार | Government of India')}</span>
            <span className="text-slate-400 hidden sm:inline">|</span>
            <span className="text-slate-200">{t('mea', 'विदेश मंत्रालय | Ministry of External Affairs')}</span>
          </div>

          <div className="flex items-center gap-3.5">
            {/* Font Size Adjuster */}
            <div className="flex items-center bg-slate-800/80 rounded border border-slate-700 p-0.5" title={t('adjust_text_size', 'Adjust Text Size (Accessibility)')}>
              <button
                id="font-size-decrease-btn"
                type="button"
                onClick={() => onSetFontSize('small')}
                className={`px-2 py-0.5 rounded text-[11px] font-bold transition ${
                  fontSize === 'small' ? 'bg-amber-400 text-slate-950 font-extrabold' : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                }`}
                title={t('decrease_font', 'Decrease Text Size (A-)')}
                aria-label="Decrease Text Size"
              >
                A-
              </button>
              <button
                id="font-size-normal-btn"
                type="button"
                onClick={() => onSetFontSize('normal')}
                className={`px-2 py-0.5 rounded text-[11px] font-bold transition ${
                  fontSize === 'normal' ? 'bg-amber-400 text-slate-950 font-extrabold' : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                }`}
                title={t('standard_font', 'Standard Text Size (A)')}
                aria-label="Standard Text Size"
              >
                A
              </button>
              <button
                id="font-size-increase-btn"
                type="button"
                onClick={() => onSetFontSize('large')}
                className={`px-2 py-0.5 rounded text-[11px] font-bold transition ${
                  fontSize === 'large' ? 'bg-amber-400 text-slate-950 font-extrabold' : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                }`}
                title={t('increase_font', 'Increase Text Size (A+)')}
                aria-label="Increase Text Size"
              >
                A+
              </button>
            </div>

            {/* Language Selector */}
            <div className="relative flex items-center bg-slate-800/80 rounded border border-slate-700 text-xs text-slate-200">
              <Globe className="w-3.5 h-3.5 text-slate-400 ml-2 pointer-events-none" />
              <select
                id="language-select-dropdown"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-white font-medium focus:outline-none cursor-pointer text-xs py-1 pl-1.5 pr-6 appearance-none"
                aria-label="Select Language"
              >
                <option value="EN" className="text-slate-900">English</option>
                <option value="HI" className="text-slate-900">हिन्दी (Hindi)</option>
                <option value="GU" className="text-slate-900">ગુજરાતી (Gujarati)</option>
                <option value="BN" className="text-slate-900">বাংলা (Bengali)</option>
                <option value="TA" className="text-slate-900">தமிழ் (Tamil)</option>
                <option value="MR" className="text-slate-900">मराठी (Marathi)</option>
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Branding & Citizen Auth Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Emblem & Portal Title */}
        <div
          onClick={() => onSelectTab('DASHBOARD')}
          className="flex items-center gap-3.5 cursor-pointer select-none group"
        >
          <div className="w-12 h-12 rounded-xl bg-[#0B2545] border border-[#143B66] flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
            <NationalEmblem size="md" variant="gold" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold text-[#0B2545] tracking-tight font-sans">
                {t('portal_name', 'Passport Seva')}
              </span>
              <span className="bg-[#0B2545] text-white text-[10px] font-bold px-1.5 py-0.5 rounded tracking-wider">
                {t('portal_tag', 'PORTAL 2.0')}
              </span>
            </div>
            <p className="text-xs text-slate-600 font-medium tracking-tight">
              {t('portal_subtext', 'Ministry of External Affairs • Government of India')}
            </p>
          </div>
        </div>

        {/* Right Section: Auth State & Callout */}
        <div className="flex items-center gap-3">
          {currentUser ? (
            /* Logged In Citizen User Badge */
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-lg">
              <div className="w-8 h-8 rounded-full bg-[#0B2545] text-white flex items-center justify-center font-bold text-xs">
                {currentUser.givenName.charAt(0)}
                {currentUser.surname ? currentUser.surname.charAt(0) : ''}
              </div>
              <div className="text-left hidden sm:block">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-900">
                    {currentUser.givenName} {currentUser.surname}
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-semibold px-1.5 py-0.5 rounded">
                    {t('verified', 'Verified')}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 font-medium block truncate max-w-[170px]">
                  {currentUser.passportOffice.split('(')[0].trim()}
                </span>
              </div>
              <button
                onClick={onLogout}
                className="ml-1 p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-md transition"
                title={t('logout', 'Log Out of Passport Seva')}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            /* Guest / Unauthenticated Actions */
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => onOpenAuth('LOGIN')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-[#0B2545] bg-white hover:bg-slate-50 border border-slate-300 shadow-xs transition"
              >
                <Lock className="w-3.5 h-3.5 text-[#0B2545]" />
                <span>{t('existing_user_login', 'Existing User Login')}</span>
              </button>

              <button
                onClick={() => onOpenAuth('REGISTER')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#D9531E] hover:bg-[#C04412] shadow-xs transition"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{t('new_user_reg', 'New User Registration')}</span>
              </button>
            </div>
          )}

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 border border-slate-200"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Navigation Links */}
      <nav className="hidden lg:block bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 overflow-x-auto py-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-bold transition whitespace-nowrap ${
                  isActive
                    ? 'bg-[#0B2545] text-white shadow-xs'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="bg-[#D9531E] text-white text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ml-0.5">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 p-4 space-y-2 shadow-lg">
          {/* Mobile Login/Register if logged out */}
          {!currentUser ? (
            <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-200">
              <button
                onClick={() => {
                  onOpenAuth('LOGIN');
                  setMobileMenuOpen(false);
                }}
                className="py-2.5 px-3 rounded-md text-xs font-bold text-center bg-slate-100 text-slate-800 border border-slate-300"
              >
                {t('existing_user_login', 'Existing User Login')}
              </button>
              <button
                onClick={() => {
                  onOpenAuth('REGISTER');
                  setMobileMenuOpen(false);
                }}
                className="py-2.5 px-3 rounded-md text-xs font-bold text-center bg-[#D9531E] text-white"
              >
                {t('new_user_reg', 'New User Registration')}
              </button>
            </div>
          ) : (
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between mb-2">
              <div>
                <span className="text-xs font-bold text-slate-900 block">
                  {currentUser.givenName} {currentUser.surname}
                </span>
                <span className="text-[11px] text-slate-500">{currentUser.email}</span>
              </div>
              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="text-xs text-red-600 font-bold px-2 py-1 bg-red-50 rounded"
              >
                {t('logout', 'Logout')}
              </button>
            </div>
          )}

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md text-xs font-bold text-left transition ${
                  isActive ? 'bg-[#0B2545] text-white' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="bg-[#D9531E] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
