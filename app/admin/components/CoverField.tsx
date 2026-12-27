import { useState } from "react";
import type { ProjectImage } from "~/lib/content/project-schema";
import { IMAGE_ACCEPT, MAX_IMAGE_MB } from "../media/prepareMedia";
import { describeError } from "../messages";
import type { PendingUploads } from "../projects/pendingUploads";
import type { FieldErrors } from "../projects/projectDraft";
import ActionButton from "./ActionButton";
import AssetImage from "./AssetImage";
import { TextField } from "./fields";
import FilePicker from "./FilePicker";
import Notice from "./Notice";

interface CoverFieldProps {
  cover: ProjectImage | undefined;
  uploads: PendingUploads;
  errors: FieldErrors;
  onChange: (cover: ProjectImage | undefined) => void;
}

export default function CoverField({ cover, uploads, errors, onChange }: CoverFieldProps) {
  const [failure, setFailure] = useState<string | null>(null);

  const pick = async ([file]: File[]) => {
    setFailure(null);
    try {
      onChange({ alt: cover?.alt ?? "", src: await uploads.add(file, "image") });
    } catch (error) {
      setFailure(describeError(error));
    }
  };

  return (
    <div className="grid gap-4">
      {cover && (
        <div className="admin-item sm:grid-cols-[14rem_1fr]">
          <AssetImage src={cover.src} className="aspect-video w-full rounded-control object-cover" />
          <div className="grid gap-3">
            <TextField
              label="Descrição da capa"
              hint="Em inglês. É lida por leitores de tela."
              value={cover.alt}
              onChange={(alt) => onChange({ ...cover, alt })}
            />
            {errors["cover.src"] && <p className="admin-error">{errors["cover.src"]}</p>}
            <div>
              <ActionButton icon="delete" onClick={() => onChange(undefined)}>
                Remover capa
              </ActionButton>
            </div>
          </div>
        </div>
      )}
      <FilePicker
        label={cover ? "Trocar capa" : "Escolher capa"}
        hint={`Arraste uma imagem para cá ou clique. Até ${MAX_IMAGE_MB} MB, de preferência em 16:9.`}
        accept={IMAGE_ACCEPT}
        onPick={pick}
      />
      {failure && <Notice tone="error">{failure}</Notice>}
    </div>
  );
}
