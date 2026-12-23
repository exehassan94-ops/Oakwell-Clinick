export function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Oakwell Clinic, back to top">
      <svg className="logo__mark" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="4" />
        <path d="M16 7c-5 3-7.5 7-7.5 11.5A7.5 7.5 0 0 0 16 26a7.5 7.5 0 0 0 7.5-7.5C23.5 14 21 10 16 7Zm0 4v15" />
      </svg>
      <span className="logo__word">Oakwell <span>Clinic</span></span>
    </a>
  );
}
