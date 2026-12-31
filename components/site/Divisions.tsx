import { ArrowUpRight } from "@/components/icons";

export default function Divisions() {
  return (
    <section className="divs" id="divisions">
      <div className="wrap">
        <div className="divs-head">
          <div>
            <h2 className="big reveal">
              Four ways to{" "}
              <br />
              become obvious.
            </h2>
          </div>
        </div>
        <div className="rows">
          <div
            className="row reveal"
            tabIndex={0}
            role="button"
            data-open="svc-brand"
            aria-label="Read more about Brand Identity"
          >
            <span className="rn">01</span>
            <span className="rt">Brand Identity</span>
            <span className="rd">From $900</span>
            <span className="ra">
              <ArrowUpRight />
            </span>
            <span className="rl">
              Strategy, identity and launch. <b>From $900</b>
            </span>
            <img className="ri" src="/assets/ll-kit.webp" alt="" style={{ objectPosition: "50% 50%" }} />
          </div>
          <div
            className="row reveal"
            tabIndex={0}
            role="button"
            data-open="svc-fab"
            aria-label={"Read more about Prints & Fab Lab"}
          >
            <span className="rn">02</span>
            <span className="rt">Prints &amp; Fab Lab</span>
            <span className="rd">From $80</span>
            <span className="ra">
              <ArrowUpRight />
            </span>
            <span className="rl">
              Booths, signs and large prints. <b>From $80</b>
            </span>
            <img className="ri" src="/assets/booth.webp" alt="" style={{ objectPosition: "50% 45%" }} />
          </div>
          <div
            className="row reveal"
            tabIndex={0}
            role="button"
            data-open="svc-wait"
            aria-label="Read more about Smart Waiting Spaces"
          >
            <span className="rn">03</span>
            <span className="rt">
              Smart Waiting Spaces™ <span className="soon">Coming soon</span>
            </span>
            <span className="rd">See the prototype</span>
            <span className="ra">
              <ArrowUpRight />
            </span>
            <span className="rl">
              Solar shelters with a brand screen. <b>See the prototype</b>
            </span>
            <img className="ri" src="/assets/sw-poster.webp" alt="" style={{ objectPosition: "50% 55%" }} />
          </div>
          <div
            className="row reveal"
            tabIndex={0}
            role="link"
            data-page="/collective"
            aria-label="Visit the Collective"
          >
            <span className="rn">04</span>
            <span className="rt">Collective</span>
            <span className="rd">Join a cohort</span>
            <span className="ra">
              <ArrowUpRight />
            </span>
            <span className="rl">
              Real briefs, with mentors beside you. <b>Join a cohort</b>
            </span>
            <img className="ri" src="/assets/chunt.jpg" alt="" style={{ objectPosition: "50% 45%" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
