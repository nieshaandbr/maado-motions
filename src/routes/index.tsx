import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { Portfolio } from "@/components/Portfolio";
import { Services } from "@/components/Services";
import { FAQ } from "@/components/FAQ";
import { Testimonials } from "@/components/Testimonials";
import { About } from "@/components/About";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maado Motions | Photography & Videography" },
      { name: "description", content: "Professional photography and videography for weddings, events, portraits, and brands. Book your consultation today." },
      { property: "og:title", content: "Maado Motions | Photography & Videography" },
      { property: "og:description", content: "Professional photography and videography for weddings, events, portraits, and brands." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <Hero />
      <Portfolio />
      <Services />
      <Testimonials />
      <About />
      <FAQ />

      {/* Booking CTA */}
      <section className="bg-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl text-foreground sm:text-5xl">
              Ready to Create Something
              <span className="text-gold"> Beautiful?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Let's discuss your vision and create a custom package that fits
              your needs perfectly.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 rounded-md bg-gold px-8 py-4 text-sm font-semibold text-primary-foreground transition-all hover:bg-gold/90"
              >
                Book Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/2348000000000?text=Hi%20Maado%20Motions%2C%20I%27d%20like%20to%20inquire%20about%20your%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border px-8 py-4 text-sm font-semibold text-foreground transition-all hover:border-gold hover:text-gold"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
