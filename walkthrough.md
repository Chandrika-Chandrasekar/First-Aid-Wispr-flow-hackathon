# Security Summary

**Reviewed Files**: 9
**Issues Resolved**: 3

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Rate Limiting & Quota Protection | `server.ts` | 394 | Backend AI (`/api/ai/*`, `/api/voice/*`) and location/hospital proxy routes (`/api/hospitals/*`, `/api/location/*`) had no per-IP request throttling, allowing automated traffic to exhaust upstream Gemini or Google Maps quotas. | High | Fixed | Enabled `trust proxy` and added sliding-window per-IP rate limiting (`25/min` on AI routes, `40/min` on Maps/location routes, `60/min` on health) with bounded in-memory bucket cleanup and `429` responses. |
| Cross-Origin & Direct Script Protection | `server.ts` | 438 | Backend `POST` endpoints accepted requests without verifying browser `Origin`/`Referer` hosts or the frontend `X-Requested-With` header, allowing third-party sites or external scripts to invoke proxy endpoints directly. | Medium | Fixed | Added `enforceSameOriginApi` middleware blocking `Sec-Fetch-Site: cross-site`, rejecting mismatched `Origin`/`Referer` hosts with `403`, and requiring `X-Requested-With: PranaVoice` on un-origined `POST` calls while keeping emergency access usable without login. |
| Upstream Error & Header Hardening | `server.ts` | 493 | Raw upstream Gemini error messages were returned directly in `502` responses and Express exposed `X-Powered-By` without baseline content/referrer headers. | Low | Fixed | Disabled `x-powered-by`, added `X-Content-Type-Options: nosniff` and `Referrer-Policy`, guarded `req.body` shape, logged detailed errors server-side only, and returned generic `502` error messages. |
| Firestore Rules Deployment | `firestore.rules` | 29 | Updated admin allowlist (`vaishnavikrxth@gmail.com`) passed ESLint locally, but automated deployment did not have permission on the external Firebase project. | Medium | Needs Follow-Up | Deploy `firestore.rules` from the Firebase Console or CLI under your project owner account so the updated rule takes effect in Firestore. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| API Keys & Secrets | `server.ts`, `.env.example` | `GEMINI_API_KEY` and `GOOGLE_MAPS_API_KEY` are read exclusively on the server via `process.env` and never bundled into client code. |
| Input & File Handling | `server.ts` | Text inputs are length-bounded, coordinates and radii are range-validated, audio uploads are size- and MIME-allowlisted, and `ffmpeg` is invoked via `execFile` argument arrays with temporary file cleanup. |
| Outbound Request Targets | `server.ts` | External requests only target fixed Gemini, Google Places, and OpenStreetMap endpoints; arbitrary user-supplied URLs are never fetched by the server. |
| Role & Database Access Control | `firestore.rules` | Responder verification, private credential subcollections, emergency request status transitions, and protocol review approvals require verified Firebase Authentication and strict field/schema checks. |

## PoC Verification

### 1. Cross-Origin & Direct Script Rejection on AI Proxy Routes

#### Summary
| Field | Value |
|---|---|
| Issue Type | Missing Origin & Caller Verification on API Proxy Routes |
| Impact | Medium |
| Affected File | `server.ts:438` |
| Test Scenario | `POST /api/ai/classify` sent with `Origin: https://evil.example` and a separate direct `POST` sent without `Origin`, `Referer`, or `X-Requested-With` |

#### How It Was Fixed
Added `enforceSameOriginApi` middleware in `server.ts` checking `Sec-Fetch-Site`, `Origin`/`Referer` host matching against the active `Host`/`X-Forwarded-Host`/`APP_URL`, and requiring `X-Requested-With: PranaVoice` when `Origin` and `Referer` are absent on `POST` requests.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Request reaches `app.use('/api', enforceSameOriginApi)` (`server.ts:505`) | Enters origin validation guard |
| 2 | `enforceSameOriginApi` checks `originHost` (`evil.example`) against `getAllowedApiHosts(req)` (`server.ts:458`) or checks missing `Origin`/`Referer` without `X-Requested-With: PranaVoice` (`server.ts:477`) | Request rejected with HTTP `403` before reaching rate-limited AI handler |
| 3 | Legitimate app request includes matching same-origin host and `X-Requested-With: PranaVoice` (`src/services/triageService.ts:57`) | **Allowed Safely** |

#### Conclusion
**Fix Verified** - Cross-origin browser calls and unverified direct `POST` scripts are blocked at the `/api` boundary while bystander emergency triage in the app continues uninterrupted.

### 2. Per-IP Rate Limiting Against API Quota Exhaustion

#### Summary
| Field | Value |
|---|---|
| Issue Type | Unthrottled Expensive Upstream API Endpoints |
| Impact | High |
| Affected File | `server.ts:394` |
| Test Scenario | Repeated bursts exceeding 25 requests/minute to `/api/ai/classify` or `/api/voice/tts` from a single IP |

#### How It Was Fixed
Added `createRateLimiter` with `app.set('trust proxy', 1)` (`server.ts:492`) applying sliding-window limits (`25/min` on `/api/ai` and `/api/voice`, `40/min` on `/api/location` and `/api/hospitals`) and bounded map eviction.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Request enters `aiRateLimiter` (`server.ts:506`) | Client IP bucket is looked up and incremented |
| 2 | Request #26 within 60 seconds hits `current.count >= maxRequests` (`server.ts:421`) | Returns HTTP `429` with `Retry-After` header and `RATE_LIMITED` code |
| 3 | Request never reaches `getGeminiClient()` or external upstream APIs | **Handled Safely** |

#### Conclusion
**Fix Verified** - Automated burst requests from any single client IP are capped with HTTP `429` before incurring upstream AI or Maps charges.
