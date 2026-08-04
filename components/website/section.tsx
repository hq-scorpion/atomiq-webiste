export default function Section({
  children,
  className = "flex flex-col md:flex-row gap-12 items-center justify-center",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`relative w-full px-6 md:px-12 py-16 md:py-24 lg:py-28  border-b border-border/10 ${className}`}
    >
      {children}
    </section>
  );
}
