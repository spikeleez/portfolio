import { Link } from "react-router";
import ExternalLink from "~/components/ui/ExternalLink";
import Icon from "~/components/ui/Icon";
import { getSiteContent } from "~/lib/content/site";
import { useLocale, useMessages } from "~/lib/i18n/useLocale";

export default function Footer() {
  const { site } = getSiteContent(useLocale());
  const { navigation } = useMessages();

  return (
    <footer className="container-page flex flex-wrap items-center justify-between gap-4 py-6 text-[0.9375rem] text-ink-faint">
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
      <ul className="-mr-3 flex items-center">
        {site.socials.map((social) => (
          <li key={social.url}>
            <ExternalLink href={social.url} className="icon-btn text-ink-faint">
              <Icon name={social.kind} size={18} label={social.label} />
            </ExternalLink>
          </li>
        ))}
        <li>
          <Link to="/admin" rel="nofollow" className="icon-btn text-ink-faint">
            <Icon name="lock" size={18} label={navigation.siteEditor} />
          </Link>
        </li>
      </ul>
    </footer>
  );
}
