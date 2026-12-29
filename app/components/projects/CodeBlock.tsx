import { useMemo, useState } from "react";
import Icon from "~/components/ui/Icon";
import type { CodeSnippet } from "~/lib/content/project-schema";
import { tokenize } from "~/lib/highlight";
import { useMessages } from "~/lib/i18n/useLocale";

interface CodeBlockProps {
  snippet: CodeSnippet;
}

const COPIED_FEEDBACK_MS = 2000;

export default function CodeBlock({ snippet }: CodeBlockProps) {
  const { title, language, code } = snippet;
  const { media } = useMessages();
  const [isCopied, setIsCopied] = useState(false);
  const tokens = useMemo(() => tokenize(code, language), [code, language]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), COPIED_FEEDBACK_MS);
    } catch {
      setIsCopied(false);
    }
  };

  return (
    <figure className="overflow-hidden rounded-media border border-line">
      <figcaption className="flex items-center gap-3 bg-surface py-1 pr-1 pl-4">
        <Icon name="code" size={18} className="text-ink-muted" />
        <span className="truncate font-medium">{title}</span>
        <span className="ml-auto text-sm text-ink-muted uppercase">{language}</span>
        <button
          type="button"
          className="icon-btn"
          aria-label={isCopied ? media.copied : media.copyCode}
          onClick={copyCode}
        >
          <Icon name={isCopied ? "check" : "copy"} size={18} />
        </button>
      </figcaption>
      <pre className="code-block" tabIndex={0} aria-label={title}>
        <code>
          {tokens.map((token, index) =>
            token.type === "plain" ? (
              token.value
            ) : (
              <span key={index} className={`token-${token.type}`}>
                {token.value}
              </span>
            ),
          )}
        </code>
      </pre>
    </figure>
  );
}
