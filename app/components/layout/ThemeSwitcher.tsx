import Icon from "~/components/ui/Icon";
import { useTheme } from "~/hooks/useTheme";
import { useMessages } from "~/lib/i18n/useLocale";

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  const { preferences } = useMessages();
  const label = theme === "dark" ? preferences.switchToLight : preferences.switchToDark;

  return (
    <button type="button" className="theme-switcher" aria-label={label} title={label} onClick={toggleTheme}>
      <Icon name="sun" size={16} />
      <Icon name="moon" size={16} />
    </button>
  );
}
