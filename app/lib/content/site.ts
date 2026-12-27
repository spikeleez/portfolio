import type { IconName } from "~/components/ui/Icon";
import aboutData from "~/content/about.json";
import siteData from "~/content/site.json";
import skillsData from "~/content/skills.json";
import timelineData from "~/content/timeline.json";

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

export const site = siteData as SiteProfile;
export const about: AboutContent = aboutData;
export const skillGroups = skillsData as SkillGroup[];
export const timeline: TimelineEntry[] = timelineData;
