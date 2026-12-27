import type { IconName } from "~/components/ui/Icon";

export interface NavigationItem {
  label: string;
  to: string;
  icon: IconName;
}

export const navigation: NavigationItem[] = [
  { label: "Projects", to: "/projects", icon: "grid" },
  { label: "About", to: "/#about", icon: "user" },
  { label: "Skills", to: "/#skills", icon: "tools" },
  { label: "Journey", to: "/#journey", icon: "blueprint" },
  { label: "Contact", to: "/#contact", icon: "email" },
];
