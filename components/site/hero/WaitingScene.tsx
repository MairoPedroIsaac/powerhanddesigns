import { ArrowRight } from "@/components/icons";

export default function WaitingScene() {
  return (
    <div className="scene s3" data-theme="light">
      <div className="copy">
        <span className="lbl mono rise" style={{ "--d": ".1s" }}>
          Smart Waiting Spaces™ · Coming soon
        </span>
        <h1 className="mega">
          <span className="ln">
            <span>Wait</span>
          </span>
          <span className="ln">
            <span>
              better
              <span className="arr">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M6 18 18 6M8 6h10v10" />
                </svg>
              </span>
            </span>
          </span>
        </h1>
        <div className="route rise" style={{ "--d": ".4s" }}>
          <span className="bus" />
          <div className="stops">
            <span className="stop">
              <i />
              Rest
            </span>
            <span className="stop">
              <i />
              Charge
            </span>
            <span className="stop">
              <i />
              Notice
            </span>
            <span className="stop">
              <i />
              Choose
            </span>
          </div>
        </div>
        <div className="sub rise" style={{ "--d": ".55s" }}>
          <p>Solar shelters with a screen for brands.</p>
          <a href="#divisions" data-go="svc-wait" className="cta">
            See the prototype{" "}
            <b>
              <ArrowRight />
            </b>
          </a>
        </div>
      </div>
      <div className="vis">
        <div className="panel prod">
          <img
            src="/assets/sw-poster.webp"
            alt="Product film of the Powerhand Smart Waiting Space: a steel and glass shelter with a solar roof, oak bench, charging point and a glowing brand screen"
          />
          <video src="/assets/sw-film.mp4" muted loop playsInline preload="auto" aria-hidden="true" />
        </div>
        <div className="board">
          ☀ SOLAR ▸ <b>ON</b>
          <br />
          NOW SHOWING &nbsp;<b>YOUR BRAND</b>
          <span className="blink">_</span>
        </div>
      </div>
    </div>
  );
}
