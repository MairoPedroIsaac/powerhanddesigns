import Apply from "@/components/collective/Apply";
import CollectiveBehaviour from "@/components/collective/CollectiveBehaviour";
import CollectiveFooter from "@/components/collective/CollectiveFooter";
import CollectiveHeader from "@/components/collective/CollectiveHeader";
import CollectiveHero from "@/components/collective/CollectiveHero";
import Fridays from "@/components/collective/Fridays";
import HowItWorks from "@/components/collective/HowItWorks";
import MadeByCohort from "@/components/collective/MadeByCohort";
import Moments from "@/components/collective/Moments";
import WhatYouGet from "@/components/collective/WhatYouGet";

export default function CollectivePage() {
  return (
    <>
      <CollectiveHeader />
      <main id="top">
        <CollectiveHero />
        <WhatYouGet />
        <HowItWorks />
        <MadeByCohort />
        <Moments />
        <Fridays />
        <Apply />
      </main>
      <CollectiveFooter />
      <CollectiveBehaviour />
    </>
  );
}
