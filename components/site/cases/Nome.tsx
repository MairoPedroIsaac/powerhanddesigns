export default function Nome() {
  return (
    <article className="case" data-case="nome" data-bg="#0A0A0A" data-fg="#FFFFFF" data-acc="#E01E26">
      <div className="case-head">
        <h2 className="big">
          Nome<span className="serif">No bad shots.</span>
        </h2>
        <p>A video production identity, made to sit on camera kit, crew shirts, cards and the screen.</p>
      </div>
      <figure className="cs-wide">
        <img src="/assets/nm-logo.webp" alt="Nome logo in white and red on black" loading="lazy" />
      </figure>
      <div className="cs-grid">
        <figure style={{ gridColumn: "span 6" }}>
          <img src="/assets/nm-shirt.webp" alt="Camera operator wearing a black Nome T-shirt" loading="lazy" />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/nm-mic.webp"
            alt="Microphone with the Nome logo held up in a busy street"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img src="/assets/nm-cards.webp" alt="Black Nome business cards on red" loading="lazy" />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/nm-web.webp"
            alt="Nome website on a laptop beside a branded bottle"
            loading="lazy"
          />
        </figure>
      </div>
    </article>
  );
}
