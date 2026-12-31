export default function Moments() {
  return (
    <section className="mom">
      <h2 className="w">
        We came. We learned. <em>We built.</em>
      </h2>
      <div className="flow" style={{ "--cols": "12" }}>
        <div className="flow-track">
          <figure style={{ gridColumn: "1/span 2", gridRow: "1/span 2" }}>
            <img
              src="/assets/chunt.jpg"
              alt="Apprentices celebrating with certificates at the Hunters Showcase"
              style={{ objectPosition: "50% 45%" }}
            />
            <figcaption>Hunters Showcase</figcaption>
          </figure>
          <figure style={{ gridColumn: "3/span 3", gridRow: "1/span 1" }}>
            <img
              src="/assets/ccohort.webp"
              alt="Powerhand Collective members at the Collective showcase"
              style={{ objectPosition: "50% 40%" }}
            />
            <figcaption>The Collective</figcaption>
          </figure>
          <figure className="ft ft-y" style={{ gridColumn: "3/span 1", gridRow: "2/span 1" }}>
            <p>
              We came.
              <br />
              We learned.
              <br />
              <b>We built.</b>
            </p>
          </figure>
          <figure style={{ gridColumn: "4/span 2", gridRow: "2/span 1" }}>
            <img
              src="/assets/cgrads.jpg"
              alt="Cohort 1 graduates holding their certificates"
              style={{ objectPosition: "50% 45%" }}
            />
            <figcaption>Cohort 1 graduates</figcaption>
          </figure>
          <figure style={{ gridColumn: "6/span 2", gridRow: "1/span 2" }}>
            <img
              src="/assets/cduo.jpg"
              alt="Two graduates pointing proudly at their certificates of completion"
              style={{ objectPosition: "50% 40%" }}
            />
            <figcaption>We built</figcaption>
          </figure>
          <figure className="ft ft-k" style={{ gridColumn: "8/span 1", gridRow: "1/span 1" }}>
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="16" r="11" fill="#F9C14D" />
              <rect x="16" y="36" width="68" height="13" rx="6.5" fill="#fff" />
              <rect x="16" y="57" width="68" height="13" rx="6.5" fill="#fff" />
              <rect x="16" y="78" width="68" height="13" rx="6.5" fill="#7A7A7A" />
            </svg>
            <p>More than a portfolio.</p>
          </figure>
          <figure style={{ gridColumn: "9/span 2", gridRow: "1/span 1" }}>
            <img
              src="/assets/ccert.webp"
              alt="A graduate receiving her certificate of completion"
              style={{ objectPosition: "50% 30%" }}
            />
            <figcaption>Certificate day</figcaption>
          </figure>
          <figure style={{ gridColumn: "8/span 2", gridRow: "2/span 1" }}>
            <img src="/assets/ccohort.webp" alt="" style={{ objectPosition: "85% 45%" }} />
          </figure>
          <a className="ft ft-you" href="#apply" style={{ gridColumn: "10/span 1", gridRow: "2/span 1" }}>
            <span>+</span>
            <p>
              Your seat.
              <br />
              <b>Cohort 2 →</b>
            </p>
          </a>
          <figure style={{ gridColumn: "11/span 2", gridRow: "1/span 2" }}>
            <img
              src="/assets/cfri.jpg"
              alt="Collective members laughing over a card game at a Collective Fridays meetup in a Kigali park"
              style={{ objectPosition: "55% 50%" }}
            />
            <figcaption>Collective Fridays</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
