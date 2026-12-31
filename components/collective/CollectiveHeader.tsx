export default function CollectiveHeader() {
  return (
    <header className="top" id="hd">
      <a className="id" href="#top" aria-label="Powerhand Collective, top of page">
        <svg className="mk" viewBox="14 3 72 90" aria-hidden="true">
          <circle cx="50" cy="16" r="11" />
          <rect x="16" y="36" width="68" height="13" rx="6.5" />
          <rect x="16" y="57" width="68" height="13" rx="6.5" />
          <rect className="g" x="16" y="78" width="68" height="13" rx="6.5" />
        </svg>
        <b>
          Powerhand<span>Collective</span>
        </b>
      </a>
      <nav aria-label="Main">
        <a href="#get">What you get</a>
        <a href="#how">How it works</a>
        <a href="#work">The work</a>
        <a className="home" href="/">
          Main site
        </a>
      </nav>
      <a className="btn" href="#apply">
        Join
      </a>
    </header>
  );
}
