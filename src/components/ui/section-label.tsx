type SectionLabelProps = {
  index?: string;
  children: string;
  tone?: "light" | "dark";
};

export function SectionLabel({
  index,
  children,
  tone = "light",
}: SectionLabelProps) {
  const color = tone === "dark" ? "text-slate" : "text-ink-muted";
  const rule = tone === "dark" ? "border-line-dark" : "border-line";

  return (
    <div className={`eyebrow flex items-center gap-3 ${color}`}>
      {index && <span className="text-electric">{index}</span>}
      {index && <span aria-hidden="true" className={`h-px w-6 ${rule} border-t`} />}
      <span>{children}</span>
    </div>
  );
}
