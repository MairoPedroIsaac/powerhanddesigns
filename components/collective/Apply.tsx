import { Arrow } from "@/components/icons";

export default function Apply() {
  return (
    <section className="apply w creative" id="apply">
      <div>
        <h2>
          <span className="cr">
            Take your <em>seat.</em>
          </span>
          <span className="br">
            Bring a <em>brief.</em>
          </span>
        </h2>
        <p className="say cr">
          Tell us who you are and what you make. We reply with the next steps for joining a cohort.
        </p>
        <p className="say br">Give a cohort a real problem to solve, with our mentors guiding the work.</p>
      </div>
      <form id="form" noValidate>
        <div className="seg" role="radiogroup" aria-label="I am">
          <label>
            <input type="radio" name="as" value="creative" defaultChecked />
            I'm a creative
          </label>{" "}
          <label>
            <input type="radio" name="as" value="brief" />I have a brief
          </label>
        </div>
        <label className="fld">
          Your name
          <input id="fname" autoComplete="name" />
          <small>Add your name.</small>
        </label>{" "}
        <label className="fld br">
          Your business
          <input id="fco" autoComplete="organization" />
        </label>{" "}
        <label className="fld">
          Email
          <input id="femail" type="email" autoComplete="email" />
          <small>Add an email we can reply to, like name@example.com.</small>
        </label>{" "}
        <label className="fld cr">
          What do you make?
          <input id="fmake" />
        </label>{" "}
        <label className="fld cr">
          Link to your work (optional)
          <input id="flink" inputMode="url" />
        </label>{" "}
        <label className="fld br">
          What do you need?
          <textarea id="fneed" rows={2} />
        </label>{" "}
        <input type="checkbox" className="hp" id="fbot" tabIndex={-1} autoComplete="off" aria-hidden="true" />{" "}
        <button className="btn" type="submit">
          <span className="cr">Send application</span>
          <span className="br">Send brief</span> <Arrow />
        </button>
        <p id="msg" role="status" />
      </form>
    </section>
  );
}
