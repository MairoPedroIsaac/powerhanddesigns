export default function Loader() {
  return (
    <div className="loader" id="loader" aria-hidden="true">
      <svg className="mark" viewBox="0 0 124 64">
        <path className="lb" d="M0 24H14V64H0ZM20 24H34V64H20ZM40 24H54V64H40Z" />
        <path className="lt" d="M60 0H95.2C111.106 0 124 12.894 124 28.8V64H60Z" />
      </svg>{" "}
      <span className="mono">Become the obvious choice</span>{" "}
      <span className="count" id="count">
        0
      </span>
    </div>
  );
}
