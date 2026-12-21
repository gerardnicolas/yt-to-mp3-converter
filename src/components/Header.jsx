function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Tube2Audio home">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        </span>
        <span>Tube<span className="brand-accent">2</span>Audio</span>
      </a>
      <span className="header-note">
        <span className="header-note-dot" aria-hidden="true" />
        AUDIO, MADE SIMPLE
      </span>
    </header>
  );
}

export default Header;
