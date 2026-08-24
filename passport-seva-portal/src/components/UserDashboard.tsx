import React from 'react';
import {
  FilePlus,
  Search,
  Calendar,
  Calculator,
  FileCheck2,
  Sparkles,
  Download,
  Clock,
  ShieldCheck,
  PhoneCall,
  ArrowRight,
  Lock,
  UserPlus,
  FileText,
  AlertCircle,
  Megaphone
} from 'lucide-react';
import { PassportApplication, UserAccount } from '../types';
import { generateSpecimenPassportPDF, generateAppointmentReceiptPDF } from '../utils/pdfGenerator';
import { useLanguage } from '../utils/i18n';
import { NationalEmblem } from './NationalEmblem';

interface Props {
  currentUser: UserAccount | null;
  applications: PassportApplication[];
  onStartNewApplication: () => void;
  onNavigateTab: (tab: string) => void;
  onSelectSpecimen: (app: PassportApplication) => void;
  onOpenAuth: (mode: 'LOGIN' | 'REGISTER') => void;
}

export const UserDashboard: React.FC<Props> = ({
  currentUser,
  applications,
  onStartNewApplication,
  onNavigateTab,
  onSelectSpecimen,
  onOpenAuth,
}) => {
  const { t } = useLanguage();

  // Filter applications for current user if logged in
  const userApplications = currentUser
    ? applications.filter(
        (app) =>
          app.userId === currentUser.id ||
          (currentUser.id === 'user_aarav' && app.userId === 'user_default') ||
          (currentUser.loginId.toLowerCase() === 'aarav.sharma@example.com' && app.userId === 'user_default') ||
          (currentUser.loginId.toLowerCase() === 'aarav' && app.userId === 'user_default')
      )
    : [];

  return (
    <div className="space-y-6" id="user-dashboard-view">
      {/* Official Government Advisory Ticker */}
      <div className="bg-amber-50/90 border border-amber-200/80 rounded-lg px-4 py-2.5 flex items-center gap-3 text-xs text-amber-950 shadow-2xs">
        <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-amber-900 shrink-0">
          <Megaphone className="w-4 h-4 text-amber-700" />
          <span className="hidden sm:inline">Official Advisory:</span>
        </div>
        <div className="overflow-hidden whitespace-nowrap text-ellipsis flex-1 font-medium">
          Nationwide rollout of Biometric e-Passports with embedded ICAO-compliant contactless microchips active at all Passport Seva Kendras (PSK & POPSK).
        </div>
      </div>

      {/* ================= GUEST / UN-AUTHENTICATED PORTAL VIEW ================= */}
      {!currentUser ? (
        <div className="space-y-6">
          {/* Main Government Welcome Hero */}
          <div className="bg-[#0B2545] text-white rounded-xl p-6 sm:p-8 border border-[#143B66] relative overflow-hidden shadow-xs">
            {/* Subtle background emblem watermark */}
            <div className="absolute right-4 -bottom-6 opacity-10 pointer-events-none hidden md:block">
              <NationalEmblem size="lg" className="w-64 h-64 text-white" />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded text-xs font-semibold border border-white/15">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  {t('official_portal_badge', 'Official Portal • Ministry of External Affairs')}
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-sans">
                  {t('welcome_title', 'Welcome to Passport Seva Portal')}
                </h1>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-xl">
                  {t('welcome_desc', 'Apply for fresh or renewal passports, book appointments at 500+ PSKs & POPSKs, track police verification in real-time, and download your e-Passport specimen.')}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button
                  onClick={() => onOpenAuth('REGISTER')}
                  className="flex items-center justify-center gap-2 bg-[#D9531E] hover:bg-[#C04412] text-white font-bold px-5 py-2.5 rounded-lg text-xs sm:text-sm shadow-xs transition"
                >
                  <UserPlus className="w-4 h-4" />
                  {t('btn_register_hero', 'New User Registration')}
                </button>
                <button
                  onClick={() => onOpenAuth('LOGIN')}
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-4 py-2.5 rounded-lg text-xs sm:text-sm transition"
                >
                  <Lock className="w-4 h-4" />
                  {t('btn_login_hero', 'Existing User Login')}
                </button>
              </div>
            </div>
          </div>

          {/* 4 Core Citizen Gateway Cards (Official Passport Seva Layout) */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-3.5 bg-[#0B2545] rounded-xs"></span>
                {t('gateway_title', 'Citizen Service Gateway')}
              </h2>
              <span className="text-[11px] text-slate-500 font-medium">Select a service to proceed</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Card 1: Register */}
              <div
                onClick={() => onOpenAuth('REGISTER')}
                className="bg-white border border-slate-200 hover:border-[#D9531E] p-5 rounded-xl shadow-2xs hover:shadow-xs transition cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-orange-50 text-[#D9531E] border border-orange-200 flex items-center justify-center mb-3 group-hover:bg-[#D9531E] group-hover:text-white transition">
                    <UserPlus className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#D9531E] transition">
                    {t('card1_title', 'New User Registration')}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {t('card1_desc', 'Register with your local Passport Office (RPO) to apply for Fresh or Re-issue Passports.')}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#D9531E]">
                  <span>{t('card1_btn', 'Register Now')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>

              {/* Card 2: Login */}
              <div
                onClick={() => onOpenAuth('LOGIN')}
                className="bg-white border border-slate-200 hover:border-[#0B2545] p-5 rounded-xl shadow-2xs hover:shadow-xs transition cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0B2545] border border-blue-200 flex items-center justify-center mb-3 group-hover:bg-[#0B2545] group-hover:text-white transition">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0B2545] transition">
                    {t('card2_title', 'Existing User Login')}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {t('card2_desc', 'Login using your registered Login ID / Email to fill forms, make fee payment, and schedule appointments.')}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0B2545]">
                  <span>{t('card2_btn', 'Login to Account')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>

              {/* Card 3: Check PSK Availability */}
              <div
                onClick={() => onNavigateTab('APPOINTMENTS')}
                className="bg-white border border-slate-200 hover:border-emerald-600 p-5 rounded-xl shadow-2xs hover:shadow-xs transition cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-center mb-3 group-hover:bg-emerald-800 group-hover:text-white transition">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition">
                    {t('card4_title', 'Appointment Availability')}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {t('card4_desc', 'Locate nearby PSKs & POPSKs with real-time Normal & Tatkaal appointment slot availability.')}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-800">
                  <span>{t('card4_btn', 'Check Available Dates')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>

              {/* Card 4: Track Status */}
              <div
                onClick={() => onNavigateTab('TRACK')}
                className="bg-white border border-slate-200 hover:border-slate-800 p-5 rounded-xl shadow-2xs hover:shadow-xs transition cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 border border-slate-300 flex items-center justify-center mb-3 group-hover:bg-slate-800 group-hover:text-white transition">
                    <Search className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-slate-800 transition">
                    {t('card3_title', 'Track Application Status')}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {t('card3_desc', 'Track your passport file through police verification, printing, and Speed Post dispatch.')}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>{t('card3_btn', 'Track by ARN')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>
            </div>
          </div>

          {/* Citizen Quick Tools Bar */}
          <div>
            <h2 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <span className="w-1.5 h-3.5 bg-[#0B2545] rounded-xs"></span>
              {t('quick_tools_title', 'Citizen Quick Utilities')}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'DOC_ADVISOR', label: t('nav_doc_advisor', 'Document Advisor'), desc: t('tool_doc_desc', 'Required Document Checklist'), icon: FileCheck2 },
                { id: 'FEE_CALC', label: t('nav_fee_calc', 'Fee Calculator'), desc: t('tool_fee_desc', 'Check Normal / Tatkaal Fee'), icon: Calculator },
                { id: 'SPECIMEN', label: t('nav_specimen', 'Specimen Passport'), desc: 'Explore Biometric Features', icon: Sparkles },
                { id: 'APPLY', label: t('nav_apply', 'Online Application'), desc: 'Start Passport Application', icon: FilePlus },
              ].map((srv) => {
                const Icon = srv.icon;
                return (
                  <button
                    key={srv.id}
                    onClick={() => {
                      if (srv.id === 'APPLY') {
                        onOpenAuth('LOGIN');
                      } else {
                        onNavigateTab(srv.id);
                      }
                    }}
                    className="p-3.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 transition text-left flex items-start gap-3 shadow-2xs"
                  >
                    <div className="w-8 h-8 rounded bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 border border-slate-200">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xs text-slate-900">{srv.label}</h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">{srv.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Call to Login Banner */}
          <div className="bg-white rounded-xl p-5 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#0B2545] text-white flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Already registered or applied online?</h4>
                <p className="text-xs text-slate-600">
                  Log in to manage your active applications, reschedule appointments, and view digital receipts.
                </p>
              </div>
            </div>
            <button
              onClick={() => onOpenAuth('LOGIN')}
              className="px-4 py-2 bg-[#0B2545] hover:bg-[#133E6D] text-white text-xs font-bold rounded-lg transition shrink-0"
            >
              {t('existing_user_login', 'Login to Your Account')}
            </button>
          </div>
        </div>
      ) : (
        /* ================= LOGGED IN CITIZEN DASHBOARD ================= */
        <div className="space-y-6">
          {/* Welcome User Banner */}
          <div className="bg-[#0B2545] text-white rounded-xl p-6 sm:p-7 border border-[#143B66] relative overflow-hidden shadow-xs">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 bg-white/10 px-2.5 py-1 rounded text-xs font-medium border border-white/15">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  {t('registered_rpo', 'Registered RPO:')} <span className="font-bold text-white">{currentUser.passportOffice.split('(')[0].trim()}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {t('welcome_back', 'Welcome,')} {currentUser.givenName} {currentUser.surname}!
                </h1>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-xl">
                  Manage your passport applications, schedule appointments at your registered Passport Office, track real-time processing, and download specimen booklets.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
                <button
                  onClick={onStartNewApplication}
                  className="flex items-center justify-center gap-2 bg-[#D9531E] hover:bg-[#C04412] text-white font-bold px-4 py-2.5 rounded-lg text-xs sm:text-sm shadow-xs transition"
                >
                  <FilePlus className="w-4 h-4" />
                  {t('apply_new_btn', 'Apply for Fresh / Renewal')}
                </button>
                <button
                  onClick={() => onNavigateTab('TRACK')}
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-4 py-2.5 rounded-lg text-xs sm:text-sm transition"
                >
                  <Search className="w-4 h-4" />
                  {t('nav_track', 'Track Status')}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Access Services Grid */}
          <div>
            <h2 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <span className="w-1.5 h-3.5 bg-[#0B2545] rounded-xs"></span>
              {t('my_dashboard', 'Citizen Services Dashboard')}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                { id: 'APPLY', label: t('nav_apply', 'Apply for Passport'), desc: 'Fresh / Renewal Form', icon: FilePlus },
                { id: 'TRACK', label: t('nav_track', 'Track Status'), desc: 'Live ARN Pipeline', icon: Search },
                { id: 'APPOINTMENTS', label: t('nav_appointments', 'PSK Appointment'), desc: 'Book Available Slots', icon: Calendar },
                { id: 'DOC_ADVISOR', label: t('nav_doc_advisor', 'Document Advisor'), desc: 'Document Checklist', icon: FileCheck2 },
                { id: 'FEE_CALC', label: t('nav_fee_calc', 'Fee Calculator'), desc: 'Normal vs Tatkaal', icon: Calculator },
              ].map((srv) => {
                const Icon = srv.icon;
                return (
                  <button
                    key={srv.id}
                    onClick={() => {
                      if (srv.id === 'APPLY') {
                        onStartNewApplication();
                      } else {
                        onNavigateTab(srv.id);
                      }
                    }}
                    className="p-4 rounded-lg border border-slate-200 hover:border-[#0B2545] bg-white transition text-left flex flex-col justify-between shadow-2xs"
                  >
                    <div className="w-9 h-9 rounded bg-slate-100 text-slate-800 border border-slate-200 flex items-center justify-center mb-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">{srv.label}</h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">{srv.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Applications Section for Logged-In User */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-bold text-slate-900">{t('my_applications', 'Your Submitted Applications')}</h2>
                <span className="bg-slate-100 text-slate-700 text-xs px-2 py-0.5 rounded font-bold border border-slate-200">
                  {userApplications.length} Records
                </span>
              </div>
              <button
                onClick={onStartNewApplication}
                className="text-xs font-bold text-[#0B2545] hover:underline flex items-center gap-1"
              >
                + {t('apply_new_btn', 'New Application')} <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {userApplications.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 rounded-lg border border-dashed border-slate-300 space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center mx-auto border border-slate-200">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-slate-800">{t('no_applications', 'No applications submitted yet')}</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  You haven’t submitted any passport application under this account yet. Click below to start your online application for a Fresh or Renewal Passport.
                </p>
                <button
                  onClick={onStartNewApplication}
                  className="px-4 py-2 bg-[#0B2545] hover:bg-[#133E6D] text-white text-xs font-bold rounded-lg transition inline-flex items-center gap-2 shadow-2xs"
                >
                  <FilePlus className="w-4 h-4" />
                  <span>{t('apply_new_btn', 'Start New Application Form')}</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userApplications.map((app) => (
                  <div
                    key={app.id}
                    className="border border-slate-200 rounded-lg p-4 bg-slate-50/60 flex flex-col justify-between space-y-3 hover:border-slate-300 transition"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                            {app.serviceType} • {app.applicationType} • {app.bookletType.replace('_', ' ')}
                          </span>
                          <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                            {app.applicant.givenName} {app.applicant.surname}
                          </h3>
                        </div>

                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase border ${
                            app.status === 'PASSPORT_DISPATCHED'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : app.status === 'POLICE_VERIFICATION_CLEAR'
                              ? 'bg-blue-50 text-blue-800 border-blue-200'
                              : 'bg-amber-50 text-amber-900 border-amber-200'
                          }`}
                        >
                          {app.status.replace(/_/g, ' ')}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-3 text-xs bg-white p-3 rounded border border-slate-200">
                        <div>
                          <span className="text-slate-400 text-[10px] block">ARN:</span>
                          <span className="font-mono font-bold text-slate-800">{app.id}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 text-[10px] block">File Number:</span>
                          <span className="font-mono font-bold text-slate-800">{app.fileNumber}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 text-[10px] block">PSK Venue:</span>
                          <span className="font-semibold text-slate-700 truncate block">
                            {app.appointment?.pskName ? app.appointment.pskName.split(',')[0] : 'PSK Delhi'}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 text-[10px] block">Fee Paid:</span>
                          <span className="font-semibold text-emerald-700">₹{app.feeAmount}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
                      <button
                        onClick={() => onSelectSpecimen(app)}
                        className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#0B2545] hover:bg-[#133E6D] text-white text-xs font-bold rounded transition"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        View Specimen Booklet
                      </button>

                      <button
                        onClick={() => generateSpecimenPassportPDF(app)}
                        className="flex items-center justify-center gap-1 px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-semibold rounded transition"
                        title="Download Specimen Passport PDF"
                      >
                        <Download className="w-3.5 h-3.5" /> Passport PDF
                      </button>

                      <button
                        onClick={() => generateAppointmentReceiptPDF(app)}
                        className="flex items-center justify-center gap-1 px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-semibold rounded transition"
                        title="Download Appointment Receipt PDF"
                      >
                        <Download className="w-3.5 h-3.5" /> Receipt
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Helpful Public Guidelines Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1.5 shadow-2xs">
          <div className="flex items-center gap-2 text-[#0B2545] font-bold text-xs uppercase tracking-wider">
            <PhoneCall className="w-4 h-4 text-[#0B2545]" /> National Call Centre
          </div>
          <h3 className="font-bold text-slate-900 text-sm">Toll-Free Helpline: 1800-258-1800</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Available in 17 official Indian languages, 8:00 AM to 10:00 PM on all working days.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1.5 shadow-2xs">
          <div className="flex items-center gap-2 text-[#D9531E] font-bold text-xs uppercase tracking-wider">
            <Clock className="w-4 h-4 text-[#D9531E]" /> Tatkaal Scheme Notice
          </div>
          <h3 className="font-bold text-slate-900 text-sm">3-Day Fast-Track Dispatch</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Submit 3 approved identity proofs for dispatch within 3 business working days without waiting for pre-police verification.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1.5 shadow-2xs">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-700" /> Security Advisory
          </div>
          <h3 className="font-bold text-slate-900 text-sm">No Intermediaries Permitted</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Official website is passportindia.gov.in. Never share OTP or credentials with unauthorized touts or agents.
          </p>
        </div>
      </div>
    </div>
  );
};
