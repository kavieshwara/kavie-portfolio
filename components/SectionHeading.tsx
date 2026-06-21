import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: Props) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      <span className="eyebrow">
        <span className="h-px w-6 bg-gradient-to-r from-cyan to-violet" />
        {eyebrow}
      </span>
      <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">
          {description}
        </p>
      )}
    </Reveal>
  );
}
