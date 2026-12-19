# StudentHub — Product Master Plan

Status: research and foundation phase.

## Product definition

StudentHub brings the complete study journey into one connected environment: discover learning material, understand it, practise it, reflect on mistakes, organize study time, and track meaningful progress. The product should help learners become more capable, not more dependent on the platform or its AI.

The existing mobile app is the feature reference. Preserve its useful product logic and data: dashboard, lesson library, saved lessons, Socratic AI Tutor, voice tutor, pronunciation practice, quizzes, timed sessions, mistakes review, flashcards, notes, glossary, vocabulary collections, planner, goals, milestones, study streaks, profile, academic profile, accessibility preferences, notifications, privacy controls, and help.

## Audiences

- School students: grade/subject structure, age-appropriate explanations, curriculum-aware lessons, short practice loops, safe defaults.
- University students: academic writing, language and translation practice, research skills, course spaces, presentations, and focused study tools.
- Independent learners: self-paced paths, topic discovery, personal libraries, goals, and progress.
- Educators/institutions later: course authoring, cohorts, assessment management, reporting, and LMS integration.

## Public website information architecture

1. Home — explain the learning approach and guide visitors to explore.
2. Features — explain the learning tools in student language.
3. Learning paths — school, university, and independent learning.
4. Resources — public lessons, study guides, and searchable learning content.
5. About/help — principles, accessibility, support, privacy, and safety.
6. Sign in/create account — entry to the student workspace.

## Student workspace information architecture

1. Today/Dashboard — continue learning, today's plan, progress, reminders.
2. Learn — subjects, paths, courses, lessons, saved resources.
3. Lesson reader — accessible content, video/transcript, notes, glossary, translation, tutor entry.
4. AI Tutor — multilingual chat, guided hints, history, voice and image features where supported.
5. Practice — quizzes, timed practice, flashcards, mastery review, mistakes.
6. Study tools — notes, glossary, vocabulary, collections, whiteboard and calculator.
7. Planner — calendar, study blocks, reminders, goals, milestones.
8. Progress — history, mastery by topic, consistency, next steps.
9. Profile/settings — academic profile, language, accessibility, notifications, security, export, deletion.

## Feature delivery

### Core release
- Responsive public website and authenticated student workspace.
- Registration, sign-in, recovery, and secure browser sessions.
- Locale onboarding, English/Arabic pilot, RTL and LTR.
- Real dashboard data and useful first-time empty states.
- Library, subject/level/type/language filters, search.
- Lesson reader with save, notes, glossary, and tutor entry points.
- Socratic AI tutor with history, guardrails, and language preference.
- Quizzes, feedback, timed sessions, mistake review, persistent attempts.
- Flashcards with saved review state and spaced repetition.
- Planner, goals, notes, saved lessons, glossary, profile and settings.
- Content admin for writing, translation, review, publishing, and retirement.

### Next release
- Voice-to-voice tutor and pronunciation scoring.
- Photo/image questions and file import.
- Interactive explainer, whiteboard, and problem-solving tools.
- Personalized learning plans based on mastery, not clicks.
- Multilingual content translation and original/translation comparison.
- Offline selected lessons and notes with synchronization rules.
- Moderated study groups, discussions, and collaborative study.
- Educator/institution workspace and standards-based imports.

### Later experiments
- Adaptive diagnostics and prerequisite maps.
- Peer tutoring and reviewed community contributions.
- Institutional SSO/LMS integration.
- Portable achievement credentials.
- External calendar and education service integrations.

Do not ship decorative cards with inactive buttons. Every visible action must work, explain its unavailable state, or remain hidden.

## Core learning loop

Learner chooses a goal or next step → studies a lesson → asks questions → practises → receives explanatory feedback → mistakes become review items → progress updates → learner returns on any device.

Success means better understanding, retention, and learner confidence, not time spent in the application.

## Roles

Visitor; student; guardian (limited, policy-controlled); educator; content editor; moderator; administrator. Apply least privilege and object-level authorization to every role.

## Metrics

Measure lesson completion, assessment improvement, mistakes resolved, spaced-review success, goal follow-through, translation issue rates, accessibility task completion, and time-to-first-success. Streaks must be optional and forgiving.

## Funding constraint

The existing project direction is a free education platform. Do not introduce paywalls, subscriptions, ads, or invented partnerships without an explicit product decision.

## Definition of done

A feature is complete only after its data path, permissions, loading/empty/error states, keyboard operation, screen-reader name, mobile layout, localization, RTL behavior, and tests have been considered.
