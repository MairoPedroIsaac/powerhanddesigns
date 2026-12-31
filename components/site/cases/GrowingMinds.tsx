export default function GrowingMinds() {
  return (
    <article className="case" data-case="growing" data-bg="#432763" data-fg="#FAF9F6" data-acc="#FFDF89">
      <div className="case-head">
        <h2 className="big">
          Growing Minds<span className="serif">Learning is our super power.</span>
        </h2>
        <p>
          Early-years education for children from birth to six, inspired by Montessori. The brand has to
          delight a child and reassure a parent in the same glance.
        </p>
      </div>
      <figure className="cs-wide">
        <img
          style={{ objectPosition: "50% 0%" }}
          src="/assets/gm-cover.webp"
          alt="Growing Minds brand guideline cover with two children holding books"
          loading="lazy"
        />
      </figure>
      <div className="cs-why">
        <div>
          <h3>Why people remember it</h3>
          <p>
            Arcs and circles, like the first shapes a child stacks, overlap into one mark. The same circles
            grow into signs and backdrops.
          </p>
        </div>
        <div>
          <h3>Why people choose it</h3>
          <p>
            “Learning is our super power” speaks to the child. Order, clear type and a calm purple speak to
            the parent.
          </p>
        </div>
      </div>
      <div className="cs-grid">
        <figure style={{ gridColumn: "span 7" }}>
          <img
            src="/assets/gm-booth.webp"
            alt="Growing Minds exhibition stand: Every child has the power to grow"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 5" }}>
          <img src="/assets/gm-tote.webp" alt="White tote bag with the Growing Minds logo" loading="lazy" />
        </figure>
        <figure style={{ gridColumn: "span 12" }}>
          <img
            src="/assets/gm-web.webp"
            alt="Laptop showing the Growing Minds website: Learning is our super power"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 4" }}>
          <img src="/assets/gm-card.jpg" alt="Growing Minds business cards on purple" loading="lazy" />
        </figure>
        <figure style={{ gridColumn: "span 4" }}>
          <img
            src="/assets/gm-ad.webp"
            alt="Growing Minds advert: Come learn, play and grow with us"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 4" }}>
          <img
            src="/assets/gm-stat.webp"
            alt="Growing Minds letterhead, envelope and business card"
            loading="lazy"
          />
        </figure>
      </div>
    </article>
  );
}
