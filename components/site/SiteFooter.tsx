import { StudioLogo } from "@/components/icons";

export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="wordmark">
          <StudioLogo />
        </div>
        <div className="fbot mono">
          <span>
            © <span id="yr" /> Powerhand. All rights reserved.
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
