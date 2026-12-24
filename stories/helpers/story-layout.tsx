import type { ReactNode } from "react";

export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <div className="space-y-1">
        <h2 className="text-body-sm-semibold text-secondary">{title}</h2>
        {description ? <p className="max-w-2xl text-body-xs-regular text-tertiary">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function InlineGroup({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-3">{children}</div>;
}

export function Surface({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-lg border border-subtle bg-surface-1 p-4 ${className}`}>{children}</div>;
}
