# StudentHub — Technical Architecture

## Architecture decision

Create a dedicated Next.js website and preserve the existing Expo app and API. The existing my-teacher project is an Expo/React Native application with a FastAPI/MongoDB backend; its browser mode is an Expo preview, not a dedicated public website. This StudentHub repository becomes the web client.

Do not rewrite the backend before reviewing its API and data contracts. Reuse suitable endpoints, product logic, data, and tests, then migrate incrementally.

## Initial stack

- Web: Next.js 16 App Router, React 19, strict TypeScript, next-intl.
- Presentation: semantic HTML, responsive CSS design tokens, server components by default.
- API: existing FastAPI service initially.
- Persistence: current MongoDB service until data models and workload are reviewed.
- Later: object storage, CDN, background queue/workers, managed backups, observability, regional hosting, and automated migrations.

## Service boundaries

1. Web presentation: localized public pages and student workspace.
2. Web server/BFF: browser sessions and server-side API requests.
3. Core API: identity, profiles, courses, lessons, progress, practice, tutor, notes, planner, notifications.
4. Content service: source resources, localized versions, review/publish state, and assets.
5. AI orchestration: provider routing, prompts, language metadata, guardrails, retrieval, usage limits, and evaluation.
6. Background processing: translations, reminders, speech, document extraction, and exports.

Authorization must be enforced by the server, not by hidden navigation or client-only checks.

## Browser authentication

Do not copy native token storage into a browser. Prefer server-managed sessions with secure, HTTP-only, SameSite cookies, rotation, expiry, revocation, and CSRF protection for state-changing requests. A Next.js Proxy may negotiate locale and perform optimistic routing; it is not a replacement for server-side authorization.

## Data model to formalize

User, Session, Role, ConsentRecord, AcademicProfile, UserPreference; Course, Subject, LearningPath, Lesson, LessonVersion, ContentAsset, ContentTranslation; Quiz, Question, QuizSession, QuizAttempt, Mistake, Flashcard, ReviewSchedule; LessonProgress, LearningGoal, StudySession, PlannerBlock, Milestone; Note, SavedResource, GlossaryTerm, VocabularyCollection; TutorConversation, TutorMessage, AIUsageRecord, SafetyReview; NotificationPreference, Notification, DeviceEndpoint; TranslationJob, TranslationReview, ContentReport, AuditEvent.

Use stable IDs independent of translated titles. Each translation should carry source/target locale, version, source revision, status, and reviewer metadata.

## API contract

Use versioned APIs and typed schemas based on FastAPI/Pydantic. Centralize browser API requests. Use consistent error envelopes, pagination, validation, correlation IDs, object-level authorization, and idempotency for quiz submissions and review actions.

## Global delivery

Render public pages for SEO and fast first load. Cache only safely shareable content; never cache private student data as public content. Use CDN/object storage for media, responsive images, text-first lessons, low-bandwidth behavior, retry states, and performance monitoring from several regions. Evaluate data residency before choosing production regions.

## Offline/PWA

Treat installability as progressive enhancement. Add offline lesson caching only after data classification, encryption/expiry, cache invalidation, and conflict resolution are defined. Shared devices require particular care with cached personal records.

## Interoperability roadmap

- LTI 1.3 / LTI Advantage for institutional learning environments.
- QTI for portable questions and assessments.
- Open Badges 3.0 for verifiable achievement credentials.
- OIDC/SAML single sign-on for institutions.
These are roadmap candidates, not features that exist today.

## Testing and release

Test unit/domain rules, API contracts, identity and object permissions, lesson progress, quiz lifecycle, AI limits, locale key parity, RTL rendering, keyboard/screen-reader flows, browser end-to-end paths, security, and performance on low-end mobile/network conditions. Use separate dev, preview, staging, and production environments. Pin dependencies with a generated lockfile before deploying.
