export default function Section({ eyebrow, title, children, action }) {
  return <section className="section">
    <div className="section-heading">
      <div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h2>{title}</h2></div>
      {action}
    </div>
    {children}
  </section>;
}