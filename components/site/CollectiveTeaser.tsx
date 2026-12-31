import { ArrowRight } from "@/components/icons";

export default function CollectiveTeaser() {
  return (
    <section className="cgal" id="collective">
      <div className="wrap">
        <div className="cg-head">
          <div className="cg-copy">
            <h2 className="big reveal">
              Creative confidence,
              <br />
              <span className="serif">built together.</span>
            </h2>
            <div className="reveal">
              <p>Cohort 1 came as apprentices and left with more than a portfolio.</p>
              <a
                href="/collective"
                className="cta"
                style={{ "--cta-bg": "var(--ink)", "--cta-fg": "var(--yellow)" }}
              >
                Visit the Collective{" "}
                <b>
                  <ArrowRight />
                </b>
              </a>
            </div>
          </div>
          <div
            className="cg-wall reveal"
            role="img"
            aria-label="Faces from Powerhand Collective Cohort 1 circling the Collective badge, with an open seat for you"
          >
            <svg className="o-path" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="39" />
            </svg>
            <div className="orbit" aria-hidden="true">
              <i className="o-face" style={{ "--x": "50.0%", "--y": "11.0%", "--s": "19%", "--d": "-0.0s" }}>
                <img src="/assets/cf1.webp" alt="" loading="lazy" />
              </i>
              <i className="o-face" style={{ "--x": "69.5%", "--y": "16.2%", "--s": "15%", "--d": "-0.4s" }}>
                <img src="/assets/cf2.webp" alt="" loading="lazy" />
              </i>
              <i className="o-face" style={{ "--x": "83.8%", "--y": "30.5%", "--s": "17%", "--d": "-0.8s" }}>
                <img src="/assets/cf3.webp" alt="" loading="lazy" />
              </i>
              <i className="o-face" style={{ "--x": "89.0%", "--y": "50.0%", "--s": "14%", "--d": "-1.2s" }}>
                <img src="/assets/cf4.webp" alt="" loading="lazy" />
              </i>
              <i className="o-face" style={{ "--x": "83.8%", "--y": "69.5%", "--s": "20%", "--d": "-1.6s" }}>
                <img src="/assets/cf5.jpg" alt="" loading="lazy" />
              </i>
              <i className="o-face" style={{ "--x": "69.5%", "--y": "83.8%", "--s": "15%", "--d": "-2.0s" }}>
                <img src="/assets/cf6.jpg" alt="" loading="lazy" />
              </i>
              <i className="o-face" style={{ "--x": "50.0%", "--y": "89.0%", "--s": "16%", "--d": "-2.4s" }}>
                <img src="/assets/cf7.webp" alt="" loading="lazy" />
              </i>
              <i className="o-face" style={{ "--x": "30.5%", "--y": "83.8%", "--s": "14%", "--d": "-2.8s" }}>
                <img src="/assets/cf8.jpg" alt="" loading="lazy" />
              </i>
              <i className="o-face" style={{ "--x": "16.2%", "--y": "69.5%", "--s": "18%", "--d": "-3.2s" }}>
                <img src="/assets/cf9.jpg" alt="" loading="lazy" />
              </i>
              <i className="o-face" style={{ "--x": "11.0%", "--y": "50.0%", "--s": "15%", "--d": "-3.6s" }}>
                <img src="/assets/cf10.webp" alt="" loading="lazy" />
              </i>
              <i className="o-face" style={{ "--x": "16.2%", "--y": "30.5%", "--s": "16%", "--d": "-4.0s" }}>
                <img src="/assets/cf12.jpg" alt="" loading="lazy" />
              </i>
              <a
                className="o-you"
                href="/collective#apply"
                style={{ "--x": "30.5%", "--y": "16.2%", "--s": "19%", "--d": "-4.4s" }}
                aria-label="Join the next cohort"
              >
                <span>+</span>
                <small>You?</small>
              </a>
            </div>
            <div className="stamp" aria-hidden="true">
              <svg className="ring" viewBox="0 0 200 200">
                <defs>
                  <path id="cgR" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
                </defs>
                <text>
                  <textPath href="#cgR" textLength="448" lengthAdjust="spacing">
                    POWERHAND COLLECTIVE · POWERHAND COLLECTIVE ·
                  </textPath>
                </text>
              </svg>{" "}
              <svg className="mk" viewBox="0 0 100 100">
                <circle cx="50" cy="16" r="11" fill="#F9C14D" />
                <rect x="16" y="36" width="68" height="13" rx="6.5" fill="#fff" />
                <rect x="16" y="57" width="68" height="13" rx="6.5" fill="#fff" />
                <rect x="16" y="78" width="68" height="13" rx="6.5" fill="#7A7A7A" />
              </svg>
            </div>
            <p className="cg-sig serif">
              We came. We learned. <em>We built.</em>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
