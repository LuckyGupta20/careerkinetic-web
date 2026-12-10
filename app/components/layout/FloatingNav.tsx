import Link from "next/link";
import type { MouseEvent } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Buy the Kit", href: "#test-kits" },
  { label: "Resources", href: "#blogs" },
];

type Props = {
  showCart?: boolean;
  cartVisible?: boolean; // animates the cart in/out of the pill (stays mounted)
  cartCount?: number;
  overlap?: boolean; // Hero style: Qodai overlaps the pill
  className?: string;
  onNavClick?: () => void; // when set, pill links trigger this instead of anchors
};

export default function FloatingNav({
  showCart = false,
  cartVisible = true,
  cartCount = 0,
  overlap = false,
  className = "",
  onNavClick,
}: Props) {
  const handleNavClick =
    onNavClick === undefined
      ? undefined
      : (e: MouseEvent) => {
          e.preventDefault();
          onNavClick();
        };
  return (
    <nav
      aria-label="Primary"
      className={`floating-nav ${overlap ? "floating-nav--overlap" : ""} ${className}`}
    >
      <Link href="#quiz" className="qodai-btn">
        Qodai
      </Link>

      <div className="nav-pill">
        {navLinks.map((link) => (
          <Link key={link.label} href={link.href} onClick={handleNavClick}>
            {link.label}
          </Link>
        ))}
      </div>

      {showCart && (
        <Link
          href="/cart"
          className={`cart-btn ${cartVisible ? "" : "cart-btn--hidden"}`}
          aria-label={`Cart, ${cartCount} items`}
          aria-hidden={cartVisible ? undefined : true}
          tabIndex={cartVisible ? undefined : -1}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="9" cy="20" r="1.5" />
            <circle cx="18" cy="20" r="1.5" />
            <path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6" />
          </svg>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      )}
    </nav>
  );
}