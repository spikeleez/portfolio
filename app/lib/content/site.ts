import type { IconName } from "~/components/ui/Icon";
import aboutData from "~/content/about.json";
import siteData from "~/content/site.json";
import skillsData from "~/content/skills.json";
import timelineData from "~/content/timeline.json";
import type { Locale } from "~/lib/i18n/locale";
import type { Translate } from "~/lib/i18n/translate";
import { siteTranslate } from "./translations";

export interface SocialLink {
  kind: IconName;
  label: string;
  url: string;
}

export interface SiteProfile {
  name: string;
  role: string;
  tagline: string;
  description: string;
  socials: SocialLink[];
}

export interface AboutContent {
  title: string;
  paragraphs: string[];
}

export interface SkillGroup {
  title: string;
  icon: IconName;
  skills: string[];
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface SiteContent {
  site: SiteProfile;
  about: AboutContent;
  skillGroups: SkillGroup[];
  timeline: TimelineEntry[];
}

const original: SiteContent = {
  site: siteData as SiteProfile,
  about: aboutData,
  skillGroups: skillsData as SkillGroup[],
  timeline: timelineData,
};

function translateSite({ site, about, skillGroups, timeline }: SiteContent, t: Translate): SiteContent {
  return {
    site: { ...site, role: t(site.role), tagline: t(site.tagline), description: t(site.description) },
    about: { title: t(about.title), paragraphs: about.paragraphs.map(t) },
    skillGroups: skillGroups.map((group) => ({ ...group, title: t(group.title), skills: group.skills.map(t) })),
    timeline: timeline.map((entry) => ({ ...entry, title: t(entry.title), description: t(entry.description) })),
  };
}

const contentByLocale = new Map<Locale, SiteContent>();

export function getSiteContent(locale: Locale): SiteContent {
  let localized = contentByLocale.get(locale);
  if (!localized) {
    localized = translateSite(original, siteTranslate(locale));
    contentByLocale.set(locale, localized);
  }
  return localized;
}
