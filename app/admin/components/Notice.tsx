import type { ReactNode } from "react";
import Icon, { type IconName } from "~/components/ui/Icon";

interface NoticeProps {
  tone: "info" | "success" | "error";
  children: ReactNode;
}

const tones: Record<NoticeProps["tone"], { icon: IconName; border: string }> = {
  info: { icon: "released", border: "border-ink-faint" },
  success: { icon: "check", border: "border-ink" },
  error: { icon: "close", border: "border-danger" },
};

export default function Notice({ tone, children }: NoticeProps) {
  const { icon, border } = tones[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`flex items-start gap-3 rounded-control border bg-surface p-4 ${border}`}
    >
      <Icon name={icon} size={20} className="mt-1" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
