import React, { useState } from 'react';
import {
  Download,
  FileText,
  Printer,
  CheckCircle,
  ShieldCheck,
  Sparkles,
  User,
  RefreshCw,
  Lock,
  PlusCircle,
  AlertCircle
} from 'lucide-react';
import { PassportApplication, UserAccount } from '../types';
import { generateIndianPassportMRZ } from '../utils/mrzGenerator';
import { generateSpecimenPassportPDF, generateAppointmentReceiptPDF } from '../utils/pdfGenerator';
import { AuthBarrier } from './AuthBarrier';
import { useLanguage } from '../utils/i18n';
import { NationalEmblem } from './NationalEmblem';

interface Props {
  currentUser?: UserAccount | null;
  application: PassportApplication | null;
  onUpdatePhoto?: (dataUrl: string) => void;
  onOpenAuth?: (mode: 'LOGIN' | 'REGISTER') => void;
  onNavigateTab?: (tab: string) => void;
}

export const SpecimenPassportViewer: React.FC<Props> = ({
  currentUser,
  application,
  onUpdatePhoto,
  onOpenAuth,
  onNavigateTab,
}) => {
  const { t } = useLanguage();

  if (!currentUser) {
    return (
      <AuthBarrier
        title={t('auth_barrier_heading', 'Authentication Required: Biometric E-Passport Specimen')}
        serviceName={t('nav_specimen', 'Specimen E-Passport Generation')}
        description="Personalized biometric e-Passport booklets and printable appointment receipt slips contain confidential identity data. Please sign in or register to preview and download your specimen documents."
        icon={Sparkles}
        onOpenAuth={onOpenAuth || (() => {})}
      />
    );
  }

  if (!application) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-xl mx-auto space-y-4 shadow-sm my-8">
        <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto text-2xl">
          📘
        </div>
        <h3 className="text-xl font-bold text-slate-900">No Passport Application Submitted</h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Hello <strong>{currentUser.givenName}</strong>, you have not submitted a passport application yet. Once you complete the online application wizard, your personalized ICAO-compliant 3D e-Passport specimen booklet will be generated here.
        </p>
        <div className="pt-2">
          <button
            onClick={() => onNavigateTab?.('APPLY')}
            className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm rounded-xl transition shadow flex items-center gap-2 mx-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Start Passport Application</span>
          </button>
        </div>
      </div>
    );
  }

  const [viewSide, setViewSide] = useState<'BIODATA' | 'COVER' | 'ADDRESS'>('BIODATA');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isGeneratingReceipt, setIsGeneratingReceipt] = useState(false);

  const applicant = application.applicant;
  const family = application.family;
  const address = application.address;
  const passportNumber = application.passportNumber || 'Z8921456';

  const today = new Date();
  const issueDateStr = today.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const expiryYear = today.getFullYear() + (application.validityType === '5_YEARS_MINOR' ? 5 : 10);
  const expiryDateStr = `${String(today.getDate()).padStart(2, '0')} ${today.toLocaleDateString('en-GB', { month: 'short' })} ${expiryYear}`;

  const { line1, line2 } = generateIndianPassportMRZ({
    surname: applicant.surname,
    givenNames: applicant.givenName,
    passportNumber,
    dob: applicant.dob,
    gender: applicant.gender,
    fileNumber: application.fileNumber,
  });

  const handleDownloadPassport = () => {
    setIsGeneratingPdf(true);
    setTimeout(() => {
      generateSpecimenPassportPDF(application);
      setIsGeneratingPdf(false);
    }, 400);
  };

  const handleDownloadReceipt = () => {
    setIsGeneratingReceipt(true);
    setTimeout(() => {
      generateAppointmentReceiptPDF(application);
      setIsGeneratingReceipt(false);
    }, 400);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onUpdatePhoto) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdatePhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6" id="specimen-passport-viewer">
      {/* Action Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Specimen Booklet
            </span>
            <span className="text-xs text-slate-400 font-mono">ARN: {application.id}</span>
          </div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight">
            Indian E-Passport Digital Specimen & Documents
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            Simulated biometric electronic passport compliant with ICAO Doc 9303 standard. Download official printable PDF copies instantly.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 w-full sm:w-auto">
          <button
            onClick={handleDownloadPassport}
            disabled={isGeneratingPdf}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            {isGeneratingPdf ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            <span>Passport PDF</span>
          </button>

          <button
            onClick={handleDownloadReceipt}
            disabled={isGeneratingReceipt}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            {isGeneratingReceipt ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
            <span>PSK Receipt Slip</span>
          </button>
        </div>
      </div>

      {/* Booklet View Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between bg-white p-3 rounded-xl border border-slate-200 shadow-sm gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">View:</span>
          <div className="inline-flex rounded-lg bg-slate-100 p-1 shrink-0">
            <button
              onClick={() => setViewSide('COVER')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition ${
                viewSide === 'COVER' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Outer Cover
            </button>
            <button
              onClick={() => setViewSide('BIODATA')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition ${
                viewSide === 'BIODATA' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Bio-Data Page
            </button>
            <button
              onClick={() => setViewSide('ADDRESS')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition ${
                viewSide === 'ADDRESS' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Address Page
            </button>
          </div>
        </div>

        <label className="cursor-pointer text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center justify-center gap-1.5 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200/60 transition">
          <User className="w-3.5 h-3.5" />
          <span>Upload Custom Passport Photo</span>
          <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
        </label>
      </div>

      {/* Main Booklet Visual Container */}
      <div className="flex justify-center p-3 sm:p-6 md:p-8 bg-slate-100 rounded-2xl border border-slate-200 min-h-[420px]">
        {/* VIEW 1: COVER */}
        {viewSide === 'COVER' && (
          <div className="w-full max-w-md bg-[#0b1d3a] text-[#d4af37] rounded-2xl p-6 sm:p-8 shadow-2xl border-4 border-[#1e3256] relative overflow-hidden transition-all duration-300 flex flex-col items-center justify-between aspect-[3/4.2]">
            {/* Subtle leather texture overlay */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

            {/* Top Emblem Text */}
            <div className="text-center space-y-1 relative z-10 pt-2 sm:pt-4">
              <p className="text-base sm:text-lg font-bold tracking-widest text-[#e8c85a]">भारत गणराज्य</p>
              <p className="text-xs sm:text-sm font-semibold tracking-widest text-[#d4af37]">REPUBLIC OF INDIA</p>
            </div>

            {/* Emblem Golden Graphic */}
            <div className="flex flex-col items-center my-4 sm:my-6 relative z-10">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#d4af37]/50 flex items-center justify-center bg-[#071326]/80 shadow-inner p-3">
                <NationalEmblem size="lg" />
              </div>
              <p className="text-[10px] tracking-widest font-serif mt-2 text-[#e8c85a]">सत्यमेव जयते</p>
            </div>

            {/* Passport Text & e-Chip */}
            <div className="text-center space-y-3 relative z-10 pb-2 sm:pb-4 w-full">
              <div>
                <p className="text-base sm:text-xl font-bold tracking-widest text-[#e8c85a]">पासपोर्ट</p>
                <p className="text-xs sm:text-base font-bold tracking-widest text-[#d4af37]">PASSPORT</p>
              </div>

              {/* Biometric E-Passport Chip Symbol */}
              <div className="flex justify-center pt-2">
                <div className="w-10 h-7 rounded border border-[#d4af37] flex items-center justify-center relative">
                  <div className="w-3 h-3 rounded-full border border-[#d4af37]"></div>
                  <div className="absolute w-full h-[1px] bg-[#d4af37]"></div>
                </div>
              </div>
            </div>

            {/* Corner Decorative Lines */}
            <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#d4af37]/40"></div>
            <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#d4af37]/40"></div>
            <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#d4af37]/40"></div>
            <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#d4af37]/40"></div>
          </div>
        )}

        {/* VIEW 2: BIODATA PAGE */}
        {viewSide === 'BIODATA' && (
          <div className="w-full max-w-2xl bg-[#faf7ec] rounded-xl border border-slate-300 shadow-2xl p-4 sm:p-6 md:p-8 relative overflow-hidden text-slate-900 font-sans">
            {/* Guilloche Security Background Pattern */}
            <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#1e3a8a_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none"></div>

            {/* Specimen diagonal watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
              <span className="text-5xl sm:text-8xl md:text-9xl font-black text-red-600 rotate-[-30deg] tracking-widest">
                SPECIMEN
              </span>
            </div>

            {/* Top Passport Header */}
            <div className="border-b-2 border-slate-300 pb-3 mb-4 flex justify-between items-center relative z-10">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-slate-500 block">
                  भारत गणराज्य / REPUBLIC OF INDIA
                </span>
                <span className="text-xs sm:text-sm font-extrabold tracking-widest text-[#0b1d3a]">
                  PASSPORT / पासपोर्ट
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-500 font-semibold block">Type / प्रकार: <strong>P</strong></span>
                <span className="text-[10px] text-slate-500 font-semibold block">Country Code: <strong>IND</strong></span>
              </div>
            </div>

            {/* Main Content: Photo + Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10 text-xs">
              {/* Photo Box */}
              <div className="flex flex-col items-center justify-start space-y-2">
                <div className="w-28 h-36 bg-slate-200 border-2 border-slate-400 rounded shadow-sm overflow-hidden flex items-center justify-center relative">
                  {application.documents.photoDataUrl ? (
                    <img
                      src={application.documents.photoDataUrl}
                      alt="Passport Specimen"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-2 text-slate-500">
                      <User className="w-12 h-12 mx-auto text-slate-400" />
                      <span className="text-[9px] font-bold uppercase block mt-1">Official Specimen Photo</span>
                    </div>
                  )}
                  <div className="absolute bottom-1 right-1 bg-black/60 text-white text-[8px] px-1 rounded font-mono">
                    ICAO 9303
                  </div>
                </div>

                {/* Simulated Signature */}
                <div className="w-28 h-8 border border-dashed border-slate-400 bg-white/70 flex items-center justify-center">
                  <span className="font-serif italic text-xs font-bold text-blue-900 tracking-wider">
                    {applicant.givenName} {applicant.surname}
                  </span>
                </div>
                <span className="text-[8px] text-slate-500 uppercase font-semibold">Signature of Bearer</span>
              </div>

              {/* Data Columns */}
              <div className="sm:col-span-2 space-y-2.5 leading-tight">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">Passport No. / पासपोर्ट नं.</span>
                    <span className="font-mono font-black text-sm text-red-700 tracking-wider">{passportNumber}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">File No. / फ़ाइल नं.</span>
                    <span className="font-mono font-bold text-xs text-slate-800">{application.fileNumber}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] text-slate-500 uppercase block">Surname / उपनाम</span>
                  <span className="font-bold text-slate-900 uppercase tracking-wide text-xs">{applicant.surname}</span>
                </div>

                <div>
                  <span className="text-[9px] text-slate-500 uppercase block">Given Name(s) / दिया गया नाम</span>
                  <span className="font-bold text-slate-900 uppercase tracking-wide text-xs">{applicant.givenName}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">Nationality / राष्ट्रीयता</span>
                    <span className="font-bold text-slate-900 uppercase text-xs">INDIAN</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">Sex / लिंग</span>
                    <span className="font-bold text-slate-900 uppercase text-xs">{applicant.gender}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">Date of Birth / जन्म तिथि</span>
                    <span className="font-bold font-mono text-slate-900 text-xs">{applicant.dob}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">Place of Birth / जन्म स्थान</span>
                    <span className="font-bold text-slate-900 uppercase text-xs">{applicant.placeOfBirth}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">Date of Issue / जारी तिथि</span>
                    <span className="font-bold font-mono text-slate-900 text-xs">{issueDateStr}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">Date of Expiry / समाप्ति तिथि</span>
                    <span className="font-bold font-mono text-slate-900 text-xs">{expiryDateStr}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ICAO Machine Readable Zone (MRZ) */}
            <div className="mt-5 pt-3 border-t-2 border-dashed border-slate-300 font-mono text-[10px] sm:text-xs leading-tight tracking-wider bg-slate-900 text-green-400 p-2.5 rounded overflow-x-auto select-all shadow-inner">
              <div className="whitespace-pre font-bold">{line1}</div>
              <div className="whitespace-pre font-bold mt-1">{line2}</div>
            </div>
          </div>
        )}

        {/* VIEW 3: ADDRESS PAGE */}
        {viewSide === 'ADDRESS' && (
          <div className="w-full max-w-2xl bg-[#faf7ec] rounded-xl border border-slate-300 shadow-2xl p-4 sm:p-6 md:p-8 relative overflow-hidden text-slate-900 font-sans">
            <div className="border-b-2 border-slate-300 pb-3 mb-4 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-slate-500 block">
                  भारत गणराज्य / REPUBLIC OF INDIA
                </span>
                <span className="text-xs sm:text-sm font-extrabold tracking-widest text-[#0b1d3a]">
                  PARENT / SPOUSE & ADDRESS DETAILS
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-slate-500">PAGE 36</span>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-slate-500 block">Name of Father / Legal Guardian (पिता का नाम)</span>
                  <span className="font-bold text-slate-900 uppercase">
                    {family.fatherGivenName} {family.fatherSurname}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-500 block">Name of Mother (माता का नाम)</span>
                  <span className="font-bold text-slate-900 uppercase">
                    {family.motherGivenName} {family.motherSurname}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-slate-500 block">Name of Spouse (पति/पत्नी का नाम)</span>
                  <span className="font-bold text-slate-900 uppercase">
                    {family.spouseGivenName ? `${family.spouseGivenName} ${family.spouseSurname || ''}` : 'NOT APPLICABLE'}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-500 block">Emigration Check (ECR) Status</span>
                  <span className="font-bold text-slate-900">
                    {applicant.isEligibleNonECR ? 'NON-ECR (Emigration Check Not Required)' : 'ECR (Emigration Check Required)'}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-[10px] text-slate-500 block">Present Address (वर्तमान आवासीय पता)</span>
                <p className="font-bold text-slate-900 uppercase mt-0.5 leading-relaxed">
                  {address.houseAndStreet}, {address.villageTownCity}, Police Station: {address.policeStation}, District: {address.district}, State: {address.state} - PIN: {address.pinCode}
                </p>
              </div>

              <div className="bg-slate-100 p-3 rounded-lg border border-slate-200 text-[11px] space-y-1">
                <p><strong>Emergency Contact:</strong> {application.emergency.name} ({application.emergency.mobileNumber})</p>
                <p><strong>Police Verification Station:</strong> {address.policeStation}, {address.district}</p>
                <p><strong>Application Reference:</strong> ARN: {application.id} | File: {application.fileNumber}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
