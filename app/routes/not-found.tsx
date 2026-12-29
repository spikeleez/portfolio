import Button from "~/components/ui/Button";
import { localeOf } from "~/lib/i18n/locale";
import { getMessages } from "~/lib/i18n/messages";
import { useMessages } from "~/lib/i18n/useLocale";
import { pageMeta } from "~/lib/meta";

export const meta = ({ location: { pathname } }: { location: { pathname: string } }) => [
  ...pageMeta({ pathname, title: getMessages(localeOf(pathname)).errors.notFoundTitle }),
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  const { common, errors } = useMessages();

  return (
    <section className="section">
      <div className="container-page">
        <h1 className="heading-xl">{errors.notFoundTitle}</h1>
        <p className="mt-6 text-xl text-ink-muted">{errors.notFoundText}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to="/" variant="primary">
            {common.backToHome}
          </Button>
          <Button to="/projects">{common.seeProjects}</Button>
        </div>
      </div>
    </section>
  );
}
