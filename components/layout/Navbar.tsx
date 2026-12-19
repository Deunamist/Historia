import Link from "next/link";

interface NavbarProps {
  brandName?: string;
}

export default function Navbar({
  brandName = "HISTORIA",
}: NavbarProps) {
  return (
    <header className="site-header">
      <Link href="/" className="brand-logo">
        {brandName}
      </Link>

      <nav className="desktop-nav">
        <a href="#story">Story</a>
        <a href="#craftsmanship">Craftsmanship</a>
        <a href="#details">Details</a>
        <a href="#maker">The Maker</a>
      </nav>

      <a href="#brand" className="header-link">
        Discover More
      </a>
    </header>
  );
}