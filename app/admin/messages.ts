import { SignInError, type SignInFailure } from "./auth/session";
import { GitHubError } from "./github/client";
import { ContentConflictError } from "./github/contentRepository";
import { MAX_IMAGE_MB, MAX_VIDEO_MB, MediaError, type MediaFailure } from "./media/prepareMedia";

const signInMessages: Record<SignInFailure, string> = {
  "invalid-token": "O GitHub não reconheceu esta chave. Ela pode ter expirado. Crie outra e tente de novo.",
  "not-owner": "Esta chave é de outra conta do GitHub. Só o dono do portfólio pode editar.",
  "no-write-access":
    "Esta chave não pode gravar no repositório do portfólio. Confira se você escolheu o repositório e deu a permissão Contents: Read and write.",
  unavailable: "Não foi possível falar com o GitHub. Confira sua internet e tente de novo.",
};

const mediaMessages: Record<MediaFailure, string> = {
  unsupported: "Formato não aceito. Use PNG, JPG, WebP, AVIF ou GIF para imagens e MP4 ou WebM para vídeos.",
  "too-large": `Arquivo grande demais. O limite é ${MAX_VIDEO_MB} MB para vídeos e ${MAX_IMAGE_MB} MB para imagens. Para vídeos maiores, envie ao YouTube e cole o link.`,
  unreadable: "Não foi possível abrir esta imagem. O arquivo pode estar corrompido.",
};

export function describeError(error: unknown): string {
  if (error instanceof SignInError) return signInMessages[error.reason];
  if (error instanceof MediaError) return mediaMessages[error.reason];
  if (error instanceof ContentConflictError) {
    return "Este projeto mudou no GitHub depois que você abriu esta página. Copie o que escreveu, volte à lista e abra o projeto de novo.";
  }
  if (error instanceof GitHubError) {
    if (error.status === 401) return "Sua chave do GitHub expirou ou foi revogada. Crie outra e entre de novo.";
    if (error.status === 403 || error.status === 404) {
      return "O GitHub recusou a gravação. Confira se a chave tem a permissão Contents: Read and write neste repositório.";
    }
    return `O GitHub respondeu com um erro (${error.status}): ${error.message}`;
  }
  if (error instanceof TypeError) {
    return "A conexão com o GitHub caiu. O que você preencheu continua aqui. Tente de novo.";
  }
  return "Algo deu errado. O que você preencheu continua aqui. Tente de novo.";
}
