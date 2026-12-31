export default function Vantage() {
  return (
    <article className="case" data-case="vantage" data-bg="#1D3FBF" data-fg="#F5F5F3" data-acc="#F5F5F3">
      <div className="case-head">
        <h2 className="big">
          Vantage<span className="serif">Find your vantage.</span>
        </h2>
        <p>
          A property brand for Kigali. Kigali is a city of hills, and every hill has its view. Vantage
          Properties helps people find theirs, privately, precisely and with the facts checked.
        </p>
      </div>
      <figure className="cs-wide">
        <img
          src="/assets/vt-cover.jpg"
          alt="A glass-walled living room looking out over misty Kigali hills, cut by the black Vantage sightline"
          loading="lazy"
        />
      </figure>
      <div className="cs-why">
        <div>
          <h3>Why people remember it</h3>
          <p>
            The mark is a blade, a wedge and the view between them. That one angle, the sightline, runs
            through everything: photos are cut along it, and the pattern repeats it like the terraces on
            Kigali’s hills.
          </p>
        </div>
        <div>
          <h3>Why people choose it</h3>
          <p>
            It lets the facts persuade: “Four bedrooms. One clear view.”, never “Dream home of your
            fantasies!!!”. Black and off-white lead, and each accent has one job: cobalt for Vantage, green
            for available, oxblood for new.
          </p>
        </div>
      </div>
      <div className="cs-grid">
        <figure style={{ gridColumn: "span 12", aspectRatio: "1800/640", background: "#F5F5F3" }}>
          <img
            src="/assets/vt-logo.webp"
            alt="The Vantage Properties logo in black on off-white"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 12", aspectRatio: "1800/607" }}>
          <img
            src="/assets/vt-pattern.webp"
            alt="The black and white Vantage pattern made from the two shapes of the mark"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 12", aspectRatio: "1800/863" }}>
          <img
            src="/assets/vt-banners.jpg"
            alt="Street banners in green, cobalt and oxblood: Homes to rent, Find your vantage, New homes"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img src="/assets/vt-office.jpg" alt="The Vantage Kigali office front at dusk" loading="lazy" />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/vt-sale.webp"
            alt="A green Vantage For sale board on a stone wall"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 12", aspectRatio: "1800/863" }}>
          <img
            src="/assets/vt-hoard.webp"
            alt="Oxblood site hoarding: New homes in Kimihurura"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/vt-desk.webp"
            alt="A calm reception: off-white logo on a green wall and the pattern cut into the desk"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/vt-car.jpg"
            alt="A white car with a black Vantage logo on the door"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/vt-brochure.webp"
            alt="Three brochures by colour: Homes to rent, New homes, Selling with us"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/vt-web.webp"
            alt="The Vantage website: Find your vantage, with a Search homes button"
            loading="lazy"
          />
        </figure>
      </div>
      <p className="cs-note mono">
        Client work · Vantage Properties brand guide · Kigali · Powerhand Designs · Mock-ups: listings, names
        and numbers are samples
      </p>
    </article>
  );
}
