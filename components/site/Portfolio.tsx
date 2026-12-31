export default function Portfolio() {
  return (
    <section className="folio" id="work">
      <div className="f-bg" aria-hidden="true">
        <img
          alt=""
          id="fBgA"
          src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
        />
        <img
          alt=""
          id="fBgB"
          src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
        />
      </div>
      <div className="wrap folio-grid">
        <div className="f-info">
          <h2 className="big">
            Made
            <br />
            <span className="serif">obvious.</span>
          </h2>
          <div className="f-meta" aria-live="polite">
            <span className="f-count mono">
              <b id="fNum">01</b> / <span id="fTot">08</span>
            </span>{" "}
            <span className="f-div mono" id="fDiv" />
            <h3 id="fTitle" />
            <p id="fLine" />
          </div>
          <div className="f-ctrl">
            <button className="f-btn" id="fPrev" aria-label="Previous project">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M19 12H5m6-6-6 6 6 6" />
              </svg>
            </button>{" "}
            <button className="f-btn" id="fNext" aria-label="Next project">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>{" "}
            <button type="button" className="mono f-hint f-case" id="fCase">
              Read the <span id="fCaseName">Supellex</span> case ↗
            </button>
          </div>
        </div>
        <div className="f-side">
          <div className="deck" id="deck">
            <figure
              className="fcard"
              data-case="supellex"
              data-bg="#6E0A0D"
              data-fg="#FCEFDD"
              data-acc="#F6AF02"
              data-div="Brand identity · Furniture, Kigali"
              data-title="Supellex"
              data-line="A stacked-plank S that makes buying furniture feel certain."
            >
              <img
                loading="lazy"
                src="/assets/sx-label.jpg"
                alt="Woven Supellex label stitched into a linen and oak chair"
              />
              <figcaption>
                <span className="chip">Open case ↗</span>
                <span className="mono">01</span>
              </figcaption>
            </figure>
            <figure
              className="fcard"
              data-case="vantage"
              data-bg="#1D3FBF"
              data-fg="#F5F5F3"
              data-acc="#F5F5F3"
              data-div="Brand identity · Real estate"
              data-title="Vantage"
              data-line="Kigali is a city of hills, and every hill has its view. Vantage helps people find theirs."
            >
              <img
                loading="lazy"
                src="/assets/vt-bill.jpg"
                alt="Vantage Properties billboard reading Find your vantage, above Kigali hills at sunset"
              />
              <figcaption>
                <span className="chip">Open case ↗</span>
                <span className="mono">02</span>
              </figcaption>
            </figure>
            <figure
              className="fcard"
              data-case="nardopay"
              data-bg="#1C2437"
              data-fg="#F5F6F7"
              data-acc="#7CD4D6"
              data-div="Brand identity · Payments"
              data-title="NardoPay"
              data-line="Two people, one payment: getting paid from a phone, said like a text to a friend."
            >
              <img
                loading="lazy"
                src="/assets/np-cover.webp"
                alt="NardoPay campaign: a young woman holds out a phone showing her balance beside the word paid on a white background"
                style={{ objectPosition: "80% 50%" }}
              />
              <figcaption>
                <span className="chip">Open case ↗</span>
                <span className="mono">03</span>
              </figcaption>
            </figure>
            <figure
              className="fcard"
              data-case="cubicle"
              data-bg="#6EDB44"
              data-fg="#141414"
              data-acc="#141414"
              data-div="Identity · Opportunities for young Africans"
              data-title="The Cubicle Africa"
              data-line="A keyhole that opens for young Africans."
            >
              <img
                loading="lazy"
                src="/assets/cb-poster.webp"
                alt="Green Cubicle Africa poster: a smiling young woman framed by the white keyhole mark"
                style={{ objectPosition: "50% 30%" }}
              />
              <figcaption>
                <span className="chip">Open case ↗</span>
                <span className="mono">04</span>
              </figcaption>
            </figure>
            <figure
              className="fcard"
              data-case="growing"
              data-bg="#432763"
              data-fg="#FAF9F6"
              data-acc="#FFDF89"
              data-div="Brand identity · Early-years education"
              data-title="Growing Minds"
              data-line="A brand that delights a child and reassures a parent in one glance."
            >
              <img
                loading="lazy"
                src="/assets/gm-booth.webp"
                alt="Growing Minds exhibition stand: Every child has the power to grow"
              />
              <figcaption>
                <span className="chip">Open case ↗</span>
                <span className="mono">05</span>
              </figcaption>
            </figure>
            <figure
              className="fcard"
              data-case="lekki"
              data-bg="#FFC700"
              data-fg="#1E1E1E"
              data-acc="#1E1E1E"
              data-div="Brand identity · Neighbourhood platform"
              data-title="LekkiLagos.ng"
              data-line="Two letter Ls held inside a location pin."
            >
              <img loading="lazy" src="/assets/ll-kit.webp" alt="LekkiLagos stationery in yellow, white and charcoal" />
              <figcaption>
                <span className="chip">Open case ↗</span>
                <span className="mono">06</span>
              </figcaption>
            </figure>
            <figure
              className="fcard"
              data-case="gwarimpa"
              data-bg="#E31F3C"
              data-fg="#FFFFFF"
              data-acc="#FFFFFF"
              data-div="Brand identity · Neighbourhood platform"
              data-title="Gwarimpa.ng"
              data-line="A G that turns into a map pin. Get seen!"
            >
              <img
                loading="lazy"
                src="/assets/gw-sign.jpg"
                alt="Round red Gwarimpa.ng sign projecting from a wall"
                style={{ objectPosition: "50% 40%" }}
              />
              <figcaption>
                <span className="chip">Open case ↗</span>
                <span className="mono">07</span>
              </figcaption>
            </figure>
            <figure
              className="fcard"
              data-case="nome"
              data-bg="#0A0A0A"
              data-fg="#FFFFFF"
              data-acc="#E01E26"
              data-div="Identity · Video production"
              data-title="Nome"
              data-line="A video production identity. No bad shots."
            >
              <img
                loading="lazy"
                src="/assets/nm-shirt.webp"
                alt="Camera operator wearing a black Nome T-shirt"
                style={{ objectPosition: "50% 30%" }}
              />
              <figcaption>
                <span className="chip">Open case ↗</span>
                <span className="mono">08</span>
              </figcaption>
            </figure>
            <figure
              className="fcard"
              data-case="bella"
              data-bg="#0E4D27"
              data-fg="#FFFFFF"
              data-acc="#FF5A5F"
              data-div="Signage · Packaging"
              data-title="Bella Inc"
              data-line="A roadside sign for a Rwandan rose grower, readable at driving speed."
            >
              <img
                loading="lazy"
                src="/assets/bella-sign.jpg"
                alt="Bella Inc Ltd roadside sign with a red flower mark, beside a tree-lined road"
                style={{ objectPosition: "35% 50%" }}
              />
              <figcaption>
                <span className="chip">Open case ↗</span>
                <span className="mono">09</span>
              </figcaption>
            </figure>
          </div>
          <div className="f-list" id="fList" aria-label="All projects" />
        </div>
      </div>
    </section>
  );
}
