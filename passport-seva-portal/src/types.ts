export interface UserAccount {
  id: string;
  loginId: string;
  givenName: string;
  surname: string;
  email: string;
  dob: string;
  passportOffice: string;
  password?: string;
  hintQuestion?: string;
  hintAnswer?: string;
  createdAt: string;
}

export type ServiceType = 'FRESH' | 'REISSUE' | 'PCC';
export type ApplicationType = 'NORMAL' | 'TATKAAL';
export type BookletType = '36_PAGES' | '60_PAGES';
export type ValidityType = '10_YEARS' | '5_YEARS_MINOR';

export type ApplicationStatus =
  | 'DRAFT'
  | 'SUBMITTED'
  | 'FEE_PAID'
  | 'APPOINTMENT_SCHEDULED'
  | 'BIOMETRICS_VERIFIED'
  | 'POLICE_VERIFICATION_PENDING'
  | 'POLICE_VERIFICATION_CLEAR'
  | 'PRINTING_AT_PRESS'
  | 'PASSPORT_DISPATCHED'
  | 'PASSPORT_DELIVERED';

export interface ApplicantDetails {
  givenName: string;
  surname: string;
  gender: 'MALE' | 'FEMALE' | 'TRANSGENDER';
  aliases?: string;
  hasChangedName: boolean;
  previousName?: string;
  dob: string; // YYYY-MM-DD
  placeOfBirth: string;
  district: string;
  state: string;
  country: string;
  maritalStatus: 'SINGLE' | 'MARRIED' | 'DIVORCED' | 'WIDOWED' | 'SEPARATED';
  citizenshipBy: 'BIRTH' | 'DESCENT' | 'REGISTRATION_NATURALIZATION';
  panNumber?: string;
  voterId?: string;
  employmentType: 'GOVERNMENT' | 'PRIVATE' | 'SELF_EMPLOYED' | 'STUDENT' | 'HOMEMAKER' | 'RETIRED' | 'OTHER';
  isGovtServantSpouse: boolean;
  educationQualification: 'GRADUATE_AND_ABOVE' | '10TH_PASS_AND_ABOVE' | 'BETWEEN_8TH_AND_9TH' | 'LESS_THAN_8TH';
  isEligibleNonECR: boolean;
  aadhaarNumber?: string;
  distinguishingMark?: string;
}

export interface FamilyDetails {
  fatherGivenName: string;
  fatherSurname: string;
  motherGivenName: string;
  motherSurname: string;
  guardianGivenName?: string;
  guardianSurname?: string;
  spouseGivenName?: string;
  spouseSurname?: string;
}

export interface AddressDetails {
  houseAndStreet: string;
  villageTownCity: string;
  district: string;
  policeStation: string;
  state: string;
  pinCode: string;
  mobileNumber: string;
  telephoneNumber?: string;
  email: string;
  isPermanentSameAsPresent: boolean;
  permanentAddress?: string;
}

export interface EmergencyContact {
  name: string;
  address: string;
  mobileNumber: string;
  email?: string;
}

export interface UploadedDocuments {
  photoDataUrl?: string;
  signatureDataUrl?: string;
  dobProofType?: string;
  addressProofType?: string;
  nonEcrProofType?: string;
}

export interface PassportApplication {
  id: string; // ARN (e.g. ARN26082498214)
  fileNumber: string; // e.g. DEL078921829124
  userId: string;
  serviceType: ServiceType;
  applicationType: ApplicationType;
  bookletType: BookletType;
  validityType: ValidityType;
  applicant: ApplicantDetails;
  family: FamilyDetails;
  address: AddressDetails;
  emergency: EmergencyContact;
  documents: UploadedDocuments;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
  appointment?: {
    pskName: string;
    pskAddress: string;
    date: string;
    timeSlot: string;
    reportingTime: string;
    batchNumber: string;
    counterNumber?: string;
  };
  tracking?: {
    speedPostId?: string;
    policeVerificationStation?: string;
    policeVerificationOfficer?: string;
    verificationDate?: string;
    dispatchDate?: string;
    estimatedDeliveryDate?: string;
  };
  feeAmount: number;
  paymentId?: string;
  passportNumber?: string; // Specimen fake passport number e.g. Z9821456
}

export interface PSKCentre {
  id: string;
  name: string;
  city: string;
  state: string;
  type: 'PSK' | 'POPSK' | 'RPO';
  address: string;
  nextAvailableNormal: string;
  nextAvailableTatkaal: string;
  dailyCapacity: number;
  availableSlots: string[];
}

export interface StatusUpdateLog {
  id: string;
  arn: string;
  timestamp: string;
  previousStatus: ApplicationStatus;
  newStatus: ApplicationStatus;
  description: string;
  emailSentTo: string;
  emailSubject: string;
  emailPreview: string;
}
