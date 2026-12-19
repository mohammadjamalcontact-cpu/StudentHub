import { useTranslations } from "next-intl";
import type { AppLocale } from "@/i18n/locales";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = useTranslations("HomePage");

  const features = [
    { id: "library", symbol: t("features.library.symbol"), title: t("features.library.title"), description: t("features.library.description") },
    { id: "tutor", symbol: t("features.tutor.symbol"), title: t("features.tutor.title"), description: t("features.tutor.description") },
    { id: "practice", symbol: t("features.practice.symbol"), title: t("features.practice.title"), description: t("features.practice.description") },
    { id: "planning", symbol: t("features.planning.symbol"), title: t("features.planning.title"), description: t("features.planning.description") },
    { id: "progress", symbol: t("features.progress.symbol"), title: t("features.progress.title"), description: t("features.progress.description") },
    { id: "glossary", symbol: t("features.glossary.symbol"), title: t("features.glossary.title"), description: t("features.glossary.description") }
  ];

  return (
    <main>
      <div className="hero-wrap">
        <div className="ambient ambient-one" aria-hidden="true" />
        <div className="ambient ambient-two" aria-hidden="true" />
        <SiteHeader locale={locale as AppLocale} />

        <section className="hero section-container">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" />{t("eyebrow")}</div>
            <h1>{t("headline")}</h1>
            <p className="hero-description">{t("description")}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#features">{t("primaryAction")} <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#learning">{t("secondaryAction")} <span aria-hidden="true">→</span></a>
            </div>
            <div className="hero-footnote"><span className="footnote-icon" aria-hidden="true">✦</span><span>{t("footnote")}</span></div>
          </div>

          <div className="hero-visual" aria-label={t("previewLabel")}>
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <div className="dashboard-preview">
              <div className="preview-topline">
                <span className="preview-brand"><span className="preview-brand-dot" />{t("previewBrand")}</span>
                <span className="preview-status">{t("previewSample")}</span>
              </div>
              <div className="preview-welcome">
                <div><span className="preview-muted">{t("previewGreeting")}</span><strong>{t("previewTitle")}</strong></div>
                <span className="preview-avatar" aria-hidden="true">S</span>
              </div>
              <div className="preview-progress-card">
                <div className="preview-card-heading"><span>{t("previewWeeklyGoal")}</span><strong>68%</strong></div>
                <div className="progress-track"><span /></div>
                <span className="preview-muted">{t("previewWeeklyCaption")}</span>
              </div>
              <div className="preview-section-heading"><strong>{t("previewContinue")}</strong><span>{t("previewSeeAll")}</span></div>
              <div className="preview-lesson">
                <span className="lesson-symbol" aria-hidden="true">文</span>
                <span className="lesson-copy"><strong>{t("previewLessonTitle")}</strong><small>{t("previewLessonSubtitle")}</small></span>
                <span className="lesson-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="preview-today">
                <span className="today-icon" aria-hidden="true">✦</span>
                <span><strong>{t("previewTodayTitle")}</strong><small>{t("previewTodayCaption")}</small></span>
                <span className="today-check" aria-hidden="true">✓</span>
              </div>
            </div>
            <div className="floating-chip chip-language"><span aria-hidden="true">文</span>{t("floatingLanguage")}</div>
            <div className="floating-chip chip-focus"><span aria-hidden="true">✦</span>{t("floatingFocus")}</div>
          </div>
        </section>
        <div className="hero-bottom-line" />
      </div>

      <section className="intro-strip section-container" id="learning">
        <p className="intro-label">{t("introLabel")}</p>
        <h2>{t("introHeadline")}</h2>
        <p className="intro-copy">{t("introCopy")}</p>
      </section>

      <section className="features-section" id="features">
        <div className="section-container">
          <div className="section-heading">
            <div><span className="section-kicker">{t("featuresKicker")}</span><h2>{t("featuresHeadline")}</h2></div>
            <p>{t("featuresIntro")}</p>
          </div>
          <div className="feature-grid">
            {features.map((feature, index) => (
              <article className="feature-card" key={feature.id}>
                <span className="feature-number">0{index + 1}</span>
                <span className="feature-icon" aria-hidden="true">{feature.symbol}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="feature-bottom-line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tutor-section section-container" id="ai-tutor">
        <div className="tutor-visual">
          <div className="tutor-orb" aria-hidden="true"><span className="orb-ring orb-ring-one" /><span className="orb-ring orb-ring-two" /><span className="orb-core">✦</span></div>
          <div className="tutor-message tutor-message-student"><span className="message-label">{t("tutorStudentLabel")}</span><p>{t("tutorStudentMessage")}</p></div>
          <div className="tutor-message tutor-message-guide"><span className="message-label">{t("tutorGuideLabel")}</span><p>{t("tutorGuideMessage")}</p></div>
        </div>
        <div className="tutor-copy">
          <span className="section-kicker">{t("tutorKicker")}</span>
          <h2>{t("tutorHeadline")}</h2>
          <p>{t("tutorDescription")}</p>
          <ul className="check-list">
            <li><span aria-hidden="true">✓</span>{t("tutorPointOne")}</li>
            <li><span aria-hidden="true">✓</span>{t("tutorPointTwo")}</li>
            <li><span aria-hidden="true">✓</span>{t("tutorPointThree")}</li>
          </ul>
          <a className="text-link" href="#future">{t("tutorAction")} <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="audience-section" id="future">
        <div className="section-container">
          <div className="section-heading audience-heading">
            <div><span className="section-kicker">{t("audienceKicker")}</span><h2>{t("audienceHeadline")}</h2></div>
            <p>{t("audienceIntro")}</p>
          </div>
          <div className="audience-grid">
            <article className="audience-card"><span className="audience-icon">01</span><h3>{t("schoolTitle")}</h3><p>{t("schoolDescription")}</p></article>
            <article className="audience-card audience-university"><span className="audience-icon">02</span><h3>{t("universityTitle")}</h3><p>{t("universityDescription")}</p></article>
            <article className="audience-card audience-lifelong"><span className="audience-icon">03</span><h3>{t("lifelongTitle")}</h3><p>{t("lifelongDescription")}</p></article>
          </div>
        </div>
      </section>

      <section className="closing-section section-container">
        <div className="closing-card">
          <div className="closing-glow" aria-hidden="true" />
          <span className="section-kicker">{t("closingKicker")}</span>
          <h2>{t("closingHeadline")}</h2>
          <p>{t("closingCopy")}</p>
          <a className="button button-light" href="#features">{t("closingAction")} <span aria-hidden="true">↗</span></a>
          <span className="closing-mark" aria-hidden="true">S.</span>
        </div>
      </section>

      <div className="section-container"><SiteFooter /></div>
    </main>
  );
}
