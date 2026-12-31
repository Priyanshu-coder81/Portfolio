const SectionTitle = ({ eyebrow, title, children }) => (
  <div className="text-center mb-12">
    <h4 className="mb-2 text-lg font-Ovo">{eyebrow}</h4>
    <h2 className="text-4xl sm:text-5xl font-Ovo">{title}</h2>
    {children && <p className="max-w-2xl mx-auto mt-5 font-Ovo">{children}</p>}
  </div>
);

export default SectionTitle;
