import { Arrow } from "@/components/icons";

export default function MadeByCohort() {
  return (
    <section className="made" id="work">
      <div>
        <h2>
          Cohort 1 built <em>Supellex.</em>
        </h2>
        <p>
          A brand for a made-to-order furniture maker. Research and design by The Hunt, a Cohort 1 team.
          Directed by Augustine Moses.
        </p>
        <a className="btn" href="/#supellex">
          See the project <Arrow />
        </a>
      </div>
      <figure>
        <img src="/assets/sx-tote.jpg" alt="Supellex tote bag designed by The Hunt" loading="lazy" />
      </figure>
    </section>
  );
}
