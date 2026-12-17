// The green title strip at the top of every inner page.
export default function PageBanner({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-brand-900 py-16 text-white">
      <div className="container-page">
        <h1 className="text-3xl font-bold md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-brand-100">{subtitle}</p>}
      </div>
    </section>
  );
}
