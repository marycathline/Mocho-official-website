import { Link } from "react-router-dom";
import logoImg from "@/imports/pink_logo__no_writing__edited.png";

const quickLinks = [
  { label: "About Us", to: "/about" },
  { label: "Our Programs", to: "/programs" },
  { label: "Our Impact", to: "/impact" },
  { label: "Stories", to: "/stories" },
  { label: "Media", to: "/media" },
  { label: "Events", to: "/events" },
  { label: "Get Involved", to: "/get-involved" },
  { label: "Donate", to: "/donate" },
  { label: "Contact", to: "/contact" },
];

const programLinks = [
  "Reproductive & Maternal Health",
  "Young Mothers Empowerment",
  "Digital Skills",
  "Vocational Skills",
  "Psychosocial Support",
  "Community Outreach",
];

const safeguardingLinks = [
  "Safeguarding Policy",
  "Privacy Policy",
  "Child Protection",
  "Data Protection",
  "Code of Conduct",
  "Complaints & Feedback",
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      {/* CTA strip */}
      <div className="border-b border-white/10 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-2xl md:text-3xl font-medium leading-snug mb-6 text-white/90"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Together, we can create healthier, stronger and more empowered communities.
          </p>
          <Link
            to="/donate"
            className="inline-flex items-center px-8 py-3.5 rounded-full font-semibold text-sm transition-all hover:scale-[1.03]"
            style={{ background: "#E8194A", color: "#fff" }}
          >
            Support Our Work
          </Link>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <img src={logoImg} alt="MOCHO" className="h-10 w-10 object-contain" />
            <span className="font-bold text-lg" style={{ fontFamily: "var(--font-display)", color: "#E8194A" }}>
              MOCHO
            </span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed mb-4">
            MotherChild Health Organization
          </p>
          <p
            className="text-white/80 text-sm italic mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Advocating for Zero Maternal Mortality Rate
          </p>
          {/* Newsletter */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-3">
              Stay Connected
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-white placeholder-white/40 focus:outline-none focus:border-brand min-w-0"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white flex-shrink-0"
                style={{ background: "#E8194A" }}
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-5">
            Quick Links
          </p>
          <ul className="space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-5">
            Our Programs
          </p>
          <ul className="space-y-2.5">
            {programLinks.map((p) => (
              <li key={p}>
                <Link
                  to="/programs"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  {p}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-5">
            Contact
          </p>
          <ul className="space-y-2.5 text-sm text-white/70 mb-6">
            <li>Kayole, Nairobi</li>
            <li>Homa Bay County / Rusinga Island</li>
            <li>
              <a href="mailto:info@mocho.org" className="hover:text-white transition-colors">
                info@mocho.org
              </a>
            </li>
          </ul>

          <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-3">
            Follow Us
          </p>

<div className="flex gap-3">
  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/company/mocho-kenya/posts/?viewAsMember=true"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
  >
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
    </svg>
  </a>

  {/* Facebook */}
  <a
    href="https://www.facebook.com/MotherchildHealthOrganization"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
  >
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4Z" />
    </svg>
  </a>

  {/* Instagram */}
  <a
    href="https://www.instagram.com/motherchildhealthorganization/?hl=en"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
  >
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  </a>

  {/* YouTube */}
  <a
    href="https://www.youtube.com/channel/UC39MDQJvNU3qMBF3ZIiBgqw"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="YouTube"
    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
  >
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12 9.545 15.568z" />
    </svg>
  </a>
</div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-4 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} MotherChild Health Organization (MOCHO). All rights reserved.</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center">
            {safeguardingLinks.map((l) => (
              <a key={l} href="#" className="hover:text-white/70 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
