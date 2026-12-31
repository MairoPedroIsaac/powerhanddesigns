import { ArrowRight } from "@/components/icons";
import VantageStory from "@/components/site/hero/VantageStory";

export default function IdentityScene() {
  return (
    <div className="scene s1" data-theme="light">
      <div className="copy">
        <span className="lbl mono rise" style={{ "--d": ".1s" }}>
          Brand Identity
        </span>
        <h1 className="mega">
          <span className="ln">
            <span>Become</span>
          </span>
          <span className="ln">
            <span className="serif">obvious.</span>
          </span>
        </h1>
        <div className="sub rise" style={{ "--d": ".45s" }}>
          <p>Brands people pick first.</p>
          <a href="#work" className="cta">
            See the work{" "}
            <b>
              <ArrowRight />
            </b>
          </a>
        </div>
      </div>
      <div className="vis">
        <VantageStory />
        <button type="button" className="vcap" data-go="vantage" aria-label="Open the Vantage case">
          <span className="vk">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="vt" id="vCap">
            Start with one angle.
          </span>
          <span className="vn">Vantage ↗</span>
        </button>
      </div>
    </div>
  );
}
