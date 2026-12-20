// blocks/Section.jsx
const Section = ({ title, children, color }) => (
  <section className="mb-6">
    <h3
      className="text-xl font-semibold mb-3"
      style={{ color }}
    >
      {title}
    </h3>
    {children}
  </section>
);

export default Section;
