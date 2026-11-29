import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  LogIn,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { DASHBOARD_STRINGS } from '../data/dashboardStrings';
import { PRIMARY_PROTOCOLS, getProtocolById } from '../data/protocols';
import {
  createEmergencyAlert,
  registerResponderApplication,
  responderAcceptOrDeclineRequest,
  updateEmergencyRequestStatus,
  updateResponderAvailability,
} from '../services/responderService';
import type {
  EmergencyRequestItem,
  LanguageCode,
  ProtocolId,
  ResponderAvailabilityStatus,
  ResponderCategory,
  ResponderProfile,
} from '../types/emergency';

interface RespondersScreenProps {
  language: LanguageCode;
  user: User | null;
  isOnline: boolean;
  initialEmergencyCategory?: ProtocolId;
  verifiedResponders: ResponderProfile[];
  myProfiles: ResponderProfile[];
  testRequests: EmergencyRequestItem[];
  myRequests: EmergencyRequestItem[];
  onSignInGoogle: () => void;
}

const CATEGORY_LABELS: Record<ResponderCategory, string> = {
  doctor: 'Registered Doctor',
  nurse: 'Registered Nurse',
  paramedic: 'Qualified Paramedic',
  certified_first_aider: 'Certified First-Aid Responder',
};

export const RespondersScreen: React.FC<RespondersScreenProps> = ({
  language,
  user,
  isOnline,
  initialEmergencyCategory,
  verifiedResponders,
  myProfiles,
  testRequests,
  myRequests,
  onSignInGoogle,
}) => {
  const [activeTab, setActiveTab] = useState<'request_help' | 'responder_portal' | 'register'>(
    'request_help',
  );

  const [alertCategory, setAlertCategory] = useState<ProtocolId>(
    initialEmergencyCategory || 'severe_bleeding',
  );
  const [approxArea, setApproxArea] = useState('');
  const [consentShareLocation, setConsentShareLocation] = useState(false);
  const [alertBusy, setAlertBusy] = useState(false);
  const [alertFeedback, setAlertFeedback] = useState<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [verifiedPhone, setVerifiedPhone] = useState('');
  const [category, setCategory] = useState<ResponderCategory>('doctor');
  const [qualification, setQualification] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [issuingAuthority, setIssuingAuthority] = useState('');
  const [documentSummary, setDocumentSummary] = useState('');
  const [documentReference, setDocumentReference] = useState('');
  const [languagesSpoken, setLanguagesSpoken] = useState<LanguageCode[]>(['kn', 'en']);
  const [serviceRadiusKm, setServiceRadiusKm] = useState(5);
  const [cityArea, setCityArea] = useState('');
  const [availabilityStatus, setAvailabilityStatus] =
    useState<ResponderAvailabilityStatus>('available');
  const [regBusy, setRegBusy] = useState(false);
  const [regFeedback, setRegFeedback] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const d = DASHBOARD_STRINGS[language].responders;
  const myActiveVerifiedProfile = myProfiles.find((p) => p.verificationStatus === 'verified') || null;
  const myPrimaryProfile = myProfiles[0] || null;

  const toggleLanguage = (code: LanguageCode) => {
    setLanguagesSpoken((prev) =>
      prev.includes(code)
        ? prev.length > 1
          ? prev.filter((c) => c !== code)
          : prev
        : [...prev, code],
    );
  };

  const handleCreateTestAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError(null);
    setAlertFeedback(null);
    if (!consentShareLocation) {
      setActionError('Please confirm consent to share your approximate area before sending a test responder alert.');
      return;
    }
    if (!approxArea.trim()) {
      setActionError('Please enter an approximate landmark or area (no exact home address required).');
      return;
    }

    setAlertBusy(true);
    try {
      const protocol = getProtocolById(alertCategory);
      await createEmergencyAlert({
        emergencyCategory: alertCategory,
        emergencyLabel: `[TEST ALERT] ${protocol.title[language]}`,
        approximateArea: approxArea.trim(),
        consentToShareLocation: true,
        isTestRequest: true,
      });
      setAlertFeedback(
        'Clearly labelled [TEST] alert published. Verified and available test responders can now accept or decline it.',
      );
      setApproxArea('');
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to create alert.');
    } finally {
      setAlertBusy(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError(null);
    setRegFeedback(null);
    if (
      !fullName.trim() ||
      !verifiedPhone.trim() ||
      !qualification.trim() ||
      !issuingAuthority.trim() ||
      !documentSummary.trim() ||
      !cityArea.trim()
    ) {
      setActionError('Please complete all required qualification and verification fields.');
      return;
    }
    setRegBusy(true);
    try {
      await registerResponderApplication({
        fullName,
        verifiedPhone,
        category,
        qualification,
        registrationNumber,
        issuingAuthority,
        documentSummary,
        documentReference,
        languages: languagesSpoken,
        serviceRadiusKm,
        cityArea,
        availabilityStatus,
      });
      setRegFeedback(
        'Application submitted with status Pending Verification. An administrator must verify your credentials before you can accept emergency requests.',
      );
      setActiveTab('responder_portal');
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setRegBusy(false);
    }
  };

  const handleResponderDecision = async (
    req: EmergencyRequestItem,
    decision: 'accepted' | 'declined',
  ) => {
    if (!myActiveVerifiedProfile) return;
    setActionError(null);
    try {
      await responderAcceptOrDeclineRequest(req.id, myActiveVerifiedProfile, decision);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Could not update request.');
    }
  };

  const handleStatusUpdate = async (
    reqId: string,
    status: 'en_route' | 'arrived' | 'completed' | 'cancelled',
  ) => {
    setActionError(null);
    try {
      await updateEmergencyRequestStatus(reqId, status);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Could not update status.');
    }
  };

  const handleToggleMyAvailability = async (newStatus: ResponderAvailabilityStatus) => {
    if (!myPrimaryProfile) return;
    setActionError(null);
    try {
      await updateResponderAvailability(
        myPrimaryProfile.id,
        newStatus,
        myPrimaryProfile.serviceRadiusKm,
        myPrimaryProfile.cityArea,
        myPrimaryProfile.languages,
      );
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Could not update availability.');
    }
  };

  const combinedAlerts = [...myRequests, ...testRequests].reduce<EmergencyRequestItem[]>(
    (acc, item) => {
      if (!acc.some((x) => x.id === item.id)) acc.push(item);
      return acc;
    },
    [],
  );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">{d.title}</h1>
        <p className="text-sm text-slate-600 mt-1">{d.subtitle}</p>
      </div>

      {/* Prototype Honesty Disclosure */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-950 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 shrink-0 text-amber-800 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold">{d.noticeTitle}</p>
          <p className="text-xs leading-relaxed">{d.noticeBody}</p>
        </div>
      </div>

      {!isOnline && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-900">
          {d.offlineNotice}
        </div>
      )}

      {/* Auth Gate */}
      {!user ? (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">{d.signInTitle}</h2>
          <p className="text-sm text-slate-600">{d.signInBody}</p>
          <button
            type="button"
            onClick={onSignInGoogle}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold inline-flex items-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            <span>{d.signInBtn}</span>
          </button>
        </section>
      ) : (
        <>
          {/* Segmented Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit">
            <button
              type="button"
              onClick={() => setActiveTab('request_help')}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap ${
                activeTab === 'request_help'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {d.tabTestAlert}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('responder_portal')}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap ${
                activeTab === 'responder_portal'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {d.tabPortal}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('register')}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap ${
                activeTab === 'register'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {d.tabRegister}
            </button>
          </div>

          {actionError && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3.5 text-sm text-red-900 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{actionError}</span>
            </div>
          )}

          {/* Tab 1: Request Test Assistance & Verified Directory */}
          {activeTab === 'request_help' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                <h2 className="text-lg font-bold text-slate-900">{d.sendTestTitle}</h2>
                <p className="text-xs text-slate-600">{d.sendTestDesc}</p>

                <form onSubmit={handleCreateTestAlert} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {d.categoryLabel}
                    </label>
                    <select
                      value={alertCategory}
                      onChange={(e) => setAlertCategory(e.target.value as ProtocolId)}
                      className="w-full min-h-[46px] px-3 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white"
                    >
                      {PRIMARY_PROTOCOLS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title[language]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {d.areaLabel}
                    </label>
                    <input
                      type="text"
                      value={approxArea}
                      onChange={(e) => setApproxArea(e.target.value)}
                      placeholder={d.areaPlaceholder}
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 text-sm text-slate-900"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentShareLocation}
                      onChange={(e) => setConsentShareLocation(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-teal-700"
                    />
                    <span>{d.consentLabel}</span>
                  </label>

                  <button
                    type="submit"
                    disabled={alertBusy}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-400 text-white text-sm font-bold"
                  >
                    {alertBusy ? d.sendingBtn : d.sendBtn}
                  </button>
                </form>

                {alertFeedback && (
                  <p className="text-xs text-teal-900 bg-teal-50 border border-teal-200 rounded-xl p-3 font-medium">
                    {alertFeedback}
                  </p>
                )}

                {combinedAlerts.length > 0 && (
                  <div className="pt-3 border-t border-slate-200 space-y-2.5">
                    <h3 className="text-sm font-bold text-slate-900">{d.activeStatusTitle}</h3>
                    {combinedAlerts.slice(0, 5).map((req) => (
                      <div key={req.id} className="border border-slate-200 rounded-xl p-3.5 space-y-1.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-slate-900">{req.emergencyLabel}</span>
                          <span className="font-mono uppercase text-teal-800 font-bold">
                            {req.status}
                          </span>
                        </div>
                        <p className="text-slate-600">{req.approximateArea}</p>
                        {req.assignedResponderName ? (
                          <div className="bg-teal-50 border border-teal-200 rounded-lg p-2.5 text-teal-950 space-y-0.5">
                            <p className="font-bold">
                              {d.responderLabel}: {req.assignedResponderName}
                            </p>
                            <p>
                              {req.assignedResponderCategory
                                ? CATEGORY_LABELS[req.assignedResponderCategory]
                                : 'Verified'}{' '}
                              · {req.assignedResponderVerification} · {req.status}
                            </p>
                          </div>
                        ) : (
                          <p className="text-slate-500">{d.waitingResponder}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                <h2 className="text-lg font-bold text-slate-900">
                  {d.directoryTitle} ({verifiedResponders.length})
                </h2>
                <p className="text-xs text-slate-600">{d.directoryPrivacy}</p>

                {verifiedResponders.length === 0 ? (
                  <div className="border border-slate-200 rounded-xl p-4 text-sm text-slate-600">
                    {d.noVerifiedYet}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {verifiedResponders.map((r) => (
                      <div
                        key={r.id}
                        className="border border-slate-200 rounded-xl p-4 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
                            <span className="text-sm font-bold text-slate-900">{r.fullName}</span>
                          </div>
                          <p className="text-xs text-slate-700">
                            {CATEGORY_LABELS[r.category]} · {r.qualification}
                          </p>
                          <p className="text-xs text-slate-500">
                            {r.cityArea} · {d.radiusLabel} {r.serviceRadiusKm} km · {d.languagesLabel}:{' '}
                            {r.languages.join(', ').toUpperCase()}
                          </p>
                        </div>
                        <span className="text-xs font-bold text-teal-800 whitespace-nowrap shrink-0">
                          {d[r.availabilityStatus]}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}

          {/* Tab 2: Responder Portal */}
          {activeTab === 'responder_portal' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                <h2 className="text-lg font-bold text-slate-900">{d.myStatusTitle}</h2>

                {regFeedback && (
                  <div className="bg-teal-50 border border-teal-200 rounded-xl p-3 text-xs text-teal-950 font-medium">
                    {regFeedback}
                  </div>
                )}

                {myProfiles.length === 0 ? (
                  <div className="space-y-3 text-sm text-slate-700">
                    <p>{d.noApplicationYet}</p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('register')}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
                    >
                      {d.registerEligibleBtn}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {myProfiles.map((prof) => (
                      <div key={prof.id} className="border border-slate-200 rounded-xl p-4 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-base font-bold text-slate-900">{prof.fullName}</p>
                            <p className="text-xs text-slate-600">
                              {CATEGORY_LABELS[prof.category]} · {prof.qualification}
                            </p>
                          </div>
                          <span
                            className={`text-xs font-bold uppercase ${
                              prof.verificationStatus === 'verified'
                                ? 'text-teal-800'
                                : prof.verificationStatus === 'pending_verification'
                                  ? 'text-amber-800'
                                  : 'text-red-700'
                            }`}
                          >
                            {prof.verificationStatus.replace('_', ' ')}
                          </span>
                        </div>

                        {prof.reviewNotes && (
                          <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg">
                            Admin Note: {prof.reviewNotes}
                          </p>
                        )}

                        {prof.verificationStatus === 'verified' ? (
                          <div className="space-y-2 pt-2 border-t border-slate-100">
                            <p className="text-xs font-bold text-slate-700">{d.availabilityTitle}</p>
                            <div className="flex gap-2">
                              {(['available', 'busy', 'offline'] as ResponderAvailabilityStatus[]).map(
                                (st) => (
                                  <button
                                    key={st}
                                    type="button"
                                    onClick={() => void handleToggleMyAvailability(st)}
                                    className={`flex-1 min-h-[40px] rounded-lg text-xs font-bold border ${
                                      prof.availabilityStatus === st
                                        ? 'bg-slate-900 text-white border-slate-900'
                                        : 'bg-white text-slate-700 border-slate-300'
                                    }`}
                                  >
                                    {d[st]}
                                  </button>
                                ),
                              )}
                            </div>
                          </div>
                        ) : (
                          <p className="text-xs text-amber-900 bg-amber-50 p-2.5 rounded-lg">
                            {d.verifyRequiredNote}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                <h2 className="text-lg font-bold text-slate-900">{d.incomingTitle}</h2>
                <p className="text-xs text-slate-600">{d.incomingScopeNote}</p>

                {testRequests.length === 0 ? (
                  <div className="border border-slate-200 rounded-xl p-4 text-sm text-slate-600">
                    {d.noTestAlerts}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {testRequests.map((req) => (
                      <div key={req.id} className="border border-slate-200 rounded-xl p-4 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-bold text-slate-900">{req.emergencyLabel}</p>
                            <p className="text-xs text-slate-600 mt-0.5">
                              {d.minLocationLabel}: {req.approximateArea}
                            </p>
                          </div>
                          <span className="text-xs font-mono font-bold uppercase text-teal-800">
                            {req.status}
                          </span>
                        </div>

                        {myActiveVerifiedProfile ? (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {req.status === 'open' && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => void handleResponderDecision(req, 'accepted')}
                                  className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold flex items-center gap-1.5"
                                >
                                  <CheckCircle2 className="w-4 h-4" />
                                  <span>{d.acceptBtn}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleResponderDecision(req, 'declined')}
                                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-1.5"
                                >
                                  <XCircle className="w-4 h-4" />
                                  <span>{d.declineBtn}</span>
                                </button>
                              </>
                            )}
                            {req.assignedResponderUid === user.uid &&
                              req.status !== 'completed' &&
                              req.status !== 'cancelled' && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => void handleStatusUpdate(req.id, 'en_route')}
                                    className="min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold"
                                  >
                                    {d.markEnRoute}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => void handleStatusUpdate(req.id, 'arrived')}
                                    className="min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold"
                                  >
                                    {d.markArrived}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => void handleStatusUpdate(req.id, 'completed')}
                                    className="min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold"
                                  >
                                    {d.markCompleted}
                                  </button>
                                </>
                              )}
                          </div>
                        ) : (
                          <p className="text-xs text-slate-500 flex items-center gap-1.5">
                            <Clock className="w-4 h-4" />
                            <span>{d.verifiedNeededNote}</span>
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}

          {/* Tab 3: Registration Form */}
          {activeTab === 'register' && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 max-w-3xl space-y-5">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-teal-700" />
                  <span>{d.regTitle}</span>
                </h2>
                <p className="text-xs text-slate-600">{d.regSubtitle}</p>
              </div>

              <form onSubmit={handleRegisterSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {d.fullNameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Dr. Kavya Sharma"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {d.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    value={verifiedPhone}
                    onChange={(e) => setVerifiedPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {d.regCategoryLabel}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ResponderCategory)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="doctor">Registered Doctor</option>
                    <option value="nurse">Registered Nurse</option>
                    <option value="paramedic">Qualified Paramedic</option>
                    <option value="certified_first_aider">Certified First-Aid Responder</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {d.qualificationLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    placeholder="MBBS / B.Sc Nursing / EMT-P / Red Cross FA"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {d.regNumberLabel}
                  </label>
                  <input
                    type="text"
                    value={registrationNumber}
                    onChange={(e) => setRegistrationNumber(e.target.value)}
                    placeholder="e.g. KMC-12345"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {d.authorityLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={issuingAuthority}
                    onChange={(e) => setIssuingAuthority(e.target.value)}
                    placeholder="Karnataka Medical Council / INC / Indian Red Cross"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {d.docSummaryLabel}
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={documentSummary}
                    onChange={(e) => setDocumentSummary(e.target.value)}
                    placeholder="Describe certificate details, issue year, and verification reference..."
                    className="w-full p-3 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {d.docRefLabel}
                  </label>
                  <input
                    type="text"
                    value={documentReference}
                    onChange={(e) => setDocumentReference(e.target.value)}
                    placeholder="e.g. cert_kmc_2024.pdf"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {d.cityAreaLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={cityArea}
                    onChange={(e) => setCityArea(e.target.value)}
                    placeholder="Jayanagar, Bengaluru"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {d.radiusKmLabel}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={200}
                    value={serviceRadiusKm}
                    onChange={(e) => setServiceRadiusKm(Number(e.target.value))}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm font-mono tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {d.initialAvailabilityLabel}
                  </label>
                  <select
                    value={availabilityStatus}
                    onChange={(e) =>
                      setAvailabilityStatus(e.target.value as ResponderAvailabilityStatus)
                    }
                    className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="available">{d.available}</option>
                    <option value="busy">{d.busy}</option>
                    <option value="offline">{d.offline}</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <span className="block text-xs font-bold text-slate-700 mb-1.5">
                    {d.languagesSpokenLabel}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(['en', 'kn', 'hi'] as LanguageCode[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => toggleLanguage(code)}
                        className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold border ${
                          languagesSpoken.includes(code)
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        {code === 'en' ? 'English' : code === 'kn' ? 'ಕನ್ನಡ (Kannada)' : 'हिन्दी (Hindi)'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    disabled={regBusy}
                    className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-400 text-white text-sm font-bold"
                  >
                    {regBusy ? d.submittingBtn : d.submitBtn}
                  </button>
                </div>
              </form>
            </section>
          )}
        </>
      )}
    </div>
  );
};
