import { StudioLogo } from "@/components/icons";

export default function CollectiveFooter() {
  return (
    <footer className="w">
      <div>
        <a href="/" aria-label="Powerhand Creative Studio, main site">
          <StudioLogo />
        </a>{" "}
        <a href="mailto:info@powerhanddesigns.com">info@powerhanddesigns.com</a>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
