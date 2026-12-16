export default function PageHero({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto mb-8 max-w-3xl text-center">
      <h1 className="mb-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">{title}</h1>
      {children && <p className="text-stone-600">{children}</p>}
    </div>
  );
}
