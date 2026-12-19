interface FooterProps {
  brandName: string;
  location: string;
}

export default function Footer({
  brandName,
  location,
}: FooterProps) {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-logo">HISTORIA</p>
        <p className="footer-description">
          Every product has a story worth preserving.
        </p>
      </div>

      <div className="footer-meta">
        <span>{brandName}</span>
        <span>{location}</span>
        <span>Powered by Historia</span>
      </div>
    </footer>
  );
}