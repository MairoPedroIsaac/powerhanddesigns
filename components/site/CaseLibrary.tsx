import BellaInc from "@/components/site/cases/BellaInc";
import BrandIdentity from "@/components/site/services/BrandIdentity";
import GrowingMinds from "@/components/site/cases/GrowingMinds";
import Gwarimpa from "@/components/site/cases/Gwarimpa";
import LekkiLagos from "@/components/site/cases/LekkiLagos";
import NardoPay from "@/components/site/cases/NardoPay";
import Nome from "@/components/site/cases/Nome";
import PrintsFabLab from "@/components/site/services/PrintsFabLab";
import SmartWaitingSpaces from "@/components/site/services/SmartWaitingSpaces";
import Supellex from "@/components/site/cases/Supellex";
import TheCubicleAfrica from "@/components/site/cases/TheCubicleAfrica";
import Vantage from "@/components/site/cases/Vantage";

export default function CaseLibrary() {
  return (
    <div className="case-store" hidden>
      <div className="f-srcs">
        <img className="f-src" data-for="supellex" src="/assets/sx-board.jpg" alt="" />
        <img className="f-src" data-for="cubicle" src="/assets/cb-friends.jpg" alt="" />
        <img className="f-src" data-for="nardopay" src="/assets/np-hoard.jpg" alt="" />
        <img className="f-src" data-for="vantage" src="/assets/vt-cover.jpg" alt="" />
        <img className="f-src" data-for="growing" src="/assets/gm-cover.jpg" alt="" />
        <img className="f-src" data-for="lekki" src="/assets/ll-band.jpg" alt="" />
        <img className="f-src" data-for="gwarimpa" src="/assets/gw-cards.jpg" alt="" />
        <img className="f-src" data-for="nome" src="/assets/nm-mic.jpg" alt="" />
      </div>
      <BrandIdentity />
      <PrintsFabLab />
      <SmartWaitingSpaces />
      <Supellex />
      <Vantage />
      <NardoPay />
      <TheCubicleAfrica />
      <GrowingMinds />
      <LekkiLagos />
      <Gwarimpa />
      <Nome />
      <BellaInc />
      <p className="cs-foot mono">
        Strategy &amp; identity by Powerhand Designs · Some applications shown are mock-ups, made to show how
        each identity works in use.
      </p>
    </div>
  );
}
