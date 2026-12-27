import type { ComponentType, SVGProps } from "react";
import { FaLinkedinIn, FaVimeoV, FaWindows, FaXbox, FaYoutube } from "react-icons/fa6";
import {
  LuArchive,
  LuArrowLeft,
  LuArrowRight,
  LuArrowUpRight,
  LuBookOpen,
  LuBoxes,
  LuBrain,
  LuBriefcase,
  LuCalendar,
  LuCheck,
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuCode,
  LuDownload,
  LuFlaskConical,
  LuGamepad2,
  LuGauge,
  LuGlobe,
  LuHammer,
  LuImage,
  LuLayers,
  LuLayoutGrid,
  LuLock,
  LuMail,
  LuMenu,
  LuNetwork,
  LuPackage,
  LuPencil,
  LuPlay,
  LuPlus,
  LuPuzzle,
  LuRocket,
  LuSearch,
  LuServer,
  LuSmartphone,
  LuStore,
  LuTag,
  LuTrash2,
  LuUpload,
  LuUser,
  LuUsers,
  LuVideo,
  LuWorkflow,
  LuWrench,
  LuX,
  LuZap,
} from "react-icons/lu";
import {
  SiAndroid,
  SiApple,
  SiCplusplus,
  SiGamemaker,
  SiGit,
  SiGithub,
  SiPlaystation4,
  SiPlaystation5,
  SiPython,
  SiSteam,
  SiSubversion,
  SiTwinmotion,
  SiUnrealengine,
} from "react-icons/si";

const icons = {
  ai: LuBrain,
  android: SiAndroid,
  apple: SiApple,
  archive: LuArchive,
  "arrow-left": LuArrowLeft,
  "arrow-right": LuArrowRight,
  blueprint: LuWorkflow,
  briefcase: LuBriefcase,
  calendar: LuCalendar,
  check: LuCheck,
  "chevron-down": LuChevronDown,
  "chevron-left": LuChevronLeft,
  "chevron-right": LuChevronRight,
  close: LuX,
  code: LuCode,
  cpp: SiCplusplus,
  delete: LuTrash2,
  docs: LuBookOpen,
  download: LuDownload,
  edit: LuPencil,
  email: LuMail,
  external: LuArrowUpRight,
  game: LuGamepad2,
  gamemaker: SiGamemaker,
  gameplay: LuZap,
  git: SiGit,
  github: SiGithub,
  grid: LuLayoutGrid,
  image: LuImage,
  "in-development": LuHammer,
  layers: LuLayers,
  linkedin: FaLinkedinIn,
  lock: LuLock,
  menu: LuMenu,
  mobile: LuSmartphone,
  modules: LuBoxes,
  network: LuNetwork,
  package: LuPackage,
  performance: LuGauge,
  play: LuPlay,
  plugin: LuPuzzle,
  plus: LuPlus,
  project: LuBoxes,
  prototype: LuFlaskConical,
  ps4: SiPlaystation4,
  ps5: SiPlaystation5,
  python: SiPython,
  released: LuRocket,
  search: LuSearch,
  server: LuServer,
  steam: SiSteam,
  store: LuStore,
  svn: SiSubversion,
  switch: LuGamepad2,
  tag: LuTag,
  team: LuUsers,
  tools: LuWrench,
  twinmotion: SiTwinmotion,
  unreal: SiUnrealengine,
  upload: LuUpload,
  user: LuUser,
  video: LuVideo,
  vimeo: FaVimeoV,
  website: LuGlobe,
  windows: FaWindows,
  xbox: FaXbox,
  youtube: FaYoutube,
} satisfies Record<string, ComponentType<SVGProps<SVGSVGElement>>>;

export type IconName = keyof typeof icons;

interface IconProps {
  name: IconName;
  size?: number | string;
  className?: string;
  /** Accessible name. Leave it out when the icon sits next to visible text. */
  label?: string;
}

export default function Icon({ name, size = "1em", className = "", label }: IconProps) {
  const Glyph: ComponentType<SVGProps<SVGSVGElement>> = icons[name];

  return (
    <Glyph
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    />
  );
}
