import { ArrowRight } from "@/components/icons";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2 className="big reveal">
          Let's make you{" "}
          <br />
          the obvious <span className="serif y">choice.</span>
        </h2>
        <form className="madlib reveal" id="form" noValidate>
          Hi Powerhand, I'm{" "}
          <input id="fname" placeholder="your name" autoComplete="name" aria-label="Your name" /> from{" "}
          <input id="fco" placeholder="company" aria-label="Company" />
          <span className="pt">.</span> I'd like to talk about{" "}
          <select id="ftopic" aria-label="Topic">
            <option>becoming the obvious choice</option>
            <option>a new brand</option>
            <option>print &amp; fabrication</option>
            <option>Smart Waiting Spaces™</option>
            <option>outdoor advertising</option>
            <option>the Collective</option>
          </select>
          <span className="pt">.</span> Reach me at{" "}
          <input
            id="femail"
            type="email"
            placeholder="your email"
            autoComplete="email"
            aria-label="Your email"
          />
          <span className="pt">.</span>{" "}
          <span className="note-line">
            P.S.{" "}
            <input
              id="fnote"
              placeholder="anything else? (optional)"
              aria-label="Anything else (optional)"
              maxLength={500}
            />
          </span>{" "}
          <input
            type="checkbox"
            name="botcheck"
            id="fbot"
            className="hp"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />{" "}
          <button type="submit" className="send">
            Send it{" "}
            <b>
              <ArrowRight />
            </b>
          </button>{" "}
          <span className="form-msg" id="formMsg" role="status" />
        </form>
        <div className="direct">
          <a className="mail" href="mailto:info@powerhanddesigns.com">
            info@powerhanddesigns.com
          </a>
        </div>
      </div>
    </section>
  );
}
