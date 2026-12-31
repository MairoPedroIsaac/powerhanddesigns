export default function Supellex() {
  return (
    <article className="case" data-case="supellex" data-bg="#6E0A0D" data-fg="#FCEFDD" data-acc="#F6AF02">
      <div className="case-head">
        <h2 className="big">
          Supellex<span className="serif">Furnish with confidence.</span>
        </h2>
        <p>
          A made-to-order furniture business in Kigali, selling mostly through WhatsApp. We heard from 25
          people before drawing anything: 16 buyers, 4 makers and 5 customers. The problem was trust.
        </p>
      </div>
      <figure className="cs-wide">
        <img
          src="/assets/sx-board.jpg"
          alt="Supellex billboard on a sunlit wall: Build your space"
          loading="lazy"
        />
      </figure>
      <div className="cs-why">
        <div>
          <h3>Why people remember it</h3>
          <p>
            Supellex is Latin for furniture. The mark stacks three planks of timber into an S, so the name,
            the material and the letter become one shape.
          </p>
        </div>
        <div>
          <h3>Why people choose it</h3>
          <p>
            The promise is “Furnish with confidence”. In the survey, 56% said clear prices and quotations help
            them trust a seller, so every advert is built to make ordering clear.
          </p>
        </div>
      </div>
      <div className="cs-grid">
        <figure style={{ gridColumn: "span 7" }}>
          <img
            src="/assets/sx-logo.jpg"
            alt="Supellex logo embossed in red, yellow and cream on dark fabric"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 5" }}>
          <img
            src="/assets/sx-cap.jpg"
            alt="Red Supellex cap and charcoal work shirt seen from behind"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 3" }}>
          <img src="/assets/sx-ad.webp" alt="Supellex advert: Own your space, RWF 100,000" loading="lazy" />
        </figure>
        <figure style={{ gridColumn: "span 3" }}>
          <img src="/assets/sx-tote.jpg" alt="Person carrying a Supellex tote bag" loading="lazy" />
        </figure>
        <figure style={{ gridColumn: "span 3" }}>
          <img src="/assets/sx-tape.jpg" alt="Delivery box sealed with red Supellex tape" loading="lazy" />
        </figure>
        <figure style={{ gridColumn: "span 3" }}>
          <img
            src="/assets/sx-card.jpg"
            alt="Supellex business card resting on an upholstered chair"
            loading="lazy"
          />
        </figure>
      </div>
      <p className="cs-note mono">
        2026 · Directed by Augustine Moses, Powerhand Designs · Research and design by The Hunt, Cohort 1 of
        Powerhand Collective · The buyer survey is directional
      </p>
    </article>
  );
}
