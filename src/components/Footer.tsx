import { ArrowUpRight, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#351653] px-5 pb-7 pt-16 text-white sm:px-7 lg:px-8">
      <div className="site-container">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-[1.2fr_0.8fr_1fr] md:gap-10">
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-flex items-center"
              aria-label="Evika Innovations home"
            >
              <img
                src="/evika-logo-white.png"
                alt="Evika Innovations — Reality Revamped"
                className="h-auto w-[225px] max-w-[70vw] object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              Building immersive and intelligent experiences through Extended
              Reality and Artificial Intelligence.
            </p>

            <a
              href="https://www.linkedin.com/company/evika-innovations/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-[#4B2477]"
              aria-label="Evika Innovations on LinkedIn"
            >
              <Linkedin size={17} />
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
              Explore
            </h3>

            <div className="mt-5 flex flex-col items-start gap-3 text-sm text-white/80">
              <Link className="transition-colors hover:text-white" to="/about">
                About us
              </Link>
              <Link
                className="transition-colors hover:text-white"
                to="/products"
              >
                Our products
              </Link>
              <Link
                className="transition-colors hover:text-white"
                to="/services"
              >
                Our services
              </Link>
              <Link className="transition-colors hover:text-white" to="/blog">
                Blog & insights
              </Link>
              <Link
                className="transition-colors hover:text-white"
                to="/careers"
              >
                Careers
              </Link>
              <Link
                className="transition-colors hover:text-white"
                to="/contact"
              >
                Contact us
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
              Get in touch
            </h3>

            <div className="mt-5 space-y-4 text-sm text-white/80">
              <a
                href="tel:+916363252306"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Phone size={17} className="shrink-0 text-[#D9C3FF]" />
                +91 6363252306
              </a>

              <a
                href="mailto:support@evikainnovations.com"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail size={17} className="shrink-0 text-[#D9C3FF]" />
                support@evikainnovations.com
              </a>

              <div className="flex items-start gap-3 leading-6">
                <MapPin size={17} className="mt-1 shrink-0 text-[#D9C3FF]" />
                <span>3/46 B Gandhinagar, Kappalur, Madurai - 625008</span>
              </div>
            </div>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#E8DBFF] transition-colors hover:text-white"
            >
              Start a conversation <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>© {currentYear} Evika Innovations. All rights reserved.</p>

          <p>
            <span className="text-white/45">GSTIN:</span>{" "}
            <span className="font-medium tracking-wide text-white/75">
              33AAMFE4978K1ZV
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
