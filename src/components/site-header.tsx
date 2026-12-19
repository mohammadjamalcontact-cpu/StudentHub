import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { localeRegistry, type AppLocale } from "@/i18n/locales";

export function SiteHeader({ locale }: { locale: AppLocale }) {
  const t = useTranslations("Navigation");

  return (
    <header className="site-header">
      <Link className="brand" href="/" locale={locale} aria-label="StudentHub home">
        <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
        <span className="brand-name">StudentHub</span>
      </Link>

      <nav className="desktop-nav" aria-label={t("main")}>
        <a href="#features">{t("features")}</a>
        <a href="#learning">{t("learning")}</a>
        <a href="#ai-tutor">{t("aiTutor")}</a>
      </nav>

      <div className="header-actions">
        <div className="language-switcher" aria-label={t("language")}>
          {(Object.keys(localeRegistry) as AppLocale[]).map((item) => (
            <Link
              key={item}
              href="/"
              locale={item}
              aria-current={item === locale ? "page" : undefined}
              className={item === locale ? "language-option active" : "language-option"}
              lang={item}
            >
              {localeRegistry[item].nativeName}
            </Link>
          ))}
        </div>
        <a className="button button-small button-dark header-cta" href="#features">
          {t("explore")}
        </a>
      </div>
    </header>
  );
}
