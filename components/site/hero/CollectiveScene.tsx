import { ArrowRight } from "@/components/icons";

export default function CollectiveScene() {
  return (
    <div className="scene s4" data-theme="dark">
      <div className="copy">
        <span className="lbl mono rise" style={{ "--d": ".1s" }}>
          Powerhand Collective
        </span>
        <h1 className="mega">
          <span className="ln">
            <span>Build creative</span>
          </span>
          <span className="ln">
            <span className="serif chrome">confidence.</span>
          </span>
        </h1>
        <div className="sub rise" style={{ "--d": ".45s" }}>
          <p>Real briefs for African creatives.</p>
          <a href="/collective" className="cta">
            Meet the Collective{" "}
            <b>
              <ArrowRight />
            </b>
          </a>
        </div>
      </div>
      <div className="vis">
        <div className="circle">
          <img
            src="/assets/ccert.webp"
            alt="A Powerhand Collective graduate receiving her certificate of completion"
            style={{ objectPosition: "50% 38%" }}
          />
        </div>
        <div className="polaroid">
          <img
            src="/assets/chunt.jpg"
            alt="Collective apprentices celebrating with their certificates"
            style={{ objectPosition: "50% 52%" }}
          />
          <span>Hunters Showcase</span>
        </div>
        <span className="sticker a">Cohort 1 ✦ The Hunt</span> <span className="sticker c">Mentorship</span>{" "}
        <span className="sticker b">More than a portfolio</span>{" "}
        <svg className="burst" viewBox="0 0 24 24">
          <path fill="currentColor" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
        </svg>
      </div>
    </div>
  );
}
