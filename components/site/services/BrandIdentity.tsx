export default function BrandIdentity() {
  return (
    <article
      className="case svc"
      data-case="svc-brand"
      data-topic="a new brand"
      data-bg="#0E1012"
      data-fg="#F4F4F2"
      data-acc="#F3B229"
    >
      <div className="case-head">
        <h2 className="big">
          Brand Identity<span className="serif">Be the clear pick.</span>
        </h2>
        <p>We find the reason people should choose you, then make it impossible to miss.</p>
      </div>
      <figure className="cs-wide">
        <img
          src="/assets/ll-kit.webp"
          alt="LekkiLagos.ng brand kit: stationery, cards and merchandise in yellow, white and charcoal"
          loading="lazy"
        />
      </figure>
      <div className="svc-sec">
        <h3>
          What we do<b>Four parts, one brand.</b>
        </h3>
        <div>
          <div className="svc-list">
            <div>
              <h4>Strategy</h4>
              <p>Who you are for, and why they should pick you.</p>
            </div>
            <div>
              <h4>Identity</h4>
              <p>Logo, colour, type and a guide your team will use.</p>
            </div>
            <div>
              <h4>Campaigns</h4>
              <p>Social, posters, launches and events.</p>
            </div>
            <div>
              <h4>Story</h4>
              <p>Name, voice and message.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="svc-sec">
        <h3>
          How it works<b>From brief to launch.</b>
        </h3>
        <div>
          <ol className="svc-steps">
            <li>
              <b>Listen</b>Your business, customers and rivals.
            </li>
            <li>
              <b>Position</b>One idea that makes you the obvious choice.
            </li>
            <li>
              <b>Design</b>Shown in real use before you sign off.
            </li>
            <li>
              <b>Launch</b>Files, guide and a plan for day one.
            </li>
          </ol>
        </div>
      </div>
      <div className="svc-sec">
        <h3>
          Packages<b>Pick your starting point.</b>
        </h3>
        <div>
          <p className="svc-intro">
            Starting prices in US dollars. You get a fixed quote after a free first call.
          </p>
          <div className="svc-price">
            <div>
              <span className="tag">For new businesses</span>
              <h4>Essentials</h4>
              <p className="amt">
                From<b>$900</b>
              </p>
              <ul>
                <li>Logo and mark</li>
                <li>Colour and type</li>
                <li>One-page brand guide</li>
                <li>Core files for print and screen</li>
              </ul>
              <a className="pick" href="#contact" data-pick="Essentials" aria-label="Choose Essentials">
                Choose →
              </a>
            </div>
            <div className="hot">
              <span className="tag">Recommended</span>
              <h4>Full identity</h4>
              <p className="amt">
                From<b>$2,400</b>
              </p>
              <ul>
                <li>Brand strategy and positioning</li>
                <li>Complete identity system</li>
                <li>Brand guidelines</li>
                <li>Stationery, signage and social templates</li>
              </ul>
              <a className="pick" href="#contact" data-pick="Full identity" aria-label="Choose Full identity">
                Choose →
              </a>
            </div>
            <div>
              <span className="tag">For a big entrance</span>
              <h4>Brand + launch</h4>
              <p className="amt">
                From<b>$4,800</b>
              </p>
              <ul>
                <li>Everything in Full identity</li>
                <li>Launch campaign</li>
                <li>Social media and posters</li>
                <li>Event or exhibition graphics</li>
              </ul>
              <a
                className="pick"
                href="#contact"
                data-pick="Brand + launch"
                aria-label="Choose Brand + launch"
              >
                Choose →
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="svc-cta">
        <a className="go" href="#contact">
          Start a brand project →
        </a>
        <a href="#work">See the portfolio</a>
      </div>
    </article>
  );
}
