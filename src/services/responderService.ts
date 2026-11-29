import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  OperationType,
  auth,
  db,
  handleFirestoreError,
} from './firebaseClient';
import type {
  ClinicalReviewStatus,
  EmergencyRequestItem,
  EmergencyRequestStatus,
  LanguageCode,
  ProtocolId,
  ProtocolReviewRecord,
  ResponderAvailabilityStatus,
  ResponderCategory,
  ResponderPrivateCredentials,
  ResponderProfile,
  ResponderVerificationStatus,
} from '../types/emergency';

function makeSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export function isCurrentUserAdmin(): boolean {
  const user = auth.currentUser;
  if (!user) return false;
  return Boolean(user.emailVerified && user.email === BOOTSTRAPPED_ADMIN_EMAIL);
}

export interface RegisterResponderInput {
  fullName: string;
  verifiedPhone: string;
  category: ResponderCategory;
  qualification: string;
  registrationNumber?: string;
  issuingAuthority: string;
  documentSummary: string;
  documentReference?: string;
  languages: LanguageCode[];
  serviceRadiusKm: number;
  cityArea: string;
  availabilityStatus: ResponderAvailabilityStatus;
  isTestAccount?: boolean;
}

export async function registerResponderApplication(input: RegisterResponderInput): Promise<string> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Please sign in with Google before registering as a responder.');
  }
  const responderId = makeSafeId('resp');
  const isAdmin = isCurrentUserAdmin();
  const isTestAccount = isAdmin ? Boolean(input.isTestAccount) : false;

  const publicDoc: Record<string, unknown> = {
    uid: user.uid,
    fullName: input.fullName.trim().slice(0, 120),
    category: input.category,
    qualification: input.qualification.trim().slice(0, 160),
    issuingAuthority: input.issuingAuthority.trim().slice(0, 160),
    languages: input.languages.slice(0, 10),
    serviceRadiusKm: Math.min(Math.max(Number(input.serviceRadiusKm) || 5, 1), 200),
    cityArea: input.cityArea.trim().slice(0, 120),
    availabilityStatus: input.availabilityStatus,
    verificationStatus: 'pending_verification',
    isTestAccount,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (input.registrationNumber?.trim()) {
    publicDoc.registrationNumber = input.registrationNumber.trim().slice(0, 80);
  }

  const privateDoc: Record<string, unknown> = {
    uid: user.uid,
    verifiedPhone: input.verifiedPhone.trim().slice(0, 24),
    documentSummary: input.documentSummary.trim().slice(0, 500),
    updatedAt: serverTimestamp(),
  };
  if (input.documentReference?.trim()) {
    privateDoc.documentReference = input.documentReference.trim().slice(0, 240);
  }

  try {
    await setDoc(doc(db, 'responders', responderId), publicDoc);
    await setDoc(doc(db, 'responders', responderId, 'private', 'credentials'), privateDoc);
    return responderId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `responders/${responderId}`);
  }
}

export async function getResponderPrivateCredentials(
  responderId: string,
): Promise<ResponderPrivateCredentials | null> {
  const path = `responders/${responderId}/private/credentials`;
  try {
    const snap = await getDoc(doc(db, 'responders', responderId, 'private', 'credentials'));
    if (!snap.exists()) return null;
    return snap.data() as ResponderPrivateCredentials;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function updateResponderAvailability(
  responderId: string,
  availabilityStatus: ResponderAvailabilityStatus,
  serviceRadiusKm: number,
  cityArea: string,
  languages: LanguageCode[],
): Promise<void> {
  const path = `responders/${responderId}`;
  try {
    await updateDoc(doc(db, 'responders', responderId), {
      availabilityStatus,
      serviceRadiusKm: Math.min(Math.max(Number(serviceRadiusKm) || 5, 1), 200),
      cityArea: cityArea.trim().slice(0, 120),
      languages: languages.slice(0, 10),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminReviewResponder(
  responderId: string,
  verificationStatus: ResponderVerificationStatus,
  reviewNotes?: string,
): Promise<void> {
  const path = `responders/${responderId}`;
  try {
    await updateDoc(doc(db, 'responders', responderId), {
      verificationStatus,
      reviewNotes: (reviewNotes || '').trim().slice(0, 400),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeVerifiedResponders(
  onData: (items: ResponderProfile[]) => void,
  onError?: (err: Error) => void,
) {
  const q = query(
    collection(db, 'responders'),
    where('verificationStatus', '==', 'verified'),
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ResponderProfile, 'id'>),
      }));
      onData(items);
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.LIST, 'responders');
    },
  );
}

export function subscribeMyResponderProfiles(
  uid: string,
  onData: (items: ResponderProfile[]) => void,
  onError?: (err: Error) => void,
) {
  const q = query(collection(db, 'responders'), where('uid', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ResponderProfile, 'id'>),
      }));
      onData(items);
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.LIST, 'responders');
    },
  );
}

export function subscribeAllRespondersAdmin(
  onData: (items: ResponderProfile[]) => void,
  onError?: (err: Error) => void,
) {
  return onSnapshot(
    collection(db, 'responders'),
    (snap) => {
      const items = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ResponderProfile, 'id'>),
      }));
      onData(items);
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.LIST, 'responders');
    },
  );
}

export async function createEmergencyAlert(params: {
  emergencyCategory: ProtocolId;
  emergencyLabel: string;
  approximateArea: string;
  consentToShareLocation: boolean;
  isTestRequest: boolean;
}): Promise<string> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Please sign in to submit a responder alert.');
  }
  const requestId = makeSafeId(params.isTestRequest ? 'test_req' : 'req');
  const path = `emergencyRequests/${requestId}`;
  try {
    await setDoc(doc(db, 'emergencyRequests', requestId), {
      requesterUid: user.uid,
      emergencyCategory: params.emergencyCategory.slice(0, 80),
      emergencyLabel: params.emergencyLabel.trim().slice(0, 160),
      approximateArea: params.approximateArea.trim().slice(0, 180),
      consentToShareLocation: Boolean(params.consentToShareLocation),
      status: 'open',
      isTestRequest: Boolean(params.isTestRequest),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return requestId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function responderAcceptOrDeclineRequest(
  requestId: string,
  responder: ResponderProfile,
  decision: 'accepted' | 'declined',
): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in required.');
  const path = `emergencyRequests/${requestId}`;
  try {
    await updateDoc(doc(db, 'emergencyRequests', requestId), {
      status: decision,
      assignedResponderId: responder.id,
      assignedResponderUid: user.uid,
      assignedResponderName: responder.fullName.slice(0, 120),
      assignedResponderCategory: responder.category,
      assignedResponderVerification: 'verified',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateEmergencyRequestStatus(
  requestId: string,
  status: Extract<EmergencyRequestStatus, 'en_route' | 'arrived' | 'completed' | 'cancelled'>,
): Promise<void> {
  const path = `emergencyRequests/${requestId}`;
  try {
    await updateDoc(doc(db, 'emergencyRequests', requestId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeTestEmergencyRequests(
  onData: (items: EmergencyRequestItem[]) => void,
  onError?: (err: Error) => void,
) {
  const q = query(collection(db, 'emergencyRequests'), where('isTestRequest', '==', true));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<EmergencyRequestItem, 'id'>),
      }));
      onData(items);
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.LIST, 'emergencyRequests');
    },
  );
}

export function subscribeMyEmergencyRequests(
  uid: string,
  onData: (items: EmergencyRequestItem[]) => void,
  onError?: (err: Error) => void,
) {
  const q = query(collection(db, 'emergencyRequests'), where('requesterUid', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<EmergencyRequestItem, 'id'>),
      }));
      onData(items);
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.LIST, 'emergencyRequests');
    },
  );
}

export function subscribeAllEmergencyRequestsAdmin(
  onData: (items: EmergencyRequestItem[]) => void,
  onError?: (err: Error) => void,
) {
  return onSnapshot(
    collection(db, 'emergencyRequests'),
    (snap) => {
      const items = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<EmergencyRequestItem, 'id'>),
      }));
      onData(items);
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.LIST, 'emergencyRequests');
    },
  );
}

export function subscribeProtocolReviews(
  onData: (map: Partial<Record<ProtocolId, ProtocolReviewRecord>>) => void,
  onError?: (err: Error) => void,
) {
  return onSnapshot(
    collection(db, 'protocolReviews'),
    (snap) => {
      const map: Partial<Record<ProtocolId, ProtocolReviewRecord>> = {};
      snap.docs.forEach((d) => {
        const rec = d.data() as ProtocolReviewRecord;
        map[rec.protocolId] = rec;
      });
      onData(map);
    },
    (error) => {
      if (onError) onError(error);
      else handleFirestoreError(error, OperationType.LIST, 'protocolReviews');
    },
  );
}

export async function adminSetProtocolReviewStatus(
  protocolId: ProtocolId,
  reviewStatus: ClinicalReviewStatus,
  reviewerName: string,
  reviewNotes: string,
): Promise<void> {
  const path = `protocolReviews/${protocolId}`;
  try {
    await setDoc(doc(db, 'protocolReviews', protocolId), {
      protocolId,
      reviewStatus,
      reviewerName: reviewerName.trim().slice(0, 120),
      reviewNotes: reviewNotes.trim().slice(0, 400),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function seedDemoResponderWorkflow(): Promise<{
  responderId: string;
  requestId: string;
}> {
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in required to create clearly labelled test responder data.');
  const responderId = 'test_responder_dr_ananya';
  const requestId = makeSafeId('test_req');

  try {
    if (isCurrentUserAdmin()) {
      await setDoc(doc(db, 'responders', responderId), {
        uid: user.uid,
        fullName: '[TEST] Dr. Ananya Rao',
        category: 'doctor',
        qualification: 'MBBS, Emergency Medicine (Test Demo Profile)',
        registrationNumber: 'KMC-TEST-0042',
        issuingAuthority: 'Karnataka Medical Council (Test Record)',
        languages: ['kn', 'en', 'hi'],
        serviceRadiusKm: 10,
        cityArea: 'Indiranagar, Bengaluru (Test)',
        availabilityStatus: 'available',
        verificationStatus: 'pending_verification',
        isTestAccount: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await setDoc(doc(db, 'responders', responderId, 'private', 'credentials'), {
        uid: user.uid,
        verifiedPhone: '+91-90000-00001 (TEST)',
        documentSummary: '[TEST DATA] Sample medical registration credential for hackathon demo.',
        documentReference: 'TEST-DOC-KMC-0042',
        updatedAt: serverTimestamp(),
      });
    }

    await setDoc(doc(db, 'emergencyRequests', requestId), {
      requesterUid: user.uid,
      emergencyCategory: 'severe_bleeding',
      emergencyLabel: '[TEST REQUEST] Severe Bleeding — Road Fall Demo',
      approximateArea: '100 Feet Road, Indiranagar, Bengaluru (Test Location)',
      consentToShareLocation: true,
      status: 'open',
      isTestRequest: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return { responderId, requestId };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'responders/test_seed');
  }
}
