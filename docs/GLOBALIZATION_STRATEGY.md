# StudentHub — Globalization and Language Strategy

## Goal and realistic scope

Design the system so new languages can be added without rewriting components, routes, or business logic. Thousands of living languages exist; some have limited digital resources, standard terminology, keyboards, speech models, or reviewed educational translations. "Every language" is a product ambition, not an honest day-one completeness claim.

Separate four layers:
1. Interface localization: buttons, labels, navigation, validation, errors, emails, notifications, settings.
2. Learning-content localization: lessons, instructions, examples, quizzes, feedback, transcripts.
3. User-generated content: retain the original; offer translation without silently replacing it.
4. AI-generated content: answer in the preferred language where quality permits and disclose limitations.

## Standards

- Use BCP 47 tags such as en, en-GB, ar, ar-JO, zh-Hant. Never invent language codes.
- Keep interface language, content language, curriculum region, and time zone as separate preferences.
- Use Unicode end-to-end across browser, API, database, search, exports, email, and backups.
- Use Unicode CLDR and platform internationalization APIs for plurals, dates, numbers, calendars, currency, measurements, collation, and display names.
- Preserve original text and language metadata for all content.
- Define locale fallbacks explicitly. Never silently change the meaning of an assessment or safety instruction.

## Locale registry

Each locale record should include BCP 47 tag, parent/fallback, native display name, direction, writing-script metadata, publication status, UI completeness, reviewer status, font notes, input-method notes, and speech capability by feature.

Direction is metadata. Do not infer it from a simplistic language-name check. Some languages use RTL scripts; others use LTR scripts. Mixed-direction text must be isolated correctly.

## Engineering foundation

The initial website uses Next.js App Router and next-intl for locale-prefixed routing, messages, formatting, and language negotiation. A registry controls which languages are published. Translation resources are grouped by feature and validated automatically.

English and Arabic are the first two pilot locales only. Adding a language requires locale metadata, message resources, review, visual testing, and CI validation — not alternate UI components.

## Translation workflow

1. Product/content owner approves source meaning and intended reading level.
2. Extract stable translation keys and metadata.
3. Machine translation may draft a translation.
4. A fluent reviewer checks meaning, tone, reading level, cultural fit, variables, and terminology.
5. Subject review is required for assessments, technical vocabulary, safety, privacy, consent, grades, and deadlines.
6. Automated checks verify key coverage, variables, plural structures, and rich text.
7. Review in the actual interface, including RTL and narrow screens.
8. Publish with a version, source revision, and reviewer status.

Keep source messages in version control. A translation-management provider such as Crowdin, Lokalise, or Phrase should be selected only after checking workflow, access controls, export formats, and cost.

## Quality labels

Draft → Community reviewed → Editorially reviewed → Subject reviewed → Published. Students need a way to report inaccurate translations; reviewers need to see source, translation, revision history, and reports together.

## RTL and bidirectional content

- Set document lang and dir correctly.
- Use CSS logical properties instead of hardcoded left/right spacing.
- Use bdi or direction isolation for mixed-language names, numbers, identifiers, code, URLs, and user text.
- Test punctuation, formulas, tables, progress bars, inputs, citations, and Latin text inside Arabic paragraphs.
- Mirror directional navigation where appropriate; do not blindly mirror symbols, charts, or content.
- Test copy/paste, selection, cursor movement, keyboard order, and screen-reader reading order.

## Fonts and text expansion

Use Unicode-capable fonts with appropriate shaping and script coverage. One font does not cover every writing system. Use language-aware fallback stacks and consider self-hosted script subsets after measuring. Avoid fixed-width text buttons/cards; allow headings, navigation, and tables to wrap. Test combining marks, Indic shaping, CJK line breaking, Thai segmentation, and mixed scripts as the portfolio expands.

## Locale-aware behavior

Dates, times, calendars, week start, digits, decimals, grouping, currencies, units, and sorting must be locale-aware. Time zone is separate from language. Use ICU-style plural/interpolation messages; do not concatenate translated fragments. Search needs language-specific normalization, case folding, diacritics, transliteration, tokenization, and synonyms. Localize URLs, metadata, emails, push notices, PDF exports, labels, and alt text.

## Speech and AI

Browser speech varies by browser, operating system, locale, and connectivity. Capability-detect and show honest availability. For AI, pass response language and source-content language separately; preserve formulas, code, citations, and controlled terminology; show original text beside translations where useful; evaluate each supported language with fluent reviewers. Machine translation is not a verified answer key.

## Release gates

A locale is published only when required keys and variables match, no interface strings are hardcoded, direction and formatting are correct, long text and mobile layouts pass, critical copy receives human review, and rollback is safe. Language coverage must be measured and reported honestly.

## Language roadmap

Phase 1: English and Arabic engineering/review pair. Phase 2: prioritize requested languages with reviewers. Phase 3: expand regional variants and academic domains. Phase 4: build reviewed contribution workflows for lower-resource languages.
