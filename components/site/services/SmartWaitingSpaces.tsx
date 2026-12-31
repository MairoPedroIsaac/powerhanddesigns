export default function SmartWaitingSpaces() {
  return (
    <article
      className="case svc"
      data-case="svc-wait"
      data-topic="Smart Waiting Spaces™"
      data-bg="#0E1012"
      data-fg="#F4F4F2"
      data-acc="#F3B229"
    >
      <div className="case-head">
        <div>
          <span className="soon">Coming soon</span>
          <h2 className="big">
            Smart Waiting Spaces™<span className="serif">Wait better.</span>
          </h2>
        </div>
        <p>A solar-powered place to wait, with a screen for brands. Our first model is being built now.</p>
      </div>
      <figure className="cs-wide">
        <video
          src="/assets/sw-film.mp4"
          poster="/assets/sw-poster.webp"
          muted
          loop
          playsInline
          autoPlay
          preload="none"
          aria-label="Product film of the Powerhand Smart Waiting Space turning to show each side"
        />
      </figure>
      <div className="svc-sec">
        <h3>
          Product brief<b>One space, four jobs.</b>
        </h3>
        <div>
          <div className="svc-list">
            <div>
              <h4>Rest</h4>
              <p>Shaded seating at markets, malls, schools and busy streets.</p>
            </div>
            <div>
              <h4>Charge</h4>
              <p>A solar roof keeps phones charged.</p>
            </div>
            <div>
              <h4>Notice</h4>
              <p>A brand screen at eye level, where people stop.</p>
            </div>
            <div>
              <h4>Choose</h4>
              <p>Hosts and brands pick the place, message and moment.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="svc-sec">
        <h3>
          Prototype<b>The first model.</b>
        </h3>
        <div>
          <p className="svc-intro">Renders of the design we are making. It may change as we test it.</p>
          <div className="cs-grid" style={{ marginTop: "0" }}>
            <figure className="cap" style={{ gridColumn: "span 4", "--ar": "4/5" }}>
              <img
                src="/assets/sw-product.webp"
                alt="Studio render of the Smart Waiting Space: solar roof, wooden bench, charging post and brand screen"
                loading="lazy"
                style={{ objectPosition: "50% 50%" }}
              />
              <figcaption>Render · Studio</figcaption>
            </figure>
            <figure className="cap" style={{ gridColumn: "span 4", "--ar": "4/5" }}>
              <img
                src="/assets/sw-market.webp"
                alt="Render of the waiting space at a busy market, with people resting on the bench"
                loading="lazy"
                style={{ objectPosition: "50% 50%" }}
              />
              <figcaption>Render · Market</figcaption>
            </figure>
            <figure className="cap" style={{ gridColumn: "span 4", "--ar": "4/5" }}>
              <img
                src="/assets/sw-school.webp"
                alt="Render of the waiting space outside a school, with pupils and parents waiting"
                loading="lazy"
                style={{ objectPosition: "62% 50%" }}
              />
              <figcaption>Render · School</figcaption>
            </figure>
          </div>
        </div>
      </div>
      <div className="svc-sec">
        <h3>
          Pricing<b>Not yet.</b>
        </h3>
        <div>
          <p className="svc-intro">Announced with the first model. Early hosts and sponsors hear first.</p>
        </div>
      </div>
      <div className="svc-cta">
        <a className="go" href="#contact">
          Host or sponsor one →
        </a>
      </div>
    </article>
  );
}
