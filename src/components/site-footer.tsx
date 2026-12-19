import { useTranslations } from "next-intl";

export function SiteFooter() {
  const t = useTranslations("Footer");

  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <span className="brand-mark footer-mark" aria-hidden="true"><span /><span /><span /></span>
        <span className="brand-name">StudentHub</span>
      </div>
      <p>{t("tagline")}</p>
      <span className="footer-note">{t("note")}</span>
    </footer>
  );
}
