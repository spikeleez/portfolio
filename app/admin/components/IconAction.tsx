import Icon, { type IconName } from "~/components/ui/Icon";

interface IconActionProps {
  icon: IconName;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  iconClassName?: string;
}

export default function IconAction({
  icon,
  label,
  onClick,
  disabled,
  iconClassName,
}: IconActionProps) {
  return (
    <button
      type="button"
      className="icon-btn"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
    >
      <Icon name={icon} size={20} className={iconClassName} />
    </button>
  );
}
