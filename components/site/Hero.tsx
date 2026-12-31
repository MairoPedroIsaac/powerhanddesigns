import CollectiveScene from "@/components/site/hero/CollectiveScene";
import FabLabScene from "@/components/site/hero/FabLabScene";
import IdentityScene from "@/components/site/hero/IdentityScene";
import WaitingScene from "@/components/site/hero/WaitingScene";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-roledescription="carousel" aria-label="Powerhand divisions">
      <IdentityScene />
      <FabLabScene />
      <WaitingScene />
      <CollectiveScene />
      <div className="cutx" id="cutx" aria-hidden="true">
        <i />
        <i />
        <i />
        <b />
      </div>
      <div className="tabs" id="tabs" role="tablist">
        <button className="tab" role="tab">
          <span className="t-n">01</span>
          <span className="t-t">Brand Identity</span>
          <i className="bar" />
        </button>{" "}
        <button className="tab" role="tab">
          <span className="t-n">02</span>
          <span className="t-t">Prints &amp; Fab Lab</span>
          <i className="bar" />
        </button>{" "}
        <button className="tab" role="tab">
          <span className="t-n">03</span>
          <span className="t-t">Smart Waiting Spaces™</span>
          <i className="bar" />
        </button>{" "}
        <button className="tab" role="tab">
          <span className="t-n">04</span>
          <span className="t-t">Collective</span>
          <i className="bar" />
        </button>
      </div>
    </section>
  );
}
