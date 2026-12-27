import { useState } from "react";
import { resolveAsset } from "~/lib/assets";
import type { ProjectMedia } from "~/lib/content/project-schema";
import { IMAGE_ACCEPT, MAX_VIDEO_MB, VIDEO_ACCEPT } from "../media/prepareMedia";
import { describeError } from "../messages";
import type { PendingUploads } from "../projects/pendingUploads";
import type { FieldErrors } from "../projects/projectDraft";
import ActionButton from "./ActionButton";
import AssetImage from "./AssetImage";
import { TextField } from "./fields";
import FilePicker from "./FilePicker";
import IconAction from "./IconAction";
import ListItemActions from "./ListItemActions";
import Notice from "./Notice";

interface MediaListFieldProps {
  media: ProjectMedia[];
  uploads: PendingUploads;
  errors: FieldErrors;
  /** Takes an updater because uploads finish after the render that started them. */
  onChange: (update: (media: ProjectMedia[]) => ProjectMedia[]) => void;
}

const EXTERNAL_URL = /^https?:/;

export default function MediaListField({ media, uploads, errors, onChange }: MediaListFieldProps) {
  const [failures, setFailures] = useState<string[]>([]);

  const upload = async (files: File[]) => {
    const messages: string[] = [];
    for (const file of files) {
      const type = file.type.startsWith("video/") ? "video" : "image";
      try {
        const src = await uploads.add(file, type);
        onChange((current) => [...current, { type, src, alt: "", caption: "" }]);
      } catch (error) {
        messages.push(`${file.name}: ${describeError(error)}`);
      }
    }
    setFailures(messages);
  };

  const patch = (index: number, changes: Partial<ProjectMedia>) =>
    onChange((current) =>
      current.map((item, position) => (position === index ? { ...item, ...changes } : item)),
    );

  const uploadPoster = async (index: number, [file]: File[]) => {
    try {
      patch(index, { poster: await uploads.add(file, "image") });
      setFailures([]);
    } catch (error) {
      setFailures([`${file.name}: ${describeError(error)}`]);
    }
  };

  return (
    <div className="grid gap-4">
      {media.length > 0 && (
        <ol className="grid gap-4">
          {media.map((item, index) => (
            <li key={index} className="admin-item sm:grid-cols-[14rem_1fr]">
              <MediaPreview item={item} />
              <div className="grid min-w-0 gap-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="admin-label">{item.type === "video" ? "Vídeo" : "Imagem"}</span>
                  <ListItemActions
                    items={media}
                    index={index}
                    itemName={`item ${index + 1}`}
                    onChange={(items) => onChange(() => items)}
                  />
                </div>
                {(item.src === "" || EXTERNAL_URL.test(item.src)) && (
                  <TextField
                    label="Endereço do vídeo"
                    type="url"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={item.src}
                    error={errors[`media.${index}.src`]}
                    onChange={(src) => patch(index, { src })}
                  />
                )}
                <TextField
                  label="Legenda"
                  hint="Opcional, em inglês. Aparece junto da mídia."
                  value={item.caption}
                  onChange={(caption) => patch(index, { caption })}
                />
                <TextField
                  label="Descrição"
                  hint="Em inglês. É lida por leitores de tela."
                  value={item.alt}
                  onChange={(alt) => patch(index, { alt })}
                />
                {item.type === "video" &&
                  (item.poster ? (
                    <div className="flex items-center gap-3">
                      <AssetImage src={item.poster} className="h-14 rounded-control" />
                      <span className="admin-hint">Imagem exibida antes do play</span>
                      <IconAction
                        icon="delete"
                        label="Remover imagem do vídeo"
                        onClick={() => patch(index, { poster: undefined })}
                      />
                    </div>
                  ) : (
                    <FilePicker
                      label="Escolher imagem do vídeo"
                      hint="Opcional. Aparece antes do play."
                      accept={IMAGE_ACCEPT}
                      onPick={(files) => uploadPoster(index, files)}
                    />
                  ))}
              </div>
            </li>
          ))}
        </ol>
      )}

      <FilePicker
        label="Enviar imagens e vídeos"
        hint={`Arraste para cá ou clique. Vídeos MP4 ou WebM de até ${MAX_VIDEO_MB} MB tocam dentro do site.`}
        accept={`${IMAGE_ACCEPT},${VIDEO_ACCEPT}`}
        multiple
        onPick={upload}
      />
      <div>
        <ActionButton
          icon="video"
          onClick={() =>
            onChange((current) => [...current, { type: "video", src: "", alt: "", caption: "" }])
          }
        >
          Adicionar link do YouTube ou Vimeo
        </ActionButton>
      </div>
      {failures.map((failure) => (
        <Notice key={failure} tone="error">
          {failure}
        </Notice>
      ))}
    </div>
  );
}

function MediaPreview({ item }: { item: ProjectMedia }) {
  const frame = "aspect-video w-full rounded-control bg-ground-deep object-cover";
  if (item.type === "image") return <AssetImage src={item.src} className={frame} />;
  if (item.src && !EXTERNAL_URL.test(item.src)) {
    return <video src={resolveAsset(item.src)} controls muted preload="metadata" className={frame} />;
  }

  const youtubeId = item.src.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1];
  if (youtubeId) {
    return <AssetImage src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`} className={frame} />;
  }
  return (
    <div className={`grid place-items-center text-ink-muted ${frame}`}>
      {item.src ? "Vídeo externo" : "Cole o link ao lado"}
    </div>
  );
}
