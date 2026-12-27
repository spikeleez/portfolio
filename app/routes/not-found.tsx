import Button from "~/components/ui/Button";
import { pageMeta } from "~/lib/meta";

export const meta = () => [...pageMeta({ title: "Page not found" }), { name: "robots", content: "noindex" }];

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-page">
        <h1 className="heading-lg">Page not found</h1>
        <p className="mt-4 text-lg text-ink-muted">This address does not exist or has moved.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/" variant="primary" icon="arrow-left">
            Back to home
          </Button>
          <Button to="/projects">See projects</Button>
        </div>
      </div>
    </section>
  );
}
