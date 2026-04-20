import { cn } from "@/lib/cn";

type GradmintLogoProps = {
  className?: string;
  title?: string;
};

export function GradmintLogo({ className, title = "GRADMINT" }: GradmintLogoProps) {
  return (
    <img
      src="/GRADMINT logo.png"
      alt={title}
      draggable={false}
      className={cn(
        "gradmint-logo h-10 w-10 shrink-0 select-none object-contain",
        className,
      )}
    />
  );
}

