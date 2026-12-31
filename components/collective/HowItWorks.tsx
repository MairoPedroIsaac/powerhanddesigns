export default function HowItWorks() {
  return (
    <section className="how w" id="how">
      <h2>
        You leave <em>bigger</em> than you came.
      </h2>
      <ol id="steps">
        <li style={{ "--w": "52%", "--i": "0", "--b": "#fff" }}>
          <b>Join</b>
          <span>Apply and meet your cohort.</span>
        </li>
        <li style={{ "--w": "68%", "--i": "1", "--b": "#FBDF9F" }}>
          <b>Learn</b>
          <span>Take on a live brief, with a mentor.</span>
        </li>
        <li style={{ "--w": "84%", "--i": "2", "--b": "var(--amber)" }}>
          <b>Show</b>
          <span>Showcase your work and earn your certificate.</span>
        </li>
        <li style={{ "--w": "100%", "--i": "3", "--b": "var(--ink)", "--f": "#fff" }}>
          <b>Grow</b>
          <span>New briefs, referrals and Fridays.</span>
        </li>
      </ol>
    </section>
  );
}
