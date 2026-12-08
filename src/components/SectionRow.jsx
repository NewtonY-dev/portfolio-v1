export function SectionRow({ title, children }) {
  return (
    <section className="sec">
      <h2 className="sec__label">{title}</h2>
      {children}
    </section>
  );
}
