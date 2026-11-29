# Security Specification (Firestore Rules TDD)

## 1. Data Invariants
1. A responder application cannot be self-verified: `verificationStatus` on create MUST equal `pending_verification` unless created by an admin.
2. Responder PII (`verifiedPhone`, `documentSummary`) is stored strictly under `/responders/{responderId}/private/credentials` and is readable only by the owning responder or an admin.
3. Only a responder whose `/responders/{responderId}` document has `verificationStatus == 'verified'` and `uid == request.auth.uid` can accept or update status on an emergency request.
4. No unverified email (`email_verified != true`) can ever exercise admin privileges.
5. `createdAt` and `updatedAt` timestamps must match `request.time` on creation/updates.
6. Immutable ownership fields (`uid`, `requesterUid`, `createdAt`) cannot be altered after creation.

## 2. Adversarial Payloads Blocked by Rules ("Dirty Dozen")
1. **Self-Verification Create**: Responder submits `verificationStatus: "verified"` on create -> DENIED.
2. **Shadow Field Injection**: Payload includes `isAdmin: true` or `trusted: true` -> DENIED via `hasOnly()`.
3. **Owner Spoofing**: Create responder with `uid: "other_user_uid"` -> DENIED.
4. **PII Read by Non-Owner**: Authenticated non-admin reads `/responders/r1/private/credentials` -> DENIED.
5. **Unverified Responder Accept**: Responder with `verificationStatus: "pending_verification"` attempts to accept an `emergencyRequest` -> DENIED.
6. **Responder Privilege Escalation on Update**: Responder updates `verificationStatus` from `pending_verification` to `verified` -> DENIED via `affectedKeys().hasOnly(...)`.
7. **Unverified Email Admin Spoof**: Token with admin email and `email_verified: false` attempts admin write -> DENIED.
8. **Oversized ID Poisoning**: Document ID > 128 chars or containing invalid symbols -> DENIED via `isValidId()`.
9. **Oversized Payload**: `fullName` > 120 chars or `languages` array > 10 items -> DENIED.
10. **Fake Timestamp Injection**: `createdAt` set to past/future client timestamp instead of `request.time` -> DENIED.
11. **Terminal State Tampering**: Non-admin updates an `emergencyRequests` doc after `status == 'completed'` -> DENIED.
12. **Blanket Protocol Review Tamper**: Non-admin attempts to mark a protocol `medically_reviewed` -> DENIED.
