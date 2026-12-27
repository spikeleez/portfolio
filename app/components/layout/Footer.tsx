import { Link } from "react-router";
import ExternalLink from "~/components/ui/ExternalLink";
import Icon from "~/components/ui/Icon";
import { site } from "~/lib/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-ink-muted">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex items-center gap-1">
          {site.socials.map((social) => (
            <li key={social.url}>
              <ExternalLink href={social.url} className="icon-btn">
                <Icon name={social.kind} size={18} label={social.label} />
              </ExternalLink>
            </li>
          ))}
          <li>
            <Link to="/admin" rel="nofollow" className="icon-btn text-ink-faint">
              <Icon name="lock" size={16} label="Site editor" />
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
