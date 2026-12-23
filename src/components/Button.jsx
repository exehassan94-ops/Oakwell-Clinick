/** Link styled as a button. Variants: primary (solid sage) and secondary (outlined). */
export function ButtonLink({ href, variant = "primary", children, className = "", ...rest }) {
  return (
    <a href={href} className={`btn btn--${variant} ${className}`.trim()} {...rest}>
      {children}
    </a>
  );
}
