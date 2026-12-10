import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** handwritten style margin label: blue italic serif, like a note beside the text */
export function MarginLabel({
  children,
  number,
  className,
}: {
  children: ReactNode;
  number?: string;
  className?: string;
}) {
  return (
    <span className={cn("font-serif text-xl text-accent italic md:text-2xl", className)}>
      {number ? <span className="tabular mr-2 not-italic opacity-70">{number}</span> : null}
      {children}
    </span>
  );
}

/** highlighter pen over a key phrase */
export function Mark({ children }: { children: ReactNode }) {
  return (
    <mark className="bg-transparent bg-[linear-gradient(transparent_55%,var(--highlight)_55%)] [box-decoration-break:clone] px-0.5 text-fg [-webkit-box-decoration-break:clone]">
      {children}
    </mark>
  );
}

interface MarginSectionProps {
  label: string;
  number?: string;
  id: string;
  /** small note under the margin label, such as a link */
  note?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** text column with its heading in the left margin, the way lecture notes are annotated */
export function MarginSection({
  label,
  number,
  id,
  note,
  children,
  className,
}: MarginSectionProps) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "grid gap-6 border-t border-rule pt-8 md:grid-cols-12 md:gap-10 md:pt-10",
        className,
      )}
    >
      <div className="md:col-span-3">
        <div className="md:sticky md:top-24">
          <h2 id={id}>
            <MarginLabel number={number}>{label}</MarginLabel>
          </h2>
          {note ? <div className="mt-3 text-sm">{note}</div> : null}
        </div>
      </div>
      <div className="min-w-0 md:col-span-9">{children}</div>
    </section>
  );
}
