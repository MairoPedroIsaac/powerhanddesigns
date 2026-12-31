export default function BrandPawPopup() {
  return (
    <aside className="bp" id="bp" aria-labelledby="bpTitle" aria-hidden="true">
      <div className="bp-card">
        <button className="bp-x" id="bpX" type="button" aria-label="Close the BrandPaw ad">
          <span>✕</span>
        </button>{" "}
        <img
          className="bp-man"
          src="/assets/bp-mascot.webp"
          alt="Brand Podolsky, the BrandPaw mascot, holding a tablet beside the BrandPaw badge"
        />
        <div className="bp-txt">
          <p className="bp-kick">BrandPaw · for SMEs</p>
          <h3 id="bpTitle">
            Measure <em>your impact.</em>
          </h3>
        </div>
        <div className="bp-foot">
          <div className="bp-score" role="img" aria-label="Example eco score: 120">
            <div className="bp-ring" aria-hidden="true">
              <svg viewBox="0 0 54 54">
                <defs>
                  <linearGradient id="bpGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#8EE07A" />
                    <stop offset="1" stopColor="#F3B229" />
                  </linearGradient>
                </defs>
                <circle className="tr" cx="27" cy="27" r="22" fill="none" strokeWidth="5" />
                <circle
                  className="pr"
                  id="bpArc"
                  cx="27"
                  cy="27"
                  r="22"
                  fill="none"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>{" "}
              <svg
                className="leaf"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
            </div>
            <div className="bp-num">
              <b id="bpNum">0</b>
              <span>Eco score</span>
            </div>
          </div>
          <a className="bp-go" id="bpGo" href="#contact">
            Get yours <i>→</i>
          </a>
        </div>
      </div>
    </aside>
  );
}
