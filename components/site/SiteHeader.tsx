import { PowerhandLogo } from "@/components/icons";

export default function SiteHeader() {
  return (
    <header className="nav" id="nav">
      <a href="#top" className="logo" aria-label="Powerhand home">
        <PowerhandLogo />
        <sup>™</sup>
      </a>
      <div className="nav-links" id="navLinks">
        <a href="#divisions">Services</a>
        <a href="#work">Work</a>
        <a href="/collective">Collective</a>
      </div>
      <a href="#contact" className="talk">
        Let's talk
      </a>{" "}
      <button className="burger" id="burger" aria-expanded="false" aria-controls="menu">
        <span>Menu</span>
        <i />
      </button>
    </header>
  );
}
