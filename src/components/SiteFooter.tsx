import Link from 'next/link';
import FooterStats from './FooterStats';

const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/category/crops', label: 'Crops' },
  { href: '/category/livestock', label: 'Livestock' },
  { href: '/category/farm-business', label: 'Farm Business' },
  { href: '/category/student-research', label: 'Student Hub' },
  { href: '/tools', label: 'Farmer Tools' },
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/community', label: 'Community' },
  { href: '/forum', label: 'Forum' },
  { href: '/blog', label: 'All Blogs' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/stats', label: 'Site Statistics' },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <FooterStats />
      <div className="wrap footer-inner">
        <div>
          <p className="footer-logo">🌿 Greennest Hub</p>
          <p className="footer-tag">
            Farming knowledge, tools and market prices for Nigeria and Africa.
          </p>
          <p className="footer-tag">Founded by Igono Joel — Built by Joetech360.</p>
          <p className="footer-tag">
            Contact: <a href="mailto:info@joetech360.ng">info@joetech360.ng</a>
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {FOOTER_LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="footer-copy">
        © 2027 Greennest Hub — farming knowledge for Nigeria and Africa.
      </p>
    </footer>
  );
}
