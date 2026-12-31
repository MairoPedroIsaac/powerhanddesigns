export default function Manifesto() {
  return (
    <section className="manifesto" id="about">
      <div className="wrap">
        <div className="man-grid">
          <p id="manifesto">
            Good businesses get overlooked every day. Not because they're worse, because they're not obvious.{" "}
            <span className="hl">We fix that.</span>
          </p>
          <figure
            className="man-fig"
            id="manFig"
            tabIndex={0}
            aria-label="A broken marble bust. Hover or tap to repair it with gold."
          >
            <div className="bust">
              <img
                className="pc"
                src="/assets/bust.webp"
                alt=""
                style={{
                  clipPath: "polygon(0 0,52% 0,46% 22%,30% 40%,0 44%)",
                  "--x": "-10px",
                  "--y": "-7px",
                  "--r": "-3.0deg",
                }}
              />
              <img
                className="pc"
                src="/assets/bust.webp"
                alt=""
                style={{
                  clipPath: "polygon(52% 0,100% 0,100% 40%,66% 36%,46% 22%)",
                  "--x": "8px",
                  "--y": "-10px",
                  "--r": "3.6deg",
                }}
              />
              <img
                className="pc"
                src="/assets/bust.webp"
                alt=""
                style={{
                  clipPath: "polygon(30% 40%,46% 22%,66% 36%,60% 56%,40% 58%)",
                  "--x": "2px",
                  "--y": "5px",
                  "--r": "-1.8deg",
                }}
              />
              <img
                className="pc"
                src="/assets/bust.webp"
                alt=""
                style={{
                  clipPath: "polygon(0 44%,30% 40%,40% 58%,34% 100%,0 100%)",
                  "--x": "-13px",
                  "--y": "6px",
                  "--r": "-2.4deg",
                }}
              />
              <img
                className="pc"
                src="/assets/bust.webp"
                alt=""
                style={{
                  clipPath: "polygon(100% 40%,100% 100%,66% 100%,60% 56%,66% 36%)",
                  "--x": "12px",
                  "--y": "7px",
                  "--r": "3.0deg",
                }}
              />
              <img
                className="pc"
                src="/assets/bust.webp"
                alt=""
                style={{
                  clipPath: "polygon(40% 58%,60% 56%,66% 100%,34% 100%)",
                  "--x": "-1px",
                  "--y": "13px",
                  "--r": "1.2deg",
                }}
              />
            </div>
            <span className="patch mono" aria-hidden="true">
              Fixed ✦
            </span>
            <figcaption className="mono hint">
              <span className="h-mouse">Hover to fix it</span>
              <span className="h-touch">Tap to fix it</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
