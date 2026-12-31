export default function SiteMenu() {
  return (
    <nav className="menu" id="menu" aria-label="Main">
      <ol>
        <li>
          <a href="#divisions">Services</a>
        </li>
        <li>
          <a href="#work">Work</a>
        </li>
        <li>
          <a href="/collective">Collective</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#contact" className="y">
            Let's talk
          </a>
        </li>
      </ol>
      <aside>
        <a href="mailto:info@powerhanddesigns.com">info@powerhanddesigns.com</a>
      </aside>
    </nav>
  );
}
