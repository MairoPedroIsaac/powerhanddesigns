export default function PrintsFabLab() {
  return (
    <article
      className="case svc"
      data-case="svc-fab"
      data-topic={"print & fabrication"}
      data-bg="#F3B229"
      data-fg="#0E1012"
      data-acc="#0E1012"
    >
      <div className="case-head">
        <h2 className="big">
          Prints &amp; Fab Lab<span className="serif">Impossible to miss.</span>
        </h2>
        <p>Designed and made under one roof, so what you approve on screen is what stands in the room.</p>
      </div>
      <div className="cs-grid" style={{ marginTop: "0" }}>
        <figure className="cap" style={{ gridColumn: "span 6", "--ar": "4/5" }}>
          <img
            src="/assets/booth.webp"
            alt="A finished black and yellow trade booth at an exhibition, with an installer fitting the last light"
            loading="lazy"
            style={{ objectPosition: "50% 50%" }}
          />
          <figcaption>Trade booth, final fit</figcaption>
        </figure>
        <div style={{ gridColumn: "span 6", alignSelf: "center" }}>
          <div className="svc-list">
            <div>
              <h4>Large format</h4>
              <p>Banners, billboards, backdrops and walls.</p>
            </div>
            <div>
              <h4>CNC &amp; metal</h4>
              <p>Letters, logos and stands in wood, acrylic and metal.</p>
            </div>
            <div>
              <h4>Booths &amp; installations</h4>
              <p>Exhibitions, store fronts and events.</p>
            </div>
            <div>
              <h4>Signage</h4>
              <p>Shop signs, lightboxes and wayfinding.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="svc-sec">
        <h3>
          How it works<b>From drawing to install.</b>
        </h3>
        <div>
          <ol className="svc-steps">
            <li>
              <b>Brief</b>What, where and when.
            </li>
            <li>
              <b>Design</b>Drawn to scale, shown in place.
            </li>
            <li>
              <b>Make</b>Printed, cut and built in the lab.
            </li>
            <li>
              <b>Install</b>Delivered, fitted and taken down.
            </li>
          </ol>
        </div>
      </div>
      <div className="svc-sec">
        <h3>
          Pricing<b>Priced per build.</b>
        </h3>
        <div>
          <p className="svc-intro">
            Starting prices in US dollars. Send the size, place and date, and you get an itemised, fixed
            quote.
          </p>
          <div className="svc-price">
            <div>
              <span className="tag">Banners and graphics</span>
              <h4>Prints</h4>
              <p className="amt">
                From<b>$80</b>
              </p>
              <ul>
                <li>Large-format printing</li>
                <li>Finishing and mounting</li>
                <li>Delivery</li>
              </ul>
              <a className="pick" href="#contact" data-pick="Prints" aria-label="Choose Prints">
                Choose →
              </a>
            </div>
            <div className="hot">
              <span className="tag">Exhibitions and events</span>
              <h4>Booth</h4>
              <p className="amt">
                From<b>$2,500</b>
              </p>
              <ul>
                <li>Design to scale</li>
                <li>Build and graphics</li>
                <li>Install and take-down</li>
              </ul>
              <a className="pick" href="#contact" data-pick="Booth" aria-label="Choose Booth">
                Choose →
              </a>
            </div>
            <div>
              <span className="tag">Shops and buildings</span>
              <h4>Signage</h4>
              <p className="amt">
                From<b>$350</b>
              </p>
              <ul>
                <li>Design and making</li>
                <li>Lighting if needed</li>
                <li>Fitting on site</li>
              </ul>
              <a className="pick" href="#contact" data-pick="Signage" aria-label="Choose Signage">
                Choose →
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="svc-cta">
        <a className="go" href="#contact">
          Get a quote →
        </a>
      </div>
    </article>
  );
}
