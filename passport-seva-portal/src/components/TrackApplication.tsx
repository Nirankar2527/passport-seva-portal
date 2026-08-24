import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  Clock,
  Truck,
  ShieldCheck,
  Printer,
  MapPin,
  Calendar,
  Sparkles,
  Download,
  AlertCircle,
  FileCheck,
  Building,
  Lock,
  User,
  RefreshCw,
  Info
} from 'lucide-react';
import { PassportApplication, ApplicationStatus, UserAccount } from '../types';
import { generateSpecimenPassportPDF, generateAppointmentReceiptPDF } from '../utils/pdfGenerator';
import { AuthBarrier } from './AuthBarrier';
import { useLanguage } from '../utils/i18n';

interface Props {
  currentUser: UserAccount | null;
  applications: PassportApplication[];
  onSelectSpecimen: (app: PassportApplication) => void;
  onAdvanceStatus: (appId: string, nextStatus: ApplicationStatus) => void;
  onOpenAuth: (mode: 'LOGIN' | 'REGISTER') => void;
  onNavigateTab: (tab: string) => void;
}

export const TrackApplication: React.FC<Props> = ({
  currentUser,
  applications,
  onSelectSpecimen,
  onAdvanceStatus,
  onOpenAuth,
  onNavigateTab,
}) => {
  const { t } = useLanguage();

  // If user is not authenticated, strictly lock tracking
  if (!currentUser) {
    return (
      <AuthBarrier
        title={t('auth_barrier_heading', 'Authentication Required: Track Status')}
        serviceName={t('nav_track', 'Application Status Tracking')}
        description="Under Government of India MEA privacy norms, passport file status, police inquiry verification reports, and India Post Speed Post tracking details are strictly private citizen records. Please login or register to track your application."
        icon={Search}
        onOpenAuth={onOpenAuth}
      />
    );
  }

  // Filter applications that belong to the current authenticated user
  const userApplications = applications.filter(
    (app) =>
      app.userId === currentUser.id ||
      app.address.email.toLowerCase() === currentUser.email.toLowerCase() ||
      (currentUser.id === 'user_aarav' && app.userId === 'user_default') ||
      (currentUser.email === 'aarav.sharma@example.com' && app.userId === 'user_default')
  );

  const [searchArn, setSearchArn] = useState<string>(userApplications[0]?.id || '');
  const [selectedApp, setSelectedApp] = useState<PassportApplication | null>(
    userApplications[0] || null
  );
  const [searched, setSearched] = useState(true);
  const [searchError, setSearchError] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError(null);
    const query = searchArn.trim().toUpperCase();

    if (!query) {
      setSearchError('Please enter a valid Application Reference Number (ARN) or File Number.');
      setSelectedApp(null);
      setSearched(true);
      return;
    }

    // Search strictly within current user's submitted applications
    const found = userApplications.find(
      (a) => a.id.toUpperCase() === query || a.fileNumber.toUpperCase() === query
    );

    if (found) {
      setSelectedApp(found);
      setSearchError(null);
    } else {
      setSelectedApp(null);
      setSearchError(
        `No passport application found matching '${query}' under your registered account (${currentUser.email}). Please verify the ARN or apply for a new passport.`
      );
    }
    setSearched(true);
  };

  const STAGES: {
    key: ApplicationStatus;
    title: string;
    description: string;
    icon: any;
  }[] = [
    {
      key: 'SUBMITTED',
      title: t('status_submitted', 'Application Form Submitted'),
      description: 'Online application submitted and verified.',
      icon: FileCheck,
    },
    {
      key: 'APPOINTMENT_SCHEDULED',
      title: t('status_appt_booked', 'Appointment Scheduled at PSK'),
      description: 'Slot confirmed. Fee payment received successfully.',
      icon: Calendar,
    },
    {
      key: 'BIOMETRICS_VERIFIED',
      title: t('status_psk_visited', 'Biometrics & Documents Verified'),
      description: 'Counter A, B, and C clearance at Passport Seva Kendra.',
      icon: Building,
    },
    {
      key: 'POLICE_VERIFICATION_PENDING',
      title: t('status_police_inq', 'Police Verification Initiated'),
      description: 'File sent to local Police Station jurisdiction for field inquiry.',
      icon: Clock,
    },
    {
      key: 'POLICE_VERIFICATION_CLEAR',
      title: t('status_police_clear', 'Police Report: CLEAR'),
      description: 'Police Station has submitted a favorable report.',
      icon: ShieldCheck,
    },
    {
      key: 'PRINTING_AT_PRESS',
      title: t('status_printing', 'Passport Personalization & Printing'),
      description: 'Electronic passport booklet being printed at India Security Press.',
      icon: Printer,
    },
    {
      key: 'PASSPORT_DISPATCHED',
      title: t('status_dispatched', 'Passport Dispatched (Speed Post)'),
      description: 'Handed over to Department of Posts with Speed Post Tracking ID.',
      icon: Truck,
    },
    {
      key: 'PASSPORT_DELIVERED',
      title: 'Passport Delivered Successfully',
      description: 'Delivered and acknowledged by recipient.',
      icon: CheckCircle2,
    },
  ];

  const getStageIndex = (status: ApplicationStatus): number => {
    const map: Record<ApplicationStatus, number> = {
      DRAFT: 0,
      SUBMITTED: 0,
      FEE_PAID: 1,
      APPOINTMENT_SCHEDULED: 1,
      BIOMETRICS_VERIFIED: 2,
      POLICE_VERIFICATION_PENDING: 3,
      POLICE_VERIFICATION_CLEAR: 4,
      PRINTING_AT_PRESS: 5,
      PASSPORT_DISPATCHED: 6,
      PASSPORT_DELIVERED: 7,
    };
    return map[status] ?? 0;
  };

  const currentStageIndex = selectedApp ? getStageIndex(selectedApp.status) : 0;

  return (
    <div className="space-y-6" id="track-application-view">
      {/* Search Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              {t('track_heading', 'Track Application Status & Real-time Progress')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {t('track_subheading', 'Enter your 15-character Application Reference Number (ARN) and Date of Birth to view live status.')}
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-blue-50 text-blue-900 border border-blue-200 px-3 py-1 rounded-full text-xs font-semibold self-start">
            <User className="w-3.5 h-3.5" />
            <span>Citizen: {currentUser.givenName} {currentUser.surname}</span>
          </div>
        </div>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchArn}
              onChange={(e) => setSearchArn(e.target.value)}
              placeholder="Enter ARN (e.g. ARN26082498214) or File Number..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold uppercase focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold rounded-xl transition shadow flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span>Track Status</span>
          </button>
        </form>

        {/* User's registered applications selection */}
        {userApplications.length > 0 ? (
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 flex-wrap">
            <span className="text-xs font-semibold text-slate-500">Your Submitted Files:</span>
            {userApplications.map((app) => (
              <button
                key={app.id}
                onClick={() => {
                  setSearchArn(app.id);
                  setSelectedApp(app);
                  setSearchError(null);
                  setSearched(true);
                }}
                className={`text-xs px-3 py-1.5 rounded-lg border font-mono font-medium transition flex items-center gap-1.5 ${
                  selectedApp?.id === app.id
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{app.id}</span>
                <span className="opacity-80">({app.serviceType})</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-amber-50/70 p-3.5 rounded-xl border border-amber-200">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-amber-700 shrink-0" />
              <span className="text-xs text-amber-900 font-medium">
                No active passport applications found under this account yet.
              </span>
            </div>
            <button
              onClick={() => onNavigateTab('APPLY')}
              className="px-4 py-1.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-lg transition shrink-0"
            >
              Apply for Fresh Passport
            </button>
          </div>
        )}
      </div>

      {/* Error state */}
      {searchError && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 text-rose-800 text-xs sm:text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Search Record Not Found</p>
            <p className="mt-0.5">{searchError}</p>
          </div>
        </div>
      )}

      {/* Results View */}
      {searched && selectedApp && !searchError && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Status summary banner */}
          <div className="bg-slate-900 text-white p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  Active Milestone
                </span>
                <span className="text-xs text-slate-400 font-mono">ARN: {selectedApp.id}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold mt-1 text-white">
                {selectedApp.applicant.givenName} {selectedApp.applicant.surname}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Applied for <strong>{selectedApp.serviceType}</strong> ({selectedApp.applicationType}) - File No: <code className="text-amber-400 font-mono">{selectedApp.fileNumber}</code>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onSelectSpecimen(selectedApp)}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl transition shadow"
              >
                <Sparkles className="w-3.5 h-3.5" /> View E-Passport Specimen
              </button>
              <button
                onClick={() => generateSpecimenPassportPDF(selectedApp)}
                className="flex items-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-xl border border-white/20 transition"
              >
                <Download className="w-3.5 h-3.5" /> Passport PDF
              </button>
              <button
                onClick={() => generateAppointmentReceiptPDF(selectedApp)}
                className="flex items-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-xl border border-white/20 transition"
              >
                <Download className="w-3.5 h-3.5" /> Receipt PDF
              </button>
            </div>
          </div>

          {/* Timeline pipeline */}
          <div className="p-5 sm:p-8">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6">
              Application Lifecycle Milestones
            </h4>

            <div className="relative border-l-2 border-slate-200 ml-3.5 sm:ml-6 space-y-6 sm:space-y-8 pb-4">
              {STAGES.map((stage, idx) => {
                const isPassed = currentStageIndex > idx;
                const isCurrent = currentStageIndex === idx;
                const isUpcoming = currentStageIndex < idx;
                const Icon = stage.icon;

                return (
                  <div key={stage.key} className="relative pl-6 sm:pl-8">
                    {/* Circle Node */}
                    <div
                      className={`absolute -left-3.5 top-0.5 w-7 h-7 rounded-full flex items-center justify-center border-2 transition ${
                        isPassed
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : isCurrent
                          ? 'bg-orange-500 border-orange-500 text-white ring-4 ring-orange-100 animate-pulse'
                          : 'bg-white border-slate-300 text-slate-400'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h5
                        className={`text-xs sm:text-sm font-bold ${
                          isPassed
                            ? 'text-slate-900'
                            : isCurrent
                            ? 'text-orange-600 font-extrabold'
                            : 'text-slate-400'
                        }`}
                      >
                        {stage.title}
                      </h5>

                      {isPassed && (
                        <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Completed
                        </span>
                      )}
                      {isCurrent && (
                        <span className="text-[11px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full border border-orange-200">
                          In Progress
                        </span>
                      )}
                    </div>

                    <p
                      className={`text-xs mt-1 ${
                        isCurrent ? 'text-slate-800 font-medium' : isPassed ? 'text-slate-600' : 'text-slate-400'
                      }`}
                    >
                      {stage.description}
                    </p>

                    {/* Specific details for active stages */}
                    {isCurrent && stage.key === 'POLICE_VERIFICATION_PENDING' && (
                      <div className="mt-3 bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 flex items-start gap-2.5">
                        <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <div>
                          <strong>Field Police Inquiry Assigned:</strong> Verification report pending from{' '}
                          <span className="font-semibold">{selectedApp.address.policeStation}</span>. The applicant will be contacted on {selectedApp.address.mobileNumber}.
                        </div>
                      </div>
                    )}

                    {isCurrent && stage.key === 'PASSPORT_DISPATCHED' && (
                      <div className="mt-3 bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-900 flex items-start gap-2.5">
                        <Truck className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                        <div>
                          <strong>India Post Tracking Number:</strong>{' '}
                          <code className="font-mono font-bold bg-white px-2 py-0.5 rounded border border-blue-200 text-blue-800">
                            {selectedApp.tracking?.speedPostId || 'EU892109482IN'}
                          </code>{' '}
                          — Out for delivery to {selectedApp.address.villageTownCity}, PIN: {selectedApp.address.pinCode}.
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick Status Simulation Toolbar for Demonstration */}
            <div className="mt-8 pt-6 border-t border-slate-200 bg-slate-50 p-4 rounded-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-slate-800 block">
                    Interactive Workflow Simulator:
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Advance the lifecycle state to simulate verification, printing, and Speed Post dispatch.
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => onAdvanceStatus(selectedApp.id, 'POLICE_VERIFICATION_CLEAR')}
                    disabled={selectedApp.status === 'POLICE_VERIFICATION_CLEAR'}
                    className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-semibold rounded-lg transition disabled:opacity-40"
                  >
                    Clear Police Inquiry
                  </button>
                  <button
                    onClick={() => onAdvanceStatus(selectedApp.id, 'PRINTING_AT_PRESS')}
                    disabled={selectedApp.status === 'PRINTING_AT_PRESS'}
                    className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-semibold rounded-lg transition disabled:opacity-40"
                  >
                    Send to Printing Press
                  </button>
                  <button
                    onClick={() => onAdvanceStatus(selectedApp.id, 'PASSPORT_DISPATCHED')}
                    disabled={selectedApp.status === 'PASSPORT_DISPATCHED'}
                    className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-semibold rounded-lg transition disabled:opacity-40"
                  >
                    Dispatch Speed Post
                  </button>
                  <button
                    onClick={() => onAdvanceStatus(selectedApp.id, 'PASSPORT_DELIVERED')}
                    disabled={selectedApp.status === 'PASSPORT_DELIVERED'}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition disabled:opacity-40"
                  >
                    Mark Delivered
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
