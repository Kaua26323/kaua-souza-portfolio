import { cn } from "@/lib/utils";

interface SectionEyebrowProps {
  label: string;
  withRule?: boolean;
  className?: string;
}

export function SectionEyebrow({
  label,
  withRule = true,
  className,
}: SectionEyebrowProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {withRule && (
        <span
          aria-hidden="true"
          className="h-[2px] w-7 shrink-0 bg-[var(--accent-primary)]"
        />
      )}
      <span className="meta-label text-[var(--accent-primary)]">{label}</span>
    </div>
  );
}
