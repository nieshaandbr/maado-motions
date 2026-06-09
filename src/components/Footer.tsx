import { Camera, Instagram, Mail, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 text-gold">
              <Camera className="h-5 w-5" />
              <span className="font-serif text-lg text-foreground">
                Maado Motions
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Professional photography and videography studio capturing life's
              most precious moments with artistry and precision.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border p-2.5 text-muted-foreground transition-colors hover:border-gold hover:text-gold"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="mailto:hello@maadomotions.com"
                className="rounded-full border border-border p-2.5 text-muted-foreground transition-colors hover:border-gold hover:text-gold"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="tel:+2348000000000"
                className="rounded-full border border-border p-2.5 text-muted-foreground transition-colors hover:border-gold hover:text-gold"
                aria-label="Phone"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { to: "/", label: "Home" },
                { to: "/booking", label: "Book a Session" },
                { to: "/#portfolio", label: "Portfolio" },
                { to: "/#services", label: "Services" },
                { to: "/#faq", label: "FAQ" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.to}
                    className="text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Wedding Photography",
                "Wedding Videography",
                "Portrait Sessions",
                "Corporate & Brand",
                "Aerial & Drone",
                "Food Photography",
              ].map((service) => (
                <li key={service}>
                  <span className="text-sm text-muted-foreground">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold" />
                hello@maadomotions.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold" />
                +234 800 000 0000
              </li>
              <li>Lagos, Nigeria</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} Maado Motions. All rights reserved.
          </p>
          <Link
            to="/admin"
            className="text-xs text-muted-foreground transition-colors hover:text-gold"
          >
            Admin Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
