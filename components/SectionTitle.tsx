// A small label plus a heading, used at the top of each section.
export default function SectionTitle({
  label,
  title,
  center = false,
}: {
  label: string;
  title: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
        {label}
      </p>
      <h2 className="mt-2 text-3xl font-bold text-brand-900 md:text-4xl">{title}</h2>
    </div>
  );
}
