export default function TheCubicleAfrica() {
  return (
    <article className="case" data-case="cubicle" data-bg="#6EDB44" data-fg="#141414" data-acc="#141414">
      <div className="case-head">
        <h2 className="big">
          The Cubicle Africa<span className="serif">A keyhole that opens.</span>
        </h2>
        <p>
          The Cubicle Africa exists to make opportunities accessible to young Africans: scholarships,
          internships, fellowships and grants. So the identity had to feel friendly, open and easy to walk
          into.
        </p>
      </div>
      <figure className="cs-wide" style={{ aspectRatio: "3/2" }}>
        <img
          src="/assets/cb-friends.webp"
          alt="Four young friends laughing around a laptop on campus steps, with the line Bring your friends in"
          loading="lazy"
        />
      </figure>
      <div className="cs-why">
        <div>
          <h3>Why people remember it</h3>
          <p>
            The mark is a keyhole, and the space inside it is a person. Put a face in that space and the logo
            becomes a frame: every poster, screen and bag shows someone finding their way in.
          </p>
        </div>
        <div>
          <h3>Why people choose it</h3>
          <p>
            It feels like an invitation, not an exam. A bright green, rounded type and smiling faces make
            opportunity look close enough to reach, and something to share with friends.
          </p>
        </div>
      </div>
      <div className="cs-grid">
        <figure style={{ gridColumn: "span 4", aspectRatio: "4/5" }}>
          <img
            src="/assets/cb-poster.webp"
            alt="Green poster: a smiling young woman inside the keyhole, There’s a way in"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 4", aspectRatio: "4/5" }}>
          <img
            src="/assets/cb-tote.webp"
            alt="A student on campus carrying a white tote with the keyhole mark"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 4", aspectRatio: "4/5" }}>
          <img
            src="/assets/cb-phone.webp"
            alt="Two phones showing opportunities open right now and a Find yours screen"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 6", aspectRatio: "3/2" }}>
          <img
            src="/assets/cb-knot.webp"
            alt="The Cubicle Africa woven knot pattern in green lines on black"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 6", aspectRatio: "3/2" }}>
          <img
            src="/assets/cb-keys.jpg"
            alt="Pattern of keyhole marks turned in every direction on green, white and black tiles"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 12", aspectRatio: "2/1" }}>
          <img
            src="/assets/cb-set.webp"
            alt="Three notebooks covered in The Cubicle Africa patterns, in green, tiles and black"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 8", aspectRatio: "3/2" }}>
          <img
            src="/assets/cb-cards.webp"
            alt="Green and white Cubicle Africa business cards"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 4", aspectRatio: "3/4" }}>
          <img
            src="/assets/cb-book.webp"
            alt="Green notebook with the white keyhole mark and a black elastic band"
            loading="lazy"
          />
        </figure>
      </div>
      <p className="cs-note mono">
        Mock-ups · The people pictured are AI-generated, and the keyhole tile pattern, slogans and app screens
        were made for these mock-ups
      </p>
    </article>
  );
}
