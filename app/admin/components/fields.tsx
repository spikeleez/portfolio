import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import Icon from "~/components/ui/Icon";
import ActionButton from "./ActionButton";

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
}

interface ControlIds {
  id: string;
  "aria-describedby": string | undefined;
  "aria-invalid": boolean;
}

function Field({
  label,
  hint,
  error,
  children,
}: FieldProps & { children: (control: ControlIds) => ReactNode }) {
  const id = useId();
  const noteId = `${id}-note`;
  return (
    <div className="admin-field">
      <label htmlFor={id} className="admin-label">
        {label}
      </label>
      {children({
        id,
        "aria-describedby": hint || error ? noteId : undefined,
        "aria-invalid": Boolean(error),
      })}
      {(error || hint) && (
        <p id={noteId} className={error ? "admin-error" : "admin-hint"}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

interface TextFieldProps extends FieldProps {
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "url" | "password" | "number";
  placeholder?: string;
  disabled?: boolean;
  autoComplete?: string;
}

export function TextField({ value, onChange, type = "text", ...props }: TextFieldProps) {
  const { label, hint, error, ...inputProps } = props;
  return (
    <Field label={label} hint={hint} error={error}>
      {(control) => (
        <input
          {...control}
          {...inputProps}
          type={type}
          className="admin-input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </Field>
  );
}

interface TextAreaFieldProps extends FieldProps {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  isCode?: boolean;
}

export function TextAreaField({ value, onChange, rows = 4, isCode, ...props }: TextAreaFieldProps) {
  return (
    <Field {...props}>
      {(control) => (
        <textarea
          {...control}
          rows={rows}
          spellCheck={!isCode}
          className={`admin-input ${isCode ? "font-mono text-sm" : ""}`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </Field>
  );
}

interface SelectFieldProps<Id extends string> extends FieldProps {
  value: Id;
  options: readonly { readonly id: Id; readonly label: string }[];
  onChange: (value: Id) => void;
}

export function SelectField<Id extends string>({
  value,
  options,
  onChange,
  ...props
}: SelectFieldProps<Id>) {
  return (
    <Field {...props}>
      {(control) => (
        <select
          {...control}
          className="admin-input"
          value={value}
          onChange={(event) => onChange(event.target.value as Id)}
        >
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

interface CheckFieldProps {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function CheckField({ label, hint, checked, onChange }: CheckFieldProps) {
  return (
    <label className="admin-check">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span>
        {label}
        {hint && <span className="admin-hint block">{hint}</span>}
      </span>
    </label>
  );
}

interface TagsFieldProps extends FieldProps {
  values: string[];
  suggestions: string[];
  onChange: (values: string[]) => void;
}

export function TagsField({ values, suggestions, onChange, ...props }: TagsFieldProps) {
  const [text, setText] = useState("");
  const listId = useId();

  const commit = () => {
    const isKnown = (value: string) =>
      values.some((existing) => existing.toLowerCase() === value.toLowerCase());
    const added = text
      .split(",")
      .map((value) => value.trim())
      .filter((value) => value && !isKnown(value));
    if (added.length > 0) onChange([...values, ...new Set(added)]);
    setText("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      commit();
    } else if (event.key === "Backspace" && !text) {
      onChange(values.slice(0, -1));
    }
  };

  return (
    <Field {...props}>
      {(control) => (
        <>
          {values.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {values.map((value) => (
                <li key={value}>
                  <button
                    type="button"
                    className="tag min-h-9"
                    aria-label={`Remover ${value}`}
                    onClick={() => onChange(values.filter((other) => other !== value))}
                  >
                    {value}
                    <Icon name="close" size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="flex gap-2">
            <input
              {...control}
              className="admin-input"
              list={listId}
              value={text}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={commit}
            />
            <ActionButton onClick={commit}>Incluir</ActionButton>
          </div>
          <datalist id={listId}>
            {suggestions
              .filter((suggestion) => !values.includes(suggestion))
              .map((suggestion) => (
                <option key={suggestion} value={suggestion} />
              ))}
          </datalist>
        </>
      )}
    </Field>
  );
}
