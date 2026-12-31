import { ArrowRight } from "@/components/icons";

export default function FabLabScene() {
  return (
    <div className="scene s2" data-theme="dark">
      <span className="ruler" />
      <div className="copy">
        <span className="lbl mono rise" style={{ "--d": ".1s" }}>
          Prints &amp; Fab Lab
        </span>
        <h1 className="mega">
          <span className="ln">
            <span className="y">Impossible</span>
          </span>
          <span className="ln">
            <span className="o">to miss.</span>
          </span>
        </h1>
        <div className="sub rise" style={{ "--d": ".55s" }}>
          <p>Booths, signs and large prints.</p>
          <a href="#divisions" data-go="svc-fab" className="cta">
            Enter the lab{" "}
            <b>
              <ArrowRight />
            </b>
          </a>
        </div>
      </div>
      <div className="vis">
        <div className="frame">
          <img
            src="/assets/booth.webp"
            alt="A finished black and yellow trade show booth at an exhibition, with an installer fitting the last light"
          />
        </div>
        <i className="crop tl" />
        <i className="crop tr" />
        <i className="crop bl" />
        <i className="crop br" />
        <div className="swatch">
          <i style={{ background: "#F3B229" }} />
          <i style={{ background: "var(--chrome)" }} />
          <i style={{ background: "#fff" }} />
          <i style={{ background: "#0E1012" }} />
        </div>
        <span className="reg" />
      </div>
    </div>
  );
}
