export default function BellaInc() {
  return (
    <article className="case" data-case="bella" data-bg="#0E4D27" data-fg="#FFFFFF" data-acc="#FF5A5F">
      <div className="case-head">
        <h2 className="big">
          Bella Inc<span className="serif">Grown in Rwanda.</span>
        </h2>
        <p>
          A rose grower whose farm sits on a busy road. The job: a sign drivers can read in the few seconds
          they pass it, then carry the same mark onto the box the roses ship in.
        </p>
      </div>
      <figure className="cs-wide">
        <img
          src="/assets/bella-sign.jpg"
          alt="Bella Inc Ltd roadside sign with a raised red flower mark breaking out of the white panel"
          loading="lazy"
        />
      </figure>
      <div className="cs-why">
        <div>
          <h3>Why people remember it</h3>
          <p>
            The flower breaks out of the panel. Cut as a raised piece, it gives the sign a silhouette you
            notice before you read a single word.
          </p>
        </div>
        <div>
          <h3>Why people choose it</h3>
          <p>
            One promise, one number. The phone line is the biggest thing after the name, so calling or
            messaging is the obvious next step.
          </p>
        </div>
      </div>
      <div className="cs-grid">
        <figure style={{ gridColumn: "span 7" }}>
          <img
            src="/assets/bella-spec.webp"
            alt="Bella Inc sign drawing: 2000 by 1800 millimetre panel on two posts"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 5" }}>
          <img
            src="/assets/bella-box.webp"
            alt="White and green presentation box with the Bella Inc logo"
            loading="lazy"
          />
        </figure>
      </div>
      <img className="f-src" loading="lazy" data-for="bella" src="/assets/bella-sign.jpg" alt="" />
    </article>
  );
}
