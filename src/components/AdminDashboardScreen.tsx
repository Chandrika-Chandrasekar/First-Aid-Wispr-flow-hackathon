import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  LogIn,
  ShieldCheck,
  Sparkles,
  UserX,
  XCircle,
} from 'lucide-react';
import { DASHBOARD_STRINGS } from '../data/dashboardStrings';
import { PRIMARY_PROTOCOLS } from '../data/protocols';
import {
  adminReviewResponder,
  adminSetProtocolReviewStatus,
  getResponderPrivateCredentials,
  seedDemoResponderWorkflow,
} from '../services/responderService';
import type {
  ClinicalReviewStatus,
  EmergencyRequestItem,
  LanguageCode,
  ProtocolId,
  ProtocolReviewRecord,
  ResponderPrivateCredentials,
  ResponderProfile,
  ResponderVerificationStatus,
} from '../types/emergency';

interface AdminDashboardScreenProps {
  language: LanguageCode;
  user: User | null;
  isAdminUser: boolean;
  allResponders: ResponderProfile[];
  allRequests: EmergencyRequestItem[];
  protocolReviews: Partial<Record<ProtocolId, ProtocolReviewRecord>>;
  onSignInGoogle: () => void;
}

export const AdminDashboardScreen: React.FC<AdminDashboardScreenProps> = ({
  language,
  user,
  isAdminUser,
  allResponders,
  allRequests,
  protocolReviews,
  onSignInGoogle,
}) => {
  const [privateMap, setPrivateMap] = useState<Record<string, ResponderPrivateCredentials | null>>({});
  const [notesMap, setNotesMap] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const d = DASHBOARD_STRINGS[language].admin;

  if (!user) {
    return (
      <section className="bg-white border border-slate-200 rounded-2xl p-6 max-w-xl space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900">{d.title}</h1>
        <p className="text-sm text-slate-600">{d.signInPrompt}</p>
        <button
          type="button"
          onClick={onSignInGoogle}
          className="min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold inline-flex items-center gap-2"
        >
          <LogIn className="w-4 h-4" />
          <span>{d.signInBtn}</span>
        </button>
      </section>
    );
  }

  if (!isAdminUser) {
    return (
      <section className="bg-white border border-red-200 rounded-2xl p-6 max-w-xl space-y-3">
        <h1 className="text-xl font-bold text-red-800">{d.accessRequiredTitle}</h1>
        <p className="text-sm text-slate-700">
          {d.authenticatedAs} <strong>{user.email}</strong>. This account does not have administrator privileges in Firestore security rules.
        </p>
      </section>
    );
  }

  const handleInspectPrivate = async (responderId: string) => {
    setErrorMessage(null);
    try {
      const creds = await getResponderPrivateCredentials(responderId);
      setPrivateMap((prev) => ({ ...prev, [responderId]: creds }));
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to fetch private credentials.');
    }
  };

  const handleReviewDecision = async (
    responderId: string,
    status: ResponderVerificationStatus,
  ) => {
    setBusyId(responderId);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      await adminReviewResponder(responderId, status, notesMap[responderId] || '');
      setStatusMessage(`Responder status updated to ${status.replace('_', ' ')}.`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Update failed.');
    } finally {
      setBusyId(null);
    }
  };

  const handleSeedDemo = async () => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      await seedDemoResponderWorkflow();
      setStatusMessage(
        'Created clearly labelled [TEST] responder profile and [TEST REQUEST] emergency alert for Demo 6.',
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to seed test scenario.');
    }
  };

  const handleToggleProtocolReview = async (
    protocolId: ProtocolId,
    nextStatus: ClinicalReviewStatus,
  ) => {
    setErrorMessage(null);
    try {
      await adminSetProtocolReviewStatus(
        protocolId,
        nextStatus,
        user.displayName || user.email || 'Admin',
        nextStatus === 'medically_reviewed'
          ? 'Clinical review status recorded in prototype admin console.'
          : 'Marked as requiring clinical review.',
      );
      setStatusMessage(`Updated review status for ${protocolId}.`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to update protocol status.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{d.title}</h1>
          <p className="text-sm text-slate-600">
            {d.authenticatedAs} {user.email}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void handleSeedDemo()}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold flex items-center gap-2 shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>{d.seedDemoBtn}</span>
        </button>
      </div>

      {statusMessage && (
        <div className="bg-teal-50 border border-teal-200 rounded-xl p-3.5 text-sm text-teal-950 font-medium">
          {statusMessage}
        </div>
      )}

      {errorMessage && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3.5 text-sm text-red-900 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Section 1: Responder Applications */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          {d.applicationsTitle} ({allResponders.length})
        </h2>

        {allResponders.length === 0 ? (
          <p className="text-sm text-slate-600">{d.noApplications}</p>
        ) : (
          <div className="space-y-4">
            {allResponders.map((r) => {
              const creds = privateMap[r.id];
              return (
                <div key={r.id} className="border border-slate-200 rounded-xl p-4 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-base font-bold text-slate-900">
                        {r.fullName}{' '}
                        {r.isTestAccount && (
                          <span className="text-xs font-mono text-amber-800">[TEST ACCOUNT]</span>
                        )}
                      </p>
                      <p className="text-xs text-slate-600">
                        {r.category} · {r.qualification} · {r.registrationNumber || 'N/A'} ·{' '}
                        {r.issuingAuthority}
                      </p>
                      <p className="text-xs text-slate-500">
                        {r.cityArea} ({r.serviceRadiusKm} km) · {r.languages.join(', ')}
                      </p>
                    </div>
                    <span className="text-xs font-bold uppercase font-mono text-slate-900">
                      {r.verificationStatus}
                    </span>
                  </div>

                  <div>
                    {creds === undefined ? (
                      <button
                        type="button"
                        onClick={() => void handleInspectPrivate(r.id)}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{d.viewPrivateBtn}</span>
                      </button>
                    ) : creds ? (
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 space-y-1">
                        <p>
                          <strong>{d.verifiedPhoneLabel}</strong> {creds.verifiedPhone}
                        </p>
                        <p>
                          <strong>{d.credSummaryLabel}</strong> {creds.documentSummary}
                        </p>
                        {creds.documentReference && (
                          <p>
                            <strong>{d.refLabel}</strong> {creds.documentReference}
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500">{d.noPrivateFound}</p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100">
                    <input
                      type="text"
                      value={notesMap[r.id] || ''}
                      onChange={(e) =>
                        setNotesMap((prev) => ({ ...prev, [r.id]: e.target.value }))
                      }
                      placeholder={d.notesPlaceholder}
                      className="flex-1 min-h-[40px] px-3 rounded-lg border border-slate-300 text-xs"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={busyId === r.id}
                        onClick={() => void handleReviewDecision(r.id, 'verified')}
                        className="min-h-[40px] px-3.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold inline-flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{d.approveBtn}</span>
                      </button>
                      <button
                        type="button"
                        disabled={busyId === r.id}
                        onClick={() => void handleReviewDecision(r.id, 'rejected')}
                        className="min-h-[40px] px-3.5 rounded-lg border border-red-300 text-red-700 hover:bg-red-50 text-xs font-bold inline-flex items-center gap-1"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>{d.rejectBtn}</span>
                      </button>
                      <button
                        type="button"
                        disabled={busyId === r.id}
                        onClick={() => void handleReviewDecision(r.id, 'suspended')}
                        className="min-h-[40px] px-3.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-bold inline-flex items-center gap-1"
                      >
                        <UserX className="w-3.5 h-3.5" />
                        <span>{d.suspendBtn}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 2: Protocol Clinical Review Tracking */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-teal-700" />
            <span>{d.protocolStatusTitle}</span>
          </h2>
          <p className="text-xs text-slate-600">{d.protocolStatusSub}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-3 font-semibold">{d.codeCol}</th>
                <th className="py-2 pr-3 font-semibold">{d.categoryCol}</th>
                <th className="py-2 pr-3 font-semibold">{d.statusCol}</th>
                <th className="py-2 font-semibold">{d.actionCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PRIMARY_PROTOCOLS.map((p) => {
                const currentStatus =
                  protocolReviews[p.id]?.reviewStatus || p.defaultReviewStatus;
                return (
                  <tr key={p.id}>
                    <td className="py-2.5 pr-3 font-mono font-bold text-slate-700">{p.code}</td>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">{p.title[language]}</td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={
                          currentStatus === 'medically_reviewed'
                            ? 'text-teal-800 font-bold'
                            : 'text-amber-800 font-semibold'
                        }
                      >
                        {currentStatus === 'medically_reviewed'
                          ? d.reviewedLabel
                          : d.requiresReviewLabel}
                      </span>
                    </td>
                    <td className="py-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          void handleToggleProtocolReview(
                            p.id,
                            currentStatus === 'medically_reviewed'
                              ? 'requires_clinical_review'
                              : 'medically_reviewed',
                          )
                        }
                        className="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold"
                      >
                        {currentStatus === 'medically_reviewed'
                          ? d.resetPendingBtn
                          : d.markReviewedBtn}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Demo / Emergency Request Log */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
        <h2 className="text-lg font-bold text-slate-900">
          {d.requestsOverviewTitle} ({allRequests.length})
        </h2>
        <p className="text-xs text-slate-600">{d.requestsOverviewSub}</p>
        {allRequests.length === 0 ? (
          <p className="text-sm text-slate-600">{d.noRequestsLogged}</p>
        ) : (
          <div className="space-y-2">
            {allRequests.map((req) => (
              <div
                key={req.id}
                className="border border-slate-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900">{req.emergencyLabel}</p>
                  <p className="text-slate-600">{req.approximateArea}</p>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold uppercase text-teal-800">{req.status}</span>
                  {req.assignedResponderName && (
                    <p className="text-slate-600">
                      {d.assignedLabel} {req.assignedResponderName}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
