export const SectionTitle = ({ children, sub }) => (
  <div className="mb-8">
    <h2 className="border-l-4 border-primary pl-3 text-2xl font-bold">{children}</h2>
    {sub && <p className="mt-2 pl-4 text-sm text-muted-foreground">{sub}</p>}
  </div>
);
