interface LegalSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function LegalSection({
  title,
  children,
  className = '',
}: LegalSectionProps) {
  return (
    <section className={`mb-8 ${className}`}>
      <h2 className="text-2xl font-serif font-bold text-ink mb-4 border-b border-line pb-3">
        {title}
      </h2>
      <div className="text-dim leading-relaxed space-y-4">
        {children}
      </div>
    </section>
  );
}