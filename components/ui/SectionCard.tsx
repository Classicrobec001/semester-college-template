interface SectionCardProps {
  title: string;
  description: string;
}

export function SectionCard({ title, description }: SectionCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
      <p className="mt-3 text-slate-600 leading-7">{description}</p>
    </div>
  );
}
