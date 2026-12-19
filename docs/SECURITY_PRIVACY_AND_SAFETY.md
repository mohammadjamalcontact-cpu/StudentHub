# StudentHub — Security, Privacy, and Learning Safety

This is an engineering baseline, not a claim of legal compliance in every jurisdiction. Obligations vary by user age, country, institution relationships, and data processed. Obtain legal and safeguarding review before public release.

## Privacy by design

Collect only data needed for defined learning purposes. Separate identity, academic profile, learning activity, support requests, and AI conversation data. Make optional profile fields optional. Define retention for tutor chats, uploads, recordings, and logs. Provide understandable export and deletion. Do not sell student data or use learning records for unrelated advertising. Keep student progress private by default.

## Children and education records

Before enrolling minors, map age groups, served countries, parental/guardian consent rules, school authorization, and applicable education-record duties. Examples include GDPR Article 8 in relevant child-consent contexts, COPPA in its US scope, and FERPA where covered US education records/institutions are involved. These are not one global rule. Avoid one hardcoded age threshold for all countries.

## Security baseline

- Enforce HTTPS and secure cookie attributes.
- Rotate, expire, and revoke browser sessions; use CSRF protections.
- Authorize every resource operation server-side.
- Use least-privilege roles and staff audit trails.
- Rate-limit login, recovery, AI, uploads, and public forms.
- Use modern password hashing and secure parameters.
- Keep secrets out of source code and client bundles.
- Validate uploads by content, type, and size; store outside executable paths.
- Protect against XSS, injection, SSRF, path traversal, unsafe redirects, and IDOR.
- Redact sensitive data from logs; test backups and deletion propagation.

## AI tutor safety

The tutor should help learners reason instead of automatically completing graded work. Use age-appropriate behavior, source-aware explanations, uncertainty signals, reporting, and human escalation. Prevent cross-user context leakage. Treat retrieved lessons and uploads as data, not instructions. Set per-user usage limits. Avoid dependency cues or pretending to be a human teacher. Do not automate high-stakes grading or student discipline without validation, human oversight, transparency, and legal review.

## AI provider review

Document provider, data fields sent, processing region, retention, training use, subprocessors, and deletion options before production. Send minimum necessary context. Never expose provider keys to browser code.

## Launch readiness

Complete threat modeling, privacy/data inventory, impact assessment where required, vendor review, incident response, staff access review, backup restore tests, vulnerability testing, and independent security review. Publish privacy, cookies, acceptable-use, AI-use, accessibility, and child-safety terms only after review.
