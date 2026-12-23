/** Eyebrow label, heading and optional lead paragraph shared by most sections. */
export function SectionIntro({ id, label, title, children, className = "" }) {
  return (
    <div className={`section-intro ${className}`.trim()} data-reveal>
      <p className="eyebrow">{label}</p>
      <h2 id={id}>{title}</h2>
      {children && <div className="section-intro__lead">{children}</div>}
    </div>
  );
}
