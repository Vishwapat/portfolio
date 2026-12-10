import type { ReactNode } from "react";
import { MarginLabel } from "./notes";

interface PageIntroProps {
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}

/** top of every inner page: margin label beside a large title and lede */
export function PageIntro({ label, title, lede, children }: PageIntroProps) {
  return (
    <header className="grid gap-4 pt-10 pb-14 md:grid-cols-12 md:gap-10 md:pt-24 md:pb-20">
      <div className="rise md:col-span-3 md:pt-4">
        <MarginLabel>{label}</MarginLabel>
      </div>
      <div className="md:col-span-9">
        <h1
          className="rise max-w-[20ch] font-serif text-title text-balance"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          {title}
        </h1>
        {lede ? (
          <p
            className="rise mt-6 max-w-[60ch] text-lg leading-relaxed text-pretty text-fg-soft md:text-xl"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {lede}
          </p>
        ) : null}
        {children}
      </div>
    </header>
  );
}
