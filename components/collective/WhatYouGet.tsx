export default function WhatYouGet() {
  return (
    <section className="get w" id="get">
      <div className="arch">
        <img
          src="/assets/cduo.jpg"
          alt="Two graduates holding up their certificates of completion"
          loading="lazy"
          style={{ objectPosition: "50% 45%" }}
        />
      </div>
      <div>
        <h2>
          More than a <em>portfolio.</em>
        </h2>
        <ul>
          <li>
            <b>Apprenticeships</b>
            <span>Real briefs for real businesses.</span>
          </li>
          <li>
            <b>Mentorship</b>
            <span>Designers and strategists review every step.</span>
          </li>
          <li>
            <b>Talent network</b>
            <span>People who share work and refer each other.</span>
          </li>
          <li>
            <b>Collective Fridays</b>
            <span>Play, share work and make friends.</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
