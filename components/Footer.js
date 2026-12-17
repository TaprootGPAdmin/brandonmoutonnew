import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Column 1: Brand */}
          <div className="footer__col">
            <div className="footer__logo">
              <img src="/assets/BM-Logo-Dark-12.jpg" alt="Brandon Mouton" />
            </div>
            <p className="footer__brand-tagline">
              Strategic advisory for leaders who think at the operating system
              level, not the task level.
            </p>
            <div className="footer__newsletter-label">Sign up for the newsletter</div>
            {/* NOTE: newsletter signup is not yet wired to a provider */}
            <div className="footer__newsletter">
              <input type="email" placeholder="Enter your email..." />
              <button aria-label="Subscribe" type="button">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </div>
          {/* Column 2: Navigation */}
          <div className="footer__col">
            <div className="footer__col-title">// Navigation</div>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/advisory">Advisory</Link>
            <Link href="/speaking">Speaking</Link>
          </div>
          {/* Column 3: Resources */}
          <div className="footer__col">
            <div className="footer__col-title">// Resources</div>
            <Link href="/blog">Blog</Link>
            <Link href="/frameworks">Frameworks</Link>
            <Link href="/ai">AI for Leaders</Link>
            <Link href="/contact">Newsletter</Link>
          </div>
          {/* Column 4: Connect */}
          <div className="footer__col">
            <div className="footer__col-title">// Connect</div>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">YouTube</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer">X</a>
          </div>
        </div>
        <div className="footer__bottom">
          <div className="footer__copyright">
            © {new Date().getFullYear()} Brandon Mouton. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
