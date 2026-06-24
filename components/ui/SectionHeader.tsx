interface SectionHeaderProps {
  title: string;
  description: string;
}

export function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold text-slate-950">{title}</h1>
      <p className="max-w-3xl text-slate-600 leading-8">{description}</p>
    </div>
  );
}
