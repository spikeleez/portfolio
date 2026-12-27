import type { Project } from "~/lib/content/project-schema";
import type { Motif } from "./motif";
import ChartMotif from "./motifs/ChartMotif";
import GraphMotif from "./motifs/GraphMotif";
import InventoryMotif from "./motifs/InventoryMotif";
import MeshMotif from "./motifs/MeshMotif";
import ModulesMotif from "./motifs/ModulesMotif";
import NetworkMotif from "./motifs/NetworkMotif";
import PipelineMotif from "./motifs/PipelineMotif";
import PlatformerMotif from "./motifs/PlatformerMotif";
import ScreenShareMotif from "./motifs/ScreenShareMotif";
import SplineMotif from "./motifs/SplineMotif";
import StarMotif from "./motifs/StarMotif";
import VaultMotif from "./motifs/VaultMotif";

/** Specific themes come first; an entry added here is available to every project. */
const motifs: [pattern: RegExp, motif: Motif][] = [
  [/splines?\b|\brails?\b/i, SplineMotif],
  [/inventor(?:y|ies)|\bloot\b|crafting/i, InventoryMotif],
  [/platformers?\b|\bplatform (?:game|template)/i, PlatformerMotif],
  [/\bsav(?:e|es|ing)\b.*\bload|encrypt|\bbackups?\b/i, VaultMotif],
  [/financ|budget|expense|analytics/i, ChartMotif],
  [/screen shar|webrtc|\bchat\b|video call|streaming/i, ScreenShareMotif],
  [/\bstars?\b|\bspace\b|planet|galax/i, StarMotif],
  [/\bbuilds?\b|pipeline|deploy|automation/i, PipelineMotif],
  [/opengl|vulkan|directx|render|shader|\bmesh/i, MeshMotif],
  [/modular|framework|toolkit|template/i, ModulesMotif],
  [/multiplayer|replicat|network|online|server/i, NetworkMotif],
];

/** The title says more about a project than its summary, and the summary more than its stack. */
export function selectMotif({ title, summary, technologies }: Project): Motif {
  for (const text of [title, summary, technologies.join(" ")]) {
    const match = motifs.find(([pattern]) => pattern.test(text));
    if (match) return match[1];
  }
  return GraphMotif;
}
