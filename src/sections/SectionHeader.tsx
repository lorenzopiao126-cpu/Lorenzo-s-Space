interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
}

export default function SectionHeader({ eyebrow, title, description, align = 'center' }: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl mb-16 ${alignClass}`}>
      <p className="text-amber-500 font-semibold text-sm tracking-widest uppercase mb-3">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">{title}</h2>
      {description && <p className="text-slate-500 text-lg">{description}</p>}
    </div>
  );
}
