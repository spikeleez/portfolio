import type { LinkKind, ProjectCategory, ProjectStatus } from "~/lib/content/project-schema";

export interface Messages {
  navigation: {
    label: string;
    projects: string;
    about: string;
    skills: string;
    journey: string;
    contact: string;
    overview: string;
    highlights: string;
    details: string;
    openMenu: string;
    closeMenu: string;
    skipToContent: string;
    siteEditor: string;
    editSite: string;
  };
  preferences: {
    language: string;
    switchToDark: string;
    switchToLight: string;
  };
  common: {
    newTab: string;
    backToHome: string;
    seeProjects: string;
    allProjects: string;
    openProject: string;
    platforms: string;
  };
  home: {
    showreel: string;
    showClip: (title: string) => string;
    pauseVideo: string;
    playVideo: string;
    workTitle: string;
    skillsTitle: string;
    journeyTitle: string;
    contactTitle: string;
    contactText: string;
  };
  projects: {
    title: string;
    metaDescription: string;
    intro: string;
    filterLabel: string;
    all: string;
    searchLabel: string;
    searchPlaceholder: string;
    shown: (count: number) => string;
    emptyTitle: string;
    emptyText: string;
    showAll: string;
    hasVideo: string;
  };
  project: {
    kicker: Record<ProjectCategory, string>;
    inDevelopment: (kicker: string) => string;
    facts: { role: string; status: string; period: string; engine: string; team: string };
    watchGameplay: string;
    watchVideos: string;
    seeImages: string;
    gallery: string;
    includes: string;
    alsoIncludes: string;
    myWork: string;
    alsoMyWork: string;
    builtWith: string;
    code: string;
    next: string;
    notFoundTitle: string;
    notFoundText: string;
  };
  media: {
    playVideo: (title: string) => string;
    enlargeImage: (title: string) => string;
    watchOn: (provider: string) => string;
    player: (title: string) => string;
    seek: string;
    seekPosition: (current: string, total: string) => string;
    play: string;
    pause: string;
    mute: string;
    unmute: string;
    fullscreen: string;
    exitFullscreen: string;
    loadError: string;
    openFile: string;
    images: (title: string) => string;
    previousImage: string;
    nextImage: string;
    close: string;
    copyCode: string;
    copied: string;
  };
  errors: {
    notFoundTitle: string;
    notFoundText: string;
    failureTitle: string;
    failureText: string;
  };
  categories: Record<ProjectCategory, { singular: string; plural: string }>;
  statuses: Record<ProjectStatus, string>;
  linkKinds: Record<LinkKind, string>;
}

export const en: Messages = {
  navigation: {
    label: "Main",
    projects: "Projects",
    about: "About",
    skills: "Skills",
    journey: "Journey",
    contact: "Contact",
    overview: "Overview",
    highlights: "Highlights",
    details: "Details",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skipToContent: "Skip to content",
    siteEditor: "Site editor",
    editSite: "Edit site",
  },
  preferences: {
    language: "Language",
    switchToDark: "Switch to dark theme",
    switchToLight: "Switch to light theme",
  },
  common: {
    newTab: "opens in a new tab",
    backToHome: "Back to home",
    seeProjects: "See projects",
    allProjects: "All projects",
    openProject: "Open project",
    platforms: "Platforms",
  },
  home: {
    showreel: "Projects playing in the background",
    showClip: (title) => `Show ${title}`,
    pauseVideo: "Pause background video",
    playVideo: "Play background video",
    workTitle: "Games, plugins and tools",
    skillsTitle: "What I do",
    journeyTitle: "From hobby to shipped",
    contactTitle: "Looking for a gameplay programmer?",
    contactText: "I am open to new opportunities in C++, GAS and multiplayer. Send me a message.",
  },
  projects: {
    title: "Projects",
    metaDescription: "Games, plugins and projects built by Cauã Mattos.",
    intro: "Games I worked on, plugins I publish and systems I built to study.",
    filterLabel: "Filter by category",
    all: "All",
    searchLabel: "Search projects",
    searchPlaceholder: "Name or technology",
    shown: (count) => `${count} ${count === 1 ? "project" : "projects"} shown`,
    emptyTitle: "No projects match this search",
    emptyText: "Try another name or technology, or clear the filters.",
    showAll: "Show all projects",
    hasVideo: "Has video",
  },
  project: {
    kicker: {
      game: "Game",
      plugin: "Unreal Engine plugin",
      project: "Project",
      tool: "Desktop tool",
    },
    inDevelopment: (kicker) => `${kicker} in development`,
    facts: { role: "Role", status: "Status", period: "Period", engine: "Engine", team: "Team" },
    watchGameplay: "Watch gameplay",
    watchVideos: "Watch videos",
    seeImages: "See images",
    gallery: "Gallery",
    includes: "What it includes",
    alsoIncludes: "Also included",
    myWork: "My work",
    alsoMyWork: "Also my work",
    builtWith: "Built with",
    code: "Code",
    next: "Next project",
    notFoundTitle: "Project not found",
    notFoundText: "This project does not exist or was renamed.",
  },
  media: {
    playVideo: (title) => `Play video: ${title}`,
    enlargeImage: (title) => `Enlarge image: ${title}`,
    watchOn: (provider) => `Watch on ${provider}`,
    player: (title) => `Video player: ${title}`,
    seek: "Seek",
    seekPosition: (current, total) => `${current} of ${total}`,
    play: "Play",
    pause: "Pause",
    mute: "Mute",
    unmute: "Unmute",
    fullscreen: "Full screen",
    exitFullscreen: "Exit full screen",
    loadError: "This video could not be loaded.",
    openFile: "Open the video file",
    images: (title) => `${title} images`,
    previousImage: "Previous image",
    nextImage: "Next image",
    close: "Close",
    copyCode: "Copy code",
    copied: "Copied",
  },
  errors: {
    notFoundTitle: "Page not found",
    notFoundText: "This address does not exist or has moved.",
    failureTitle: "Something went wrong",
    failureText: "The page could not be loaded. Try again in a moment.",
  },
  categories: {
    game: { singular: "Game", plural: "Games" },
    plugin: { singular: "Plugin", plural: "Plugins" },
    project: { singular: "Project", plural: "Projects" },
    tool: { singular: "Tool", plural: "Tools" },
  },
  statuses: {
    released: "Released",
    "in-development": "In development",
    prototype: "Prototype",
    archived: "Completed study",
  },
  linkKinds: {
    github: "Source code",
    store: "Store page",
    docs: "Documentation",
    download: "Download",
    website: "Website",
    video: "Video",
  },
};
