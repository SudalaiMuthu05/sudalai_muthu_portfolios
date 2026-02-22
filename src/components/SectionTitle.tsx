interface Props {
  title: string;
  subtitle?: string;
}

const SectionTitle = ({ title, subtitle }: Props) => {
  return (
    <div className="mb-12 relative">
      {subtitle && (
        <p className="text-accent text-xs tracking-widest uppercase mb-2">
          {subtitle}
        </p>
      )}
      <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
        {title}
      </h2>
      <div className="absolute -left-4 top-0 w-1 h-full bg-accent/40 blur-sm"></div>
    </div>
  );
};

export default SectionTitle;