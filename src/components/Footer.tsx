import { BrandMark } from "@/components/BrandMark";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-identity">
        <BrandMark />
        <div>
          <strong>Ralph Studio</strong>
          <span>AI Workflow Builder &amp; Visual Creator</span>
        </div>
      </div>
      <small>© {new Date().getFullYear()} Ralph Studio</small>
    </footer>
  );
}
