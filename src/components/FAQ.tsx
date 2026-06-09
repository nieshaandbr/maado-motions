import { motion } from "framer-motion";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How much does a wedding photography package cost?",
    answer:
      "Our wedding photography packages start from R2,500 for full-day coverage. We also offer videography bundles and custom packages tailored to your specific needs. Every package includes edited high-resolution photos delivered via a private online gallery.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "We recommend booking 6-12 weeks in advance for weddings and major events, especially during peak season (March–October). For portrait sessions and smaller projects, 2-4 weeks' notice is usually sufficient.",
  },
  {
    question: "What is your booking process?",
    answer:
      "Simply fill out our booking form with your details and requirements. We'll review your request within 24 hours and send you a customised proposal. Once you approve, a 30% deposit secures your date. The remaining balance is due a week before the event.",
  },
  {
    question: "How long until I receive my photos?",
    answer:
      "Turnaround times vary by project: portrait sessions are typically delivered within 1-2 weeks, weddings within 4-6 weeks, and commercial projects within 2-3 weeks. Rush delivery is available for an additional fee.",
  },
  {
    question: "Do you require a deposit?",
    answer:
      "Yes, we require a 30% non-refundable deposit to secure your booking date. The remaining balance is due on 1 week before your scheduled session or event. This ensures our availability and covers pre-production planning.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Deposits are non-refundable but can be transferred to a rescheduled date if you provide at least 30 days' notice. Cancellations within 30 days may forfeit the deposit. We understand life happens and always try to accommodate changes when possible.",
  },
  {
    question: "Do you travel for destination weddings?",
    answer:
      "Absolutely. We love destination weddings and events. Travel fees (flights, accommodation, and per diem) are added to your package quote. We offer special destination packages for international locations — just ask.",
  },
  {
    question: "Can I request specific shots or styles?",
    answer:
      "Yes, we encourage you to share your vision, mood boards, and any must-have shots. During our pre-event consultation, we'll discuss your preferences in detail to ensure we capture exactly what you're looking for.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-gold">
            Got Questions?
          </p>
          <h2 className="font-serif text-4xl text-foreground sm:text-5xl">
            Frequently Asked
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-border"
              >
                <AccordionTrigger className="py-5 text-left text-base font-medium text-foreground hover:text-gold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
