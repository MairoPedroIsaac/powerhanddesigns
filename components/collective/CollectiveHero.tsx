import { Arrow } from "@/components/icons";

export default function CollectiveHero() {
  return (
    <section className="hero w">
      <div>
        <h1>
          Build creative <em>confidence.</em>
        </h1>
        <p>Young African creatives learn by building real brands, with mentors beside them.</p>
        <div className="acts">
          <a className="btn" href="#apply" data-as="creative">
            Join the next cohort <Arrow />
          </a>
          <a className="txt" href="#apply" data-as="brief">
            Bring a brief
          </a>
        </div>
      </div>
      <div className="mark">
        <div className="c">
          <img src="/assets/cp-0.webp" alt="A Collective graduate smiling on certificate day" />
        </div>
        <div className="bar">
          <img src="/assets/cp-1.webp" alt="Collective members standing together at the Collective showcase" />
        </div>
        <div className="bar b2">
          <img
            src="/assets/cp-2.jpg"
            alt="Cohort 1 and mentors with their certificates at the Hunters Showcase"
          />
        </div>
        <a className="bar seat" href="#apply" data-as="creative">
          Your seat{" "}
          <i>
            <Arrow />
          </i>
        </a>
      </div>
    </section>
  );
}
