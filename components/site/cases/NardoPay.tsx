export default function NardoPay() {
  return (
    <article className="case" data-case="nardopay" data-bg="#1C2437" data-fg="#F5F6F7" data-acc="#7CD4D6">
      <div className="case-head">
        <h2 className="big">
          NardoPay<span className="serif">Two people, one payment.</span>
        </h2>
        <p>
          A payments brand for Gen Z creators, coders, students and young founders who earn from a phone. One
          link, every customer, paid in their own currency.
        </p>
      </div>
      <figure className="cs-wide">
        <img
          src="/assets/np-cover.webp"
          alt="NardoPay campaign: a young woman holds out a phone showing RWF 312,500 beside the word paid, with a RWF 48,000 received note"
          loading="lazy"
        />
      </figure>
      <div className="cs-why">
        <div>
          <h3>Why people remember it</h3>
          <p>
            The symbol is two people meeting. Their arms cross to form an N, and the band between them is the
            money changing hands. Cropped to a corner, as the shape on cards, posters and hoardings, it still
            reads as NardoPay.
          </p>
        </div>
        <div>
          <h3>Why people choose it</h3>
          <p>
            It talks like a text to a friend: “You got paid RWF 48,000”, never “Transaction processed
            successfully”. One amount, one status, one next step, in calm charcoal and teal.
          </p>
        </div>
      </div>
      <div className="cs-grid">
        <figure style={{ gridColumn: "span 12", aspectRatio: "3/1" }}>
          <img
            src="/assets/np-hoard.webp"
            alt="Street hoarding: Get paid. Keep going., with the NardoPay symbol and smiling young people"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 12", aspectRatio: "1800/743", background: "#fff" }}>
          <img
            src="/assets/np-social.webp"
            alt="Three social posts: Get paid from anywhere, Join the first 1,000, and Accept local payments from anywhere in Africa"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/np-app.webp"
            alt="Three NardoPay app screens: balance, a new payment link and You got paid RWF 48,000"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/np-stall.webp"
            alt="A seller at a market stall beside a Scan to pay sign"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 12", aspectRatio: "1740/1043", background: "#fff" }}>
          <img
            src="/assets/np-stories.webp"
            alt="Three story cards: Notes sold. Lunch sorted., Ship it. Bill it. Sleep., and The drop sold out."
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/np-shelter.webp"
            alt="Bus shelter poster: Your side hustle, paid."
            loading="lazy"
            style={{ objectPosition: "45% 50%" }}
          />
        </figure>
        <figure style={{ gridColumn: "span 6" }}>
          <img
            src="/assets/np-bill.webp"
            alt="Roadside billboard: Get paid from anywhere in Africa"
            loading="lazy"
          />
        </figure>
        <figure style={{ gridColumn: "span 12", aspectRatio: "1800/406", background: "#F5F6F7" }}>
          <img
            src="/assets/np-cards2.webp"
            alt="Three NardoPay cards: personal in charcoal, business in white, virtual in teal"
            loading="lazy"
          />
        </figure>
      </div>
      <p className="cs-note mono">
        Client work · Brand identity guide v3.1, December 2026 · Powerhand Designs · Mock-ups: names and
        amounts are samples
      </p>
    </article>
  );
}
