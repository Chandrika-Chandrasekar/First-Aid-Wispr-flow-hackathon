export type LanguageCode = 'en' | 'kn' | 'hi';

export type ProtocolId =
  | 'severe_bleeding'
  | 'burns_scalds'
  | 'adult_choking'
  | 'child_infant_choking'
  | 'cardiac_arrest_cpr'
  | 'unconscious_breathing'
  | 'seizures'
  | 'fractures'
  | 'spinal_injuries'
  | 'snakebite'
  | 'poisoning'
  | 'severe_allergic_reaction'
  | 'breathing_difficulties'
  | 'road_accidents'
  | 'heart_attack'
  | 'stroke'
  | 'unclear_emergency';

export type SeverityLevel = 'critical' | 'urgent' | 'moderate';
export type ClinicalReviewStatus = 'requires_clinical_review' | 'medically_reviewed';
export type TriageAnswer = 'yes' | 'no' | 'unknown';
export type PatientAgeGroup = 'adult' | 'child' | 'infant' | 'unknown';

export interface TriageContext {
  sceneSafe: TriageAnswer;
  isConscious: TriageAnswer;
  isBreathingNormally: TriageAnswer;
  hasSevereBleeding: TriageAnswer;
  patientAgeGroup: PatientAgeGroup;
  embeddedObject: TriageAnswer;
  soakedThrough: TriageAnswer;
}

export interface ProtocolStep {
  id: string;
  stepNumber: number;
  title: Record<LanguageCode, string>;
  spokenInstruction: Record<LanguageCode, string>;
  detailedExplanation: Record<LanguageCode, string>;
  exactActions: Record<LanguageCode, string[]>;
  precautions: Record<LanguageCode, string>;
  waitForConfirmation?: boolean;
  questionPrompt?: Record<LanguageCode, string>;
  ageVariants?: {
    adult: Record<LanguageCode, string>;
    child: Record<LanguageCode, string>;
    infant: Record<LanguageCode, string>;
  };
  conditionalNote?: {
    condition: 'embeddedObject' | 'soakedThrough' | 'notBreathing' | 'unconscious';
    text: Record<LanguageCode, string>;
  };
}

export interface FollowUpQuestion {
  id: string;
  field: keyof TriageContext;
  question: Record<LanguageCode, string>;
  quickOptions: {
    value: string;
    label: Record<LanguageCode, string>;
  }[];
  ifNoBranchToProtocol?: ProtocolId;
  ifYesBranchToProtocol?: ProtocolId;
}

export interface FirstAidProtocol {
  id: ProtocolId;
  code: string;
  severity: SeverityLevel;
  title: Record<LanguageCode, string>;
  shortSummary: Record<LanguageCode, string>;
  recognitionSigns: Record<LanguageCode, string[]>;
  immediateDangerWarnings: Record<LanguageCode, string[]>;
  initialAssessment: Record<LanguageCode, string>;
  doNotDo: Record<LanguageCode, string[]>;
  whenToSeekEmergency: Record<LanguageCode, string>;
  ageConsiderations: Record<LanguageCode, string>;
  followUpQuestions: FollowUpQuestion[];
  steps: ProtocolStep[];
  sources: string[];
  defaultReviewStatus: ClinicalReviewStatus;
  lastReviewedDate: string;
  keywords: {
    en: string[];
    kn: string[];
    hi: string[];
  };
}

export interface EmergencyClassificationResult {
  protocolId: ProtocolId;
  secondaryProtocolIds?: ProtocolId[];
  confidence: 'high' | 'medium' | 'low';
  detectedLanguage: LanguageCode;
  source: 'gemini' | 'offline_rules';
  needsClarification: boolean;
  clarifyingQuestion?: string;
  isNonEmergency?: boolean;
  userQuery?: string;
  extractedContext: Partial<TriageContext>;
  safetyNote: string;
}

export interface HospitalResult {
  id: string;
  name: string;
  address: string;
  distanceKm: number | null;
  phone: string | null;
  lat: number;
  lng: number;
  source: 'google_places' | 'openstreetmap' | 'offline_directory';
  facilityType?: 'hospital' | 'clinic';
  mapsUrl: string;
}

export type ResponderCategory = 'doctor' | 'nurse' | 'paramedic' | 'certified_first_aider';
export type ResponderVerificationStatus = 'pending_verification' | 'verified' | 'rejected' | 'suspended';
export type ResponderAvailabilityStatus = 'available' | 'busy' | 'offline';

export interface ResponderProfile {
  id: string;
  uid: string;
  fullName: string;
  category: ResponderCategory;
  qualification: string;
  registrationNumber?: string;
  issuingAuthority: string;
  languages: LanguageCode[];
  serviceRadiusKm: number;
  cityArea: string;
  availabilityStatus: ResponderAvailabilityStatus;
  verificationStatus: ResponderVerificationStatus;
  reviewNotes?: string;
  isTestAccount: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ResponderPrivateCredentials {
  uid: string;
  verifiedPhone: string;
  documentSummary: string;
  documentReference?: string;
  updatedAt?: unknown;
}

export type EmergencyRequestStatus =
  | 'open'
  | 'accepted'
  | 'en_route'
  | 'arrived'
  | 'completed'
  | 'declined'
  | 'cancelled';

export interface EmergencyRequestItem {
  id: string;
  requesterUid: string;
  emergencyCategory: ProtocolId;
  emergencyLabel: string;
  approximateArea: string;
  consentToShareLocation: boolean;
  status: EmergencyRequestStatus;
  isTestRequest: boolean;
  assignedResponderId?: string;
  assignedResponderUid?: string;
  assignedResponderName?: string;
  assignedResponderCategory?: ResponderCategory;
  assignedResponderVerification?: ResponderVerificationStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProtocolReviewRecord {
  protocolId: ProtocolId;
  reviewStatus: ClinicalReviewStatus;
  reviewerName?: string;
  reviewNotes?: string;
  updatedAt?: unknown;
}

export interface PersonalEmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
}
