import type { CodeSnippet } from "~/lib/content/project-schema";
import ActionButton from "./ActionButton";
import { TextAreaField, TextField } from "./fields";
import ListItemActions from "./ListItemActions";

interface SnippetsFieldProps {
  snippets: CodeSnippet[];
  onChange: (snippets: CodeSnippet[]) => void;
}

export default function SnippetsField({ snippets, onChange }: SnippetsFieldProps) {
  const patch = (index: number, changes: Partial<CodeSnippet>) =>
    onChange(
      snippets.map((snippet, position) =>
        position === index ? { ...snippet, ...changes } : snippet,
      ),
    );

  return (
    <div className="grid gap-4">
      {snippets.map((snippet, index) => (
        <div key={index} className="admin-item">
          <div className="flex items-center justify-between gap-3">
            <span className="admin-label">Trecho {index + 1}</span>
            <ListItemActions
              items={snippets}
              index={index}
              itemName={`trecho ${index + 1}`}
              onChange={onChange}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Título"
              value={snippet.title}
              onChange={(title) => patch(index, { title })}
            />
            <TextField
              label="Linguagem"
              value={snippet.language}
              onChange={(language) => patch(index, { language })}
            />
          </div>
          <TextAreaField
            label="Código"
            rows={8}
            isCode
            value={snippet.code}
            onChange={(code) => patch(index, { code })}
          />
        </div>
      ))}
      <div>
        <ActionButton
          icon="code"
          onClick={() => onChange([...snippets, { title: "", language: "cpp", code: "" }])}
        >
          Adicionar trecho de código
        </ActionButton>
      </div>
    </div>
  );
}
