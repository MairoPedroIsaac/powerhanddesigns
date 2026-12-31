export default function Gwarimpa() {
  return (
    <article className="case" data-case="gwarimpa" data-bg="#E31F3C" data-fg="#FFFFFF" data-acc="#FFFFFF">
      <div className="case-head">
        <h2 className="big">
          Gwarimpa.ng<span className="serif">Get seen!</span>
        </h2>
        <p>
          The first of the two neighbourhood platforms, and the one that set the rule: an initial that is also
          a place on the map.
        </p>
      </div>
      <figure className="cs-wide">
        <img src="/assets/gw-cards.webp" alt="Gwarimpa.ng business cards in white and red" loading="lazy" />
      </figure>
      <div className="cs-why">
        <div>
          <h3>Why people remember it</h3>
          <p>
            A G that turns into a map pin. One colour and one shape, strong enough to work alone on a street
            sign.
          </p>
        </div>
        <div>
          <h3>Why people choose it</h3>
          <p>
            It leads with what the visitor gets. “Get seen!” is the benefit in two words, followed by where to
            go.
          </p>
        </div>
      </div>
      <div className="cs-grid">
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/gw-sign.jpg"
            alt="Round red Gwarimpa.ng sign projecting from a wall"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img src="/assets/gw-poster.webp" alt="Framed Gwarimpa.ng poster: Get seen!" loading="lazy" />
        </figure>
      </div>
    </article>
  );
}
