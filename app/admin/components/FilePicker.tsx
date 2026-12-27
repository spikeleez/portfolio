import { useRef, useState, type DragEvent } from "react";
import ActionButton from "./ActionButton";

interface FilePickerProps {
  label: string;
  hint: string;
  accept: string;
  multiple?: boolean;
  onPick: (files: File[]) => Promise<void>;
}

export default function FilePicker({ label, hint, accept, multiple, onPick }: FilePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  const pick = async (list: FileList | null) => {
    const files = Array.from(list ?? []).slice(0, multiple ? undefined : 1);
    if (files.length === 0) return;
    setIsBusy(true);
    await onPick(files);
    setIsBusy(false);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    setIsDragging(false);
    void pick(event.dataTransfer.files);
  };

  return (
    <div
      className="admin-drop"
      data-active={isDragging}
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        aria-label={label}
        onChange={(event) => void pick(event.target.files)}
      />
      <ActionButton icon="upload" disabled={isBusy} onClick={() => inputRef.current?.click()}>
        {isBusy ? "Preparando…" : label}
      </ActionButton>
      <p className="admin-hint">{hint}</p>
    </div>
  );
}
