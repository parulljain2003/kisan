import Link from "next/link";

const quickLinks = [
  { label: "About Us", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Return Policy", href: "#" },
  { label: "Shipping Policy", href: "#" },
  { label: "Terms & Conditions", href: "#" },
  { label: "Contact Us", href: "#" },
];

const topCategories = [
  { label: "Fertilizers", href: "/?category=Fertilizers" },
  { label: "Seeds", href: "/?category=Seeds" },
  { label: "Crop Protection", href: "/?category=Crop+Protection" },
  { label: "Tools & Equipment", href: "/?category=Tools+%26+Equipment" },
  { label: "Bio Stimulants", href: "/?category=Bio+Stimulants" },
  { label: "Organic", href: "/?category=Organic" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/logo.png" alt="MAG Agrofert" className="footer-logo-img" />
            <span>MAG Agrofert</span>
          </div>
          <p>
            Your one-stop shop for premium agricultural supplies.
            From plant nutrition and seeds to crop care solutions —
            powering better harvests across the country.
          </p>
        </div>

        <div className="footer-links-group">
          <h4>Quick Links</h4>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-links-group">
          <h4>Top Categories</h4>
          <ul>
            {topCategories.map((link) => (
              <li key={link.label}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>MAG Agrofert</p>
          <p>42 Harvest Lane, Block B</p>
          <p>Pune, Maharashtra - 411045</p>
          <p className="footer-email">Email: support@magagrofert.in</p>
          <p>Helpline: 1800-900-7890</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 MAG Agrofert. All rights reserved.</p>
      </div>
    </footer>
  );
}
