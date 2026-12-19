# StudentHub Website

A dedicated multilingual website for StudentHub, separate from the existing Expo mobile app.

## Foundation delivered

- Next.js App Router, React, and TypeScript.
- next-intl locale routing with English and Arabic pilot translations.
- Locale registry and document lang/dir metadata, including Arabic RTL.
- Responsive public StudentHub homepage and reusable header/footer.
- Locale resource structure check.
- Product master plan, globalization strategy, technical architecture, and privacy/safety baseline.

English and Arabic are the first engineering pilot pair. This does not claim the website supports every language yet; the architecture is intended to expand as translations are reviewed and published.

## Run locally

Requires Node.js 20.9 or later.

~~~bash
npm install
npm run dev
~~~

Open http://localhost:3000.

## Quality checks

~~~bash
npm run typecheck
npm run check:locales
npm run build
~~~

## Structure

- messages/: translation resources.
- src/app/[locale]/: locale-aware website routes.
- src/components/: shared website components.
- src/i18n/: locale registry, routing, and request config.
- docs/: product, globalization, architecture, and privacy plans.
- scripts/: localization quality checks.

## Existing app and API

The existing my-teacher repository remains the reference for StudentHub's mobile experience and current FastAPI/MongoDB service. This website foundation does not modify that repository. Authentication, AI calls, student data, and progress synchronization are not yet connected; these require a reviewed API contract and secure web-session design.

## Next development

1. Audit existing API routes and data models.
2. Add secure browser authentication and a typed API client.
3. Build the student workspace: dashboard, library, lesson reader, tutor, practice, and study tools.
4. Add translation-management/review workflows and expand language support.
5. Add accessibility, privacy, security, and end-to-end quality coverage.
