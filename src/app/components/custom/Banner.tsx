import { cn } from "@/src/lib/utils";
import { type LucideIcon } from "lucide-react";

type BannerProps = {
  icon: LucideIcon;
  title: string;
  label: string;
  className?: string;
};

export function Banner({
  icon: Icon,
  title = "Unknown Title",
  label = "Unknown Label",
  className,
}: Readonly<BannerProps>) {
  return (
    <div
      className={cn(
        "bg-primary-1/10 border-primary-1/20 text-primary-1 flex flex-col gap-1 rounded-md border px-4 py-2 text-xs",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <Icon className="h-3.5 w-3.5 shrink-0" />
        <span className={title ? "font-medium" : ""}>{title}</span>
      </div>
      <p>{label}</p>
    </div>
  );
}
