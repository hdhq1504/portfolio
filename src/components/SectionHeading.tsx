export default function SectionHeading({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h2 className="text-4xl leading-none font-semibold tracking-tight md:text-5xl">
      {children}
    </h2>
  );
}
