import React, { useState } from 'react';
import {
  FileText,
  User,
  Users,
  MapPin,
  Upload,
  Calendar,
  IndianRupee,
  CheckCircle2,
  AlertCircle,
  Camera,
  ArrowLeft,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  Trash2,
  ImageIcon,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PassportApplication, ServiceType, ApplicationType, BookletType, ValidityType, UserAccount } from '../types';
import { PSK_CENTRES } from '../data/mockData';
import { ALL_INDIAN_STATES } from '../data/indianStates';
import { AuthBarrier } from './AuthBarrier';
import { useLanguage } from '../utils/i18n';

interface Props {
  currentUser?: UserAccount | null;
  onApplicationCreated: (app: PassportApplication) => void;
  onCancel: () => void;
  onOpenAuth?: (mode: 'LOGIN' | 'REGISTER') => void;
}

export const ApplicationWizard: React.FC<Props> = ({ currentUser, onApplicationCreated, onCancel, onOpenAuth }) => {
  const { t } = useLanguage();

  if (!currentUser) {
    return (
      <AuthBarrier
        title={t('auth_barrier_heading', 'Authentication Required: Apply for Passport')}
        serviceName={t('nav_apply', 'Online Passport Application')}
        description="To fill and submit an online passport application, schedule appointments at PSKs, and pay government fees, please login with your registered Login ID or create a new citizen account."
        icon={FileText}
        onOpenAuth={onOpenAuth || (() => {})}
      />
    );
  }

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [stepErrorBanner, setStepErrorBanner] = useState<string | null>(null);

  // STEP 1: Service Selection
  const [serviceType, setServiceType] = useState<ServiceType>('FRESH');
  const [applicationType, setApplicationType] = useState<ApplicationType>('NORMAL');
  const [bookletType, setBookletType] = useState<BookletType>('36_PAGES');
  const [validityType, setValidityType] = useState<ValidityType>('10_YEARS');

  // STEP 2: Applicant Personal Details (Initial values empty or strictly from logged in profile)
  const [givenName, setGivenName] = useState(currentUser?.givenName || '');
  const [surname, setSurname] = useState(currentUser?.surname || '');
  const [gender, setGender] = useState<'MALE' | 'FEMALE' | 'TRANSGENDER' | ''>('');
  const [dob, setDob] = useState(currentUser?.dob || '');
  const [placeOfBirth, setPlaceOfBirth] = useState('');
  const [district, setDistrict] = useState('');
  const [state, setState] = useState('');
  const [maritalStatus, setMaritalStatus] = useState<'SINGLE' | 'MARRIED' | 'DIVORCED' | 'WIDOWED' | 'SEPARATED' | ''>('');
  const [panNumber, setPanNumber] = useState('');
  const [employmentType, setEmploymentType] = useState<'GOVERNMENT' | 'PRIVATE' | 'SELF_EMPLOYED' | 'STUDENT' | 'HOMEMAKER' | 'RETIRED' | 'OTHER' | ''>('');
  const [education, setEducation] = useState<'GRADUATE_AND_ABOVE' | '10TH_PASS_AND_ABOVE' | 'BETWEEN_8TH_AND_9TH' | 'LESS_THAN_8TH' | ''>('');
  const [isEligibleNonECR, setIsEligibleNonECR] = useState(false);
  const [aadhaarNumber, setAadhaarNumber] = useState('');

  // STEP 3: Family Details (All clean empty by default - no dummy data)
  const [fatherGivenName, setFatherGivenName] = useState('');
  const [fatherSurname, setFatherSurname] = useState('');
  const [motherGivenName, setMotherGivenName] = useState('');
  const [motherSurname, setMotherSurname] = useState('');
  const [spouseGivenName, setSpouseGivenName] = useState('');
  const [spouseSurname, setSpouseSurname] = useState('');

  // STEP 4: Address Details (All clean empty by default - no dummy data)
  const [houseAndStreet, setHouseAndStreet] = useState('');
  const [villageTownCity, setVillageTownCity] = useState('');
  const [policeStation, setPoliceStation] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');

  // STEP 5: Docs & Photo & PSK selection
  const [dobProof, setDobProof] = useState('Aadhaar Card (with Full DOB)');
  const [addressProof, setAddressProof] = useState('Water/Electricity Bill or Bank Passbook');
  const [nonEcrProof, setNonEcrProof] = useState('Higher Secondary / Degree Certificate');
  const [photoDataUrl, setPhotoDataUrl] = useState<string>('');
  const [signatureDataUrl, setSignatureDataUrl] = useState<string>('');
  const [selectedPskId, setSelectedPskId] = useState<string>(PSK_CENTRES[0]?.id || '');
  const [selectedSlot, setSelectedSlot] = useState<string>(PSK_CENTRES[0]?.availableSlots[0] || '09:30 AM - 10:15 AM');
  const [declarationAccepted, setDeclarationAccepted] = useState(false);

  // Fee calculation
  const baseFee = serviceType === 'PCC' ? 500 : bookletType === '60_PAGES' ? 2000 : 1500;
  const tatkaalSurcharge = applicationType === 'TATKAAL' ? 2000 : 0;
  const totalFee = baseFee + tatkaalSurcharge;

  // Clear specific field error on change
  const clearFieldError = (field: string) => {
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Photo size exceeds 5MB limit. Please upload a smaller image.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoDataUrl(reader.result as string);
        clearFieldError('photoDataUrl');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSignatureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('Signature size exceeds 2MB limit.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setSignatureDataUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Validation logic for each step
  const validateStep = (stepNumber: number): boolean => {
    const errors: Record<string, string> = {};

    if (stepNumber === 1) {
      if (!serviceType) errors.serviceType = 'Please select a service type';
      if (!applicationType) errors.applicationType = 'Please select an application scheme';
      if (!bookletType) errors.bookletType = 'Please select a booklet type';
      if (!validityType) errors.validityType = 'Please select validity period';
    } else if (stepNumber === 2) {
      if (!givenName.trim()) errors.givenName = 'Given Name is mandatory';
      else if (givenName.trim().length < 2) errors.givenName = 'Given Name must be at least 2 characters';

      if (!surname.trim()) errors.surname = 'Surname is mandatory';

      if (!gender) errors.gender = 'Please select gender';

      if (!dob) errors.dob = 'Date of Birth is mandatory';
      else {
        const dobDate = new Date(dob);
        const today = new Date();
        if (isNaN(dobDate.getTime()) || dobDate >= today) {
          errors.dob = 'Please select a valid past Date of Birth';
        }
      }

      if (!placeOfBirth.trim()) errors.placeOfBirth = 'Place of Birth (Village/City) is mandatory';
      if (!district.trim()) errors.district = 'District of Birth is mandatory';
      if (!state.trim()) errors.state = 'Please select State / UT of Birth';
      if (!maritalStatus) errors.maritalStatus = 'Please select marital status';

      const cleanAadhaar = aadhaarNumber.replace(/[\s-]/g, '');
      if (!cleanAadhaar) errors.aadhaarNumber = '12-digit Aadhaar Number is mandatory';
      else if (!/^\d{12}$/.test(cleanAadhaar)) errors.aadhaarNumber = 'Aadhaar must be exactly 12 numeric digits';

      if (panNumber.trim() && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i.test(panNumber.trim())) {
        errors.panNumber = 'Invalid PAN format (e.g. ABCDE1234F)';
      }

      if (!education) errors.education = 'Educational Qualification is mandatory';
      if (!employmentType) errors.employmentType = 'Employment Type is mandatory';
    } else if (stepNumber === 3) {
      if (!fatherGivenName.trim()) errors.fatherGivenName = "Father's Given Name is mandatory";
      if (!fatherSurname.trim()) errors.fatherSurname = "Father's Surname is mandatory";
      if (!motherGivenName.trim()) errors.motherGivenName = "Mother's Given Name is mandatory";
      if (!motherSurname.trim()) errors.motherSurname = "Mother's Surname is mandatory";

      if (maritalStatus === 'MARRIED' && !spouseGivenName.trim()) {
        errors.spouseGivenName = "Spouse's Given Name is mandatory for married applicants";
      }
    } else if (stepNumber === 4) {
      if (!houseAndStreet.trim()) errors.houseAndStreet = 'House No. & Street address is mandatory';
      if (!villageTownCity.trim()) errors.villageTownCity = 'Village / Town / City is mandatory';
      if (!policeStation.trim()) errors.policeStation = 'Police Station Jurisdiction is mandatory';

      const cleanPin = pinCode.trim();
      if (!cleanPin) errors.pinCode = 'PIN Code is mandatory';
      else if (!/^\d{6}$/.test(cleanPin)) errors.pinCode = 'PIN Code must be exactly 6 numeric digits';

      const cleanMobile = mobileNumber.replace(/[\s+-]/g, '');
      if (!cleanMobile) errors.mobileNumber = 'Mobile number is mandatory for tracking alerts';
      else if (!/^\d{10}$/.test(cleanMobile.slice(-10))) errors.mobileNumber = 'Enter a valid 10-digit mobile number';

      if (!email.trim()) errors.email = 'Email address is mandatory for official dispatch notifications';
      else if (!/\S+@\S+\.\S+/.test(email.trim())) errors.email = 'Enter a valid email address';

      if (!emergencyName.trim()) errors.emergencyName = 'Emergency contact person name is mandatory';

      const cleanEmergencyMobile = emergencyPhone.replace(/[\s+-]/g, '');
      if (!cleanEmergencyMobile) errors.emergencyPhone = 'Emergency contact number is mandatory';
      else if (!/^\d{10}$/.test(cleanEmergencyMobile.slice(-10))) errors.emergencyPhone = 'Enter a valid 10-digit emergency phone number';
    } else if (stepNumber === 5) {
      if (!photoDataUrl) {
        errors.photoDataUrl = 'Passport-size photo upload is mandatory for your e-Passport specimen booklet';
      }
      if (!dobProof) errors.dobProof = 'Proof of Date of Birth is mandatory';
      if (!addressProof) errors.addressProof = 'Proof of Address is mandatory';
      if (!selectedPskId) errors.selectedPskId = 'Please select a Passport Seva Kendra';
      if (!selectedSlot) errors.selectedSlot = 'Please select an appointment slot';
      if (!declarationAccepted) errors.declarationAccepted = 'You must accept the legal declaration before submitting';
    }

    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      setStepErrorBanner('Please fill in all mandatory details marked in red before proceeding.');
      return false;
    }

    setStepErrorBanner(null);
    return true;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handleStepClick = (targetStep: number) => {
    if (targetStep < currentStep) {
      setCurrentStep(targetStep);
      setStepErrorBanner(null);
    } else if (targetStep === currentStep + 1) {
      handleNextStep();
    } else {
      // Validate current step before allowing jump
      if (validateStep(currentStep)) {
        setCurrentStep(targetStep);
        setStepErrorBanner(null);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateStep(5)) {
      return;
    }

    // Generate authentic Indian ARN & File Number
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const arn = `ARN2608${randomSuffix}`;
    const pskPrefix = (state.slice(0, 3) || 'DEL').toUpperCase();
    const fileNum = `${pskPrefix}${Math.floor(100000000000 + Math.random() * 900000000000)}`;
    const specimenPassNum = `Z${Math.floor(1000000 + Math.random() * 9000000)}`;

    const chosenPsk = PSK_CENTRES.find((p) => p.id === selectedPskId) || PSK_CENTRES[0];

    const newApp: PassportApplication = {
      id: arn,
      fileNumber: fileNum,
      userId: currentUser ? currentUser.id : 'user_active',
      serviceType,
      applicationType,
      bookletType,
      validityType,
      applicant: {
        givenName: givenName.trim().toUpperCase(),
        surname: surname.trim().toUpperCase(),
        gender: (gender || 'MALE') as any,
        hasChangedName: false,
        dob,
        placeOfBirth: placeOfBirth.trim().toUpperCase(),
        district: district.trim().toUpperCase(),
        state: state.trim().toUpperCase(),
        country: 'INDIA',
        maritalStatus: (maritalStatus || 'SINGLE') as any,
        citizenshipBy: 'BIRTH',
        panNumber: panNumber.trim().toUpperCase() || undefined,
        employmentType: (employmentType || 'PRIVATE') as any,
        isGovtServantSpouse: false,
        educationQualification: (education || 'GRADUATE_AND_ABOVE') as any,
        isEligibleNonECR,
        aadhaarNumber: aadhaarNumber.trim(),
      },
      family: {
        fatherGivenName: fatherGivenName.trim().toUpperCase(),
        fatherSurname: fatherSurname.trim().toUpperCase(),
        motherGivenName: motherGivenName.trim().toUpperCase(),
        motherSurname: motherSurname.trim().toUpperCase(),
        spouseGivenName: spouseGivenName ? spouseGivenName.trim().toUpperCase() : undefined,
        spouseSurname: spouseSurname ? spouseSurname.trim().toUpperCase() : undefined,
      },
      address: {
        houseAndStreet: houseAndStreet.trim().toUpperCase(),
        villageTownCity: villageTownCity.trim().toUpperCase(),
        district: district.trim().toUpperCase(),
        policeStation: policeStation.trim().toUpperCase(),
        state: state.trim().toUpperCase(),
        pinCode: pinCode.trim(),
        mobileNumber: mobileNumber.trim(),
        email: email.trim(),
        isPermanentSameAsPresent: true,
      },
      emergency: {
        name: emergencyName.trim().toUpperCase(),
        address: `${houseAndStreet.trim().toUpperCase()}, ${villageTownCity.trim().toUpperCase()}`,
        mobileNumber: emergencyPhone.trim(),
        email: email.trim(),
      },
      documents: {
        dobProofType: dobProof,
        addressProofType: addressProof,
        nonEcrProofType: isEligibleNonECR ? nonEcrProof : undefined,
        photoDataUrl,
        signatureDataUrl,
      },
      status: 'APPOINTMENT_SCHEDULED',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      appointment: {
        pskName: chosenPsk.name,
        pskAddress: chosenPsk.address,
        date: applicationType === 'TATKAAL' ? '2026-08-26' : '2026-08-28',
        timeSlot: selectedSlot,
        reportingTime: selectedSlot.split(' - ')[0] || '09:30 AM',
        batchNumber: `${chosenPsk.id.slice(0, 3).toUpperCase()}-B-${Math.floor(100 + Math.random() * 900)}`,
        counterNumber: 'Counter A-02',
      },
      feeAmount: totalFee,
      paymentId: `SBI_EPAY_${Math.floor(100000000 + Math.random() * 900000000)}`,
      passportNumber: specimenPassNum,
    };

    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
    });

    onApplicationCreated(newApp);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" id="application-wizard-form">
      {/* Wizard Header */}
      <div className="bg-[#0B2545] text-white p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="bg-amber-400 text-slate-950 font-bold text-xs px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Form 1 - Citizen Online Application
            </span>
            <h2 className="text-xl sm:text-2xl font-bold mt-1.5">
              Apply for Fresh / Re-issue of Indian Passport
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Please enter your accurate personal, family, address, and photo details. All fields marked with <span className="text-amber-300 font-bold">*</span> are strictly mandatory.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 px-4 py-2.5 rounded-xl border border-white/20 shrink-0">
            <IndianRupee className="w-5 h-5 text-amber-400" />
            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-300 block">Total Government Fee</span>
              <span className="text-lg font-bold text-white">₹{totalFee}</span>
            </div>
          </div>
        </div>

        {/* Step Progression Indicator */}
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2 mt-6 pt-2 border-t border-white/10">
          {[
            { step: 1, label: 'Service Type', icon: FileText },
            { step: 2, label: 'Applicant Details', icon: User },
            { step: 3, label: 'Family Details', icon: Users },
            { step: 4, label: 'Address & Police', icon: MapPin },
            { step: 5, label: 'Photo & Slot', icon: Upload },
          ].map((s) => {
            const Icon = s.icon;
            const isCompleted = currentStep > s.step;
            const isCurrent = currentStep === s.step;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => handleStepClick(s.step)}
                className={`flex flex-col items-center p-2 rounded-xl transition text-center ${
                  isCurrent
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                    : isCompleted
                    ? 'bg-white/20 text-white hover:bg-white/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-1">
                  <Icon className="w-3.5 h-3.5" />
                  <span className="text-xs hidden sm:inline">Step {s.step}</span>
                </div>
                <span className="text-[11px] font-medium truncate w-full mt-0.5">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Validation Alert Banner */}
      {stepErrorBanner && (
        <div className="mx-6 sm:mx-8 mt-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">{stepErrorBanner}</p>
            <p className="text-xs text-red-600 mt-0.5">Please review the highlighted mandatory fields below.</p>
          </div>
        </div>
      )}

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
        {/* STEP 1: SERVICE TYPE */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                1. Select Passport Service & Booklet Specifications
              </h3>
              <span className="text-xs text-slate-500 font-semibold">Step 1 of 5</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Service Type */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                  Service Applying For <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'FRESH', title: 'Fresh Passport', desc: 'Applying for the very first time' },
                    { id: 'REISSUE', title: 'Re-issue of Passport', desc: 'Renewal, damaged, or lost' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setServiceType(item.id as ServiceType);
                        clearFieldError('serviceType');
                      }}
                      className={`p-4 rounded-xl border text-left transition ${
                        serviceType === item.id
                          ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <span className="block font-bold text-sm text-slate-900">{item.title}</span>
                      <span className="text-xs text-slate-500 mt-1 block">{item.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Scheme / Application Type */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                  Application Scheme <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'NORMAL', title: 'Normal Scheme', desc: 'Standard processing (₹1,500)' },
                    { id: 'TATKAAL', title: 'Tatkaal Scheme', desc: 'Fast-track 3-day dispatch (+₹2,000)' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setApplicationType(item.id as ApplicationType);
                        clearFieldError('applicationType');
                      }}
                      className={`p-4 rounded-xl border text-left transition ${
                        applicationType === item.id
                          ? 'border-orange-600 bg-orange-50/50 ring-2 ring-orange-500/20'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <span className="block font-bold text-sm text-slate-900">{item.title}</span>
                      <span className="text-xs text-slate-500 mt-1 block">{item.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Booklet Pages */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                  Type of Passport Booklet <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: '36_PAGES', title: '36 Pages Booklet', desc: 'Standard passport booklet' },
                    { id: '60_PAGES', title: '60 Pages Jumbo', desc: 'For frequent flyers (+₹500)' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setBookletType(item.id as BookletType);
                        clearFieldError('bookletType');
                      }}
                      className={`p-4 rounded-xl border text-left transition ${
                        bookletType === item.id
                          ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <span className="block font-bold text-sm text-slate-900">{item.title}</span>
                      <span className="text-xs text-slate-500 mt-1 block">{item.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Validity */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                  Validity Required <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: '10_YEARS', title: '10 Years Validity', desc: 'Standard adult validity' },
                    { id: '5_YEARS_MINOR', title: '5 Years (Minors)', desc: 'For applicants under 18 years' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setValidityType(item.id as ValidityType);
                        clearFieldError('validityType');
                      }}
                      className={`p-4 rounded-xl border text-left transition ${
                        validityType === item.id
                          ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <span className="block font-bold text-sm text-slate-900">{item.title}</span>
                      <span className="text-xs text-slate-500 mt-1 block">{item.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: APPLICANT DETAILS */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                2. Applicant Personal & Demographic Information
              </h3>
              <span className="text-xs text-slate-500 font-semibold">Step 2 of 5</span>
            </div>

            {/* Quick Passport Photo Upload Banner */}
            <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 border border-blue-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-20 bg-white rounded-xl border-2 border-dashed border-blue-400 overflow-hidden shrink-0 flex items-center justify-center relative shadow-sm">
                  {photoDataUrl ? (
                    <img src={photoDataUrl} alt="Applicant Passport Photo" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center p-1 text-blue-500">
                      <Camera className="w-6 h-6 mx-auto" />
                      <span className="text-[8px] font-bold block mt-1">3.5x4.5cm</span>
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    Passport Size Photo (Biometric ICAO standard)
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5 max-w-md">
                    Upload your recent color photograph with a plain white background. This photo will be printed directly onto your specimen e-Passport booklet and appointment slip.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <label className="cursor-pointer px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition shadow flex items-center justify-center gap-2 w-full sm:w-auto">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{photoDataUrl ? 'Change Photo' : 'Upload Passport Photo'}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                </label>
                {photoDataUrl && (
                  <button
                    type="button"
                    onClick={() => setPhotoDataUrl('')}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition"
                    title="Remove Photo"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Given Name (First & Middle) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={givenName}
                  onChange={(e) => {
                    setGivenName(e.target.value.toUpperCase());
                    clearFieldError('givenName');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none uppercase ${
                    formErrors.givenName ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="Enter your First Name"
                />
                {formErrors.givenName && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.givenName}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Surname (Last Name) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={surname}
                  onChange={(e) => {
                    setSurname(e.target.value.toUpperCase());
                    clearFieldError('surname');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none uppercase ${
                    formErrors.surname ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="Enter your Surname"
                />
                {formErrors.surname && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.surname}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Gender <span className="text-red-500">*</span>
                </label>
                <select
                  value={gender}
                  onChange={(e) => {
                    setGender(e.target.value as any);
                    clearFieldError('gender');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white ${
                    formErrors.gender ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                >
                  <option value="">-- Select Gender --</option>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="TRANSGENDER">Transgender</option>
                </select>
                {formErrors.gender && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.gender}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Date of Birth <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={dob}
                  onChange={(e) => {
                    setDob(e.target.value);
                    clearFieldError('dob');
                  }}
                  max={new Date().toISOString().split('T')[0]}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                    formErrors.dob ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                />
                {formErrors.dob && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.dob}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Place of Birth (Village / Town / City) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={placeOfBirth}
                  onChange={(e) => {
                    setPlaceOfBirth(e.target.value.toUpperCase());
                    clearFieldError('placeOfBirth');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none uppercase ${
                    formErrors.placeOfBirth ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="e.g. MUMBAI, HYDERABAD, PATNA"
                />
                {formErrors.placeOfBirth && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.placeOfBirth}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  District of Birth <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={district}
                  onChange={(e) => {
                    setDistrict(e.target.value.toUpperCase());
                    clearFieldError('district');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none uppercase ${
                    formErrors.district ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="e.g. SOUTH DELHI, PUNE, JAIPUR"
                />
                {formErrors.district && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.district}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  State / UT of Birth <span className="text-red-500">*</span>
                </label>
                <select
                  value={state}
                  onChange={(e) => {
                    setState(e.target.value);
                    clearFieldError('state');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white ${
                    formErrors.state ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                >
                  <option value="">-- Select State / UT --</option>
                  {ALL_INDIAN_STATES.map((s) => (
                    <option key={s} value={s.toUpperCase()}>
                      {s}
                    </option>
                  ))}
                </select>
                {formErrors.state && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.state}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Marital Status <span className="text-red-500">*</span>
                </label>
                <select
                  value={maritalStatus}
                  onChange={(e) => {
                    setMaritalStatus(e.target.value as any);
                    clearFieldError('maritalStatus');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white ${
                    formErrors.maritalStatus ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                >
                  <option value="">-- Select Status --</option>
                  <option value="SINGLE">Single</option>
                  <option value="MARRIED">Married</option>
                  <option value="DIVORCED">Divorced</option>
                  <option value="WIDOWED">Widowed</option>
                  <option value="SEPARATED">Separated</option>
                </select>
                {formErrors.maritalStatus && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.maritalStatus}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Aadhaar Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={14}
                  value={aadhaarNumber}
                  onChange={(e) => {
                    setAadhaarNumber(e.target.value);
                    clearFieldError('aadhaarNumber');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                    formErrors.aadhaarNumber ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="12-digit Aadhaar (e.g. 1234 5678 9012)"
                />
                {formErrors.aadhaarNumber && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.aadhaarNumber}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  PAN Number (Optional)
                </label>
                <input
                  type="text"
                  maxLength={10}
                  value={panNumber}
                  onChange={(e) => {
                    setPanNumber(e.target.value.toUpperCase());
                    clearFieldError('panNumber');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold uppercase focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                    formErrors.panNumber ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="10-digit PAN (e.g. ABCDE1234F)"
                />
                {formErrors.panNumber && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.panNumber}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Educational Qualification <span className="text-red-500">*</span>
                </label>
                <select
                  value={education}
                  onChange={(e) => {
                    setEducation(e.target.value as any);
                    clearFieldError('education');
                    if (e.target.value === 'GRADUATE_AND_ABOVE' || e.target.value === '10TH_PASS_AND_ABOVE') {
                      setIsEligibleNonECR(true);
                    }
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white ${
                    formErrors.education ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                >
                  <option value="">-- Select Qualification --</option>
                  <option value="GRADUATE_AND_ABOVE">Graduate and Above (Non-ECR)</option>
                  <option value="10TH_PASS_AND_ABOVE">10th Standard Pass and Above (Non-ECR)</option>
                  <option value="BETWEEN_8TH_AND_9TH">Between 8th and 9th standard (ECR)</option>
                  <option value="LESS_THAN_8TH">Less than 8th standard (ECR)</option>
                </select>
                {formErrors.education && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.education}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Employment Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={employmentType}
                  onChange={(e) => {
                    setEmploymentType(e.target.value as any);
                    clearFieldError('employmentType');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white ${
                    formErrors.employmentType ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                >
                  <option value="">-- Select Employment --</option>
                  <option value="PRIVATE">Private Sector</option>
                  <option value="GOVERNMENT">Government / PSU</option>
                  <option value="SELF_EMPLOYED">Self Employed</option>
                  <option value="STUDENT">Student</option>
                  <option value="HOMEMAKER">Homemaker</option>
                  <option value="RETIRED">Retired</option>
                  <option value="OTHER">Other</option>
                </select>
                {formErrors.employmentType && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.employmentType}</p>}
              </div>

              <div className="sm:col-span-2 lg:col-span-3 flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl mt-2">
                <input
                  type="checkbox"
                  id="nonEcrCheck"
                  checked={isEligibleNonECR}
                  onChange={(e) => setIsEligibleNonECR(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <label htmlFor="nonEcrCheck" className="text-xs font-bold text-slate-700 cursor-pointer">
                  Eligible for Non-ECR Category (Emigration Check Not Required for 10th Pass / Graduates)
                </label>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: FAMILY DETAILS */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                3. Family & Legal Guardian Details
              </h3>
              <span className="text-xs text-slate-500 font-semibold">Step 3 of 5</span>
            </div>

            <p className="text-xs text-slate-600">
              Please enter the official names of your parents as per their government identification documents (e.g. Aadhaar, Passport, or Voter ID).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Father&apos;s Given Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fatherGivenName}
                  onChange={(e) => {
                    setFatherGivenName(e.target.value.toUpperCase());
                    clearFieldError('fatherGivenName');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none uppercase ${
                    formErrors.fatherGivenName ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="Enter Father's First Name"
                />
                {formErrors.fatherGivenName && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.fatherGivenName}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Father&apos;s Surname <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fatherSurname}
                  onChange={(e) => {
                    setFatherSurname(e.target.value.toUpperCase());
                    clearFieldError('fatherSurname');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none uppercase ${
                    formErrors.fatherSurname ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="Enter Father's Surname"
                />
                {formErrors.fatherSurname && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.fatherSurname}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Mother&apos;s Given Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={motherGivenName}
                  onChange={(e) => {
                    setMotherGivenName(e.target.value.toUpperCase());
                    clearFieldError('motherGivenName');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none uppercase ${
                    formErrors.motherGivenName ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="Enter Mother's First Name"
                />
                {formErrors.motherGivenName && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.motherGivenName}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Mother&apos;s Surname <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={motherSurname}
                  onChange={(e) => {
                    setMotherSurname(e.target.value.toUpperCase());
                    clearFieldError('motherSurname');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none uppercase ${
                    formErrors.motherSurname ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="Enter Mother's Surname"
                />
                {formErrors.motherSurname && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.motherSurname}</p>}
              </div>

              {maritalStatus === 'MARRIED' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Spouse&apos;s Given Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={spouseGivenName}
                      onChange={(e) => {
                        setSpouseGivenName(e.target.value.toUpperCase());
                        clearFieldError('spouseGivenName');
                      }}
                      className={`w-full p-2.5 rounded-lg border text-sm font-semibold uppercase ${
                        formErrors.spouseGivenName ? 'border-red-500 bg-red-50' : 'border-slate-300'
                      }`}
                      placeholder="Enter Spouse's First Name"
                    />
                    {formErrors.spouseGivenName && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.spouseGivenName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Spouse&apos;s Surname (Optional)
                    </label>
                    <input
                      type="text"
                      value={spouseSurname}
                      onChange={(e) => setSpouseSurname(e.target.value.toUpperCase())}
                      className="w-full p-2.5 rounded-lg border border-slate-300 text-sm font-semibold uppercase"
                      placeholder="Enter Spouse's Surname"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* STEP 4: ADDRESS & POLICE JURISDICTION */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                4. Present Residential Address & Police Verification Jurisdiction
              </h3>
              <span className="text-xs text-slate-500 font-semibold">Step 4 of 5</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  House No., Building, & Street Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={houseAndStreet}
                  onChange={(e) => {
                    setHouseAndStreet(e.target.value.toUpperCase());
                    clearFieldError('houseAndStreet');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none uppercase ${
                    formErrors.houseAndStreet ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="e.g. FLAT 302, SAI APARTMENTS, M.G. ROAD"
                />
                {formErrors.houseAndStreet && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.houseAndStreet}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Village / Town / City <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={villageTownCity}
                  onChange={(e) => {
                    setVillageTownCity(e.target.value.toUpperCase());
                    clearFieldError('villageTownCity');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold uppercase ${
                    formErrors.villageTownCity ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="e.g. BANDRA, INDIRANAGAR"
                />
                {formErrors.villageTownCity && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.villageTownCity}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Police Station Jurisdiction <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={policeStation}
                  onChange={(e) => {
                    setPoliceStation(e.target.value.toUpperCase());
                    clearFieldError('policeStation');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold uppercase ${
                    formErrors.policeStation ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="e.g. INDIRANAGAR POLICE STATION"
                />
                {formErrors.policeStation && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.policeStation}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  PIN Code <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={pinCode}
                  onChange={(e) => {
                    setPinCode(e.target.value);
                    clearFieldError('pinCode');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold ${
                    formErrors.pinCode ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="6-digit PIN (e.g. 560038)"
                />
                {formErrors.pinCode && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.pinCode}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Mobile Number (For Dispatch SMS) <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={mobileNumber}
                  onChange={(e) => {
                    setMobileNumber(e.target.value);
                    clearFieldError('mobileNumber');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold ${
                    formErrors.mobileNumber ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="10-digit mobile (e.g. 9876543210)"
                />
                {formErrors.mobileNumber && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.mobileNumber}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Email Address (For Status Updates) <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError('email');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold ${
                    formErrors.email ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="name@example.com"
                />
                {formErrors.email && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Emergency Contact Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={emergencyName}
                  onChange={(e) => {
                    setEmergencyName(e.target.value.toUpperCase());
                    clearFieldError('emergencyName');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold uppercase ${
                    formErrors.emergencyName ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="Full name of emergency contact"
                />
                {formErrors.emergencyName && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.emergencyName}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Emergency Contact Mobile <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={emergencyPhone}
                  onChange={(e) => {
                    setEmergencyPhone(e.target.value);
                    clearFieldError('emergencyPhone');
                  }}
                  className={`w-full p-2.5 rounded-lg border text-sm font-semibold ${
                    formErrors.emergencyPhone ? 'border-red-500 bg-red-50' : 'border-slate-300'
                  }`}
                  placeholder="10-digit emergency number"
                />
                {formErrors.emergencyPhone && <p className="text-[11px] text-red-600 font-semibold mt-1">{formErrors.emergencyPhone}</p>}
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: PASSPORT PHOTO UPLOAD, DOCUMENTS & PSK SELECTION */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Upload className="w-5 h-5 text-blue-600" />
                5. Mandatory Passport Photo, Self-Declaration & PSK Appointment
              </h3>
              <span className="text-xs text-slate-500 font-semibold">Step 5 of 5</span>
            </div>

            {/* MANDATORY PASSPORT PHOTO UPLOADER BOX */}
            <div className="border-2 border-slate-200 rounded-2xl p-5 sm:p-6 bg-slate-50 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                    <Camera className="w-4 h-4 text-blue-600" />
                    Upload Citizen Passport-Size Photograph <span className="text-red-500">*</span>
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Official biometric size: 3.5 cm x 4.5 cm with plain white background.
                  </p>
                </div>
                {photoDataUrl && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Photo Attached
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                {/* Photo Preview Canvas Box */}
                <div className="flex flex-col items-center justify-center">
                  <div className={`w-36 h-44 rounded-xl border-4 overflow-hidden shadow-md flex items-center justify-center relative bg-white transition-all ${
                    photoDataUrl ? 'border-blue-600' : 'border-dashed border-slate-300'
                  }`}>
                    {photoDataUrl ? (
                      <>
                        <img src={photoDataUrl} alt="Citizen Passport Specimen" className="w-full h-full object-cover" />
                        <div className="absolute bottom-1 right-1 bg-black/70 text-white text-[8px] font-mono px-1 rounded">
                          ICAO 9303
                        </div>
                      </>
                    ) : (
                      <div className="text-center p-3 text-slate-400">
                        <ImageIcon className="w-12 h-12 mx-auto text-slate-300" />
                        <span className="text-[10px] font-bold uppercase block mt-2 text-slate-500">No Photo Selected</span>
                        <span className="text-[9px] text-slate-400">Click Browse to Upload</span>
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 mt-2 uppercase tracking-wider">
                    {givenName || 'APPLICANT'} {surname || ''}
                  </span>
                </div>

                {/* Upload Action & Specs */}
                <div className="md:col-span-2 space-y-3">
                  <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
                    <h5 className="font-bold text-slate-900 flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-blue-600" /> Photo Specifications Required:
                    </h5>
                    <ul className="list-disc list-inside space-y-1 text-slate-600 text-[11px] leading-relaxed">
                      <li>Full frontal face view with neutral expression, eyes looking directly at camera.</li>
                      <li>Plain white or light-colored background (no dark shadows or patterns).</li>
                      <li>Formats accepted: JPEG, PNG, WEBP (Max file size: 5MB).</li>
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <label className="cursor-pointer px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold rounded-xl transition shadow flex items-center gap-2">
                      <Upload className="w-4 h-4" />
                      <span>{photoDataUrl ? 'Choose Different Photo' : 'Select Photo from Device'}</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                    </label>

                    {photoDataUrl && (
                      <button
                        type="button"
                        onClick={() => setPhotoDataUrl('')}
                        className="px-4 py-2.5 border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold rounded-xl transition flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove Photo</span>
                      </button>
                    )}
                  </div>

                  {formErrors.photoDataUrl && (
                    <p className="text-xs text-red-600 font-bold flex items-center gap-1 pt-1">
                      <AlertCircle className="w-4 h-4" /> {formErrors.photoDataUrl}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Document declaration & Appointment Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Document selection */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Self-Declaration of Proofs
                </h4>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Proof of Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={dobProof}
                    onChange={(e) => setDobProof(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                  >
                    <option value="Aadhaar Card (with Full DOB)">Aadhaar Card (with Full DOB)</option>
                    <option value="Birth Certificate from Municipal Corp">Birth Certificate from Municipal Corp</option>
                    <option value="Matriculation Certificate">Matriculation Certificate</option>
                    <option value="PAN Card">PAN Card</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Proof of Present Address <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={addressProof}
                    onChange={(e) => setAddressProof(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                  >
                    <option value="Water/Electricity Bill or Bank Passbook">Water/Electricity Bill or Bank Passbook</option>
                    <option value="Aadhaar Card">Aadhaar Card</option>
                    <option value="Registered Rent Agreement">Registered Rent Agreement</option>
                    <option value="Voter ID Card">Voter ID Card</option>
                  </select>
                </div>

                {/* Optional Signature Upload */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Specimen Signature (Optional)
                  </label>
                  <label className="border border-dashed border-slate-300 hover:border-blue-500 rounded-xl p-3 text-center cursor-pointer flex items-center justify-between transition bg-white">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <FileText className="w-4 h-4 text-slate-400" />
                      <span>{signatureDataUrl ? 'Signature Uploaded ✓' : 'Upload signature on white paper'}</span>
                    </div>
                    <span className="text-[10px] font-bold text-blue-600">Browse</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleSignatureUpload} />
                  </label>
                </div>
              </div>

              {/* PSK Selection & Legal Check */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-orange-600" />
                  Passport Seva Kendra (PSK) & Slot
                </h4>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Select PSK / POPSK <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={selectedPskId}
                    onChange={(e) => setSelectedPskId(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                  >
                    {PSK_CENTRES.map((psk) => (
                      <option key={psk.id} value={psk.id}>
                        {psk.name} ({psk.city})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Available Reporting Slot <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={selectedSlot}
                    onChange={(e) => setSelectedSlot(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                  >
                    {PSK_CENTRES.find((p) => p.id === selectedPskId)?.availableSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Mandatory Terms Checkbox */}
                <div className={`p-4 rounded-xl border transition ${
                  formErrors.declarationAccepted ? 'bg-red-50 border-red-300 ring-2 ring-red-400/20' : 'bg-amber-50 border-amber-200'
                }`}>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={declarationAccepted}
                      onChange={(e) => {
                        setDeclarationAccepted(e.target.checked);
                        clearFieldError('declarationAccepted');
                      }}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 shrink-0 mt-0.5"
                    />
                    <div className="text-xs text-amber-950">
                      <span className="font-bold block">Legal Declaration under Passports Act, 1967 <span className="text-red-600">*</span></span>
                      <p className="mt-0.5 leading-relaxed text-[11px] text-amber-900">
                        I declare that I am a citizen of India and all personal, family, and address information entered above is true and authentic.
                      </p>
                    </div>
                  </label>
                  {formErrors.declarationAccepted && (
                    <p className="text-[11px] text-red-600 font-bold mt-2 pl-7">{formErrors.declarationAccepted}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Wizard Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-200">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => {
                setCurrentStep((prev) => prev - 1);
                setStepErrorBanner(null);
              }}
              className="flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-100 rounded-xl transition"
            >
              <ArrowLeft className="w-4 h-4" /> Previous Step
            </button>
          ) : (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-500 hover:text-slate-800 transition"
            >
              Cancel Application
            </button>
          )}

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={handleNextStep}
              className="flex items-center gap-1.5 px-6 sm:px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold rounded-xl transition shadow-md hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Continue to Step {currentStep + 1}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white text-xs sm:text-sm font-bold rounded-xl transition shadow-lg shadow-emerald-600/20 hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>Submit Application & Generate Specimen (₹{totalFee})</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
