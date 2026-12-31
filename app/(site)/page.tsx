import BrandPawPopup from "@/components/site/BrandPawPopup";
import CaseLibrary from "@/components/site/CaseLibrary";
import CaseViewer from "@/components/site/CaseViewer";
import CollectiveTeaser from "@/components/site/CollectiveTeaser";
import Contact from "@/components/site/Contact";
import Cursor from "@/components/site/Cursor";
import Divisions from "@/components/site/Divisions";
import Hero from "@/components/site/Hero";
import Impact from "@/components/site/Impact";
import Loader from "@/components/site/Loader";
import Manifesto from "@/components/site/Manifesto";
import Portfolio from "@/components/site/Portfolio";
import SiteBehaviour from "@/components/site/SiteBehaviour";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import SiteMenu from "@/components/site/SiteMenu";

export default function HomePage() {
  return (
    <>
      <Loader />
      <Cursor />
      <SiteHeader />
      <SiteMenu />
      <Hero />
      <Manifesto />
      <Divisions />
      <Portfolio />
      <Impact />
      <CollectiveTeaser />
      <BrandPawPopup />
      <CaseViewer />
      <CaseLibrary />
      <Contact />
      <SiteFooter />
      <SiteBehaviour />
    </>
  );
}
