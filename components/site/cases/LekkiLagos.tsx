export default function LekkiLagos() {
  return (
    <article className="case" data-case="lekki" data-bg="#FFC700" data-fg="#1E1E1E" data-acc="#1E1E1E">
      <div className="case-head">
        <h2 className="big">
          LekkiLagos.ng<span className="serif">Live the pulse.</span>
        </h2>
        <p>
          A local platform for Lekki, Lagos. It had to belong beside its sister brand, Gwarimpa.ng, and still
          sound like its own city.
        </p>
      </div>
      <figure className="cs-wide">
        <img
          src="/assets/ll-kit.webp"
          alt="LekkiLagos stationery in yellow, white and charcoal"
          loading="lazy"
        />
      </figure>
      <div className="cs-why">
        <div>
          <h3>Why people remember it</h3>
          <p>Two letter Ls held inside a location pin. The mark says the name and the purpose together.</p>
        </div>
        <div>
          <h3>Why people choose it</h3>
          <p>
            Lagos is loud, so the brand brings order: yellow to be seen, charcoal to keep it clear, and an
            invitation to “Live the pulse”.
          </p>
        </div>
      </div>
      <div className="cs-grid">
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/ll-phone.jpg"
            alt="LekkiLagos app with a map, held on a Lagos street"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/ll-idea.webp"
            alt="Diagram of the mark: a location pin holding two letter Ls"
            loading="lazy"
            style={{ objectFit: "contain", background: "#fff" }}
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/ll-tee.jpg"
            alt="Yellow LekkiLagos T-shirt printed Live the pulse"
            loading="lazy"
            style={{ objectPosition: "50% 70%" }}
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img src="/assets/ll-logo.webp" alt="LekkiLagos.ng logo in yellow on charcoal" loading="lazy" />
        </figure>
      </div>
    </article>
  );
}
