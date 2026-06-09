import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, User, Calendar, FileText, Send, Camera, Loader2 } from "lucide-react";
import { submitEnquiry } from "@/lib/enquiries.functions";
import { useServerFn } from "@tanstack/react-start";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Book a Session | Maado Motions" },
      { name: "description", content: "Book your photography or videography session with Maado Motions. Get a custom quote tailored to your needs." },
    ],
  }),
  component: BookingPage,
});

const services = [
  "Wedding Photography",
  "Wedding Videography",
  "Portrait Session",
  "Corporate / Brand",
  "Food Photography",
  "Aerial / Drone",
  "Event Coverage",
  "Other",
];

const budgetRanges = [
  "Under R1,000",
  "R1,000 - R2,500",
  "R2,500 - R5,000",
  "R5,000 - R10,000",
  "R10,000+",
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  service_type: string;
  preferred_date: string;
  budget_range: string;
  location: string;
  notes: string;
  inspiration_urls: string;
}

function BookingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service_type: "",
    preferred_date: "",
    budget_range: "",
    location: "",
    notes: "",
    inspiration_urls: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = useServerFn(submitEnquiry);

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const canProceed = () => {
    if (step === 1) return formData.name && formData.email;
    if (step === 2) return formData.service_type;
    return true;
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    try {
      const urls = formData.inspiration_urls
        .split("\n")
        .map((u) => u.trim())
        .filter((u) => u.length > 0)
        .slice(0, 10);

      const result = await submit({
        data: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone || undefined,
          service_type: formData.service_type,
          preferred_date: formData.preferred_date || undefined,
          budget_range: formData.budget_range || undefined,
          location: formData.location || undefined,
          notes: formData.notes || undefined,
          inspiration_urls: urls.length > 0 ? urls : undefined,
        },
      });

      if (result.success) {
        setSubmitted(true);
      }
    } catch (e) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const generateSummary = () => {
    return `🎬 *NEW ENQUIRY — Maado Motions*

👤 *Name:* ${formData.name}
📧 *Email:* ${formData.email}
📞 *Phone:* ${formData.phone || "N/A"}

🎥 *Service:* ${formData.service_type}
📅 *Preferred Date:* ${formData.preferred_date || "Flexible"}
💰 *Budget:* ${formData.budget_range || "Not specified"}
📍 *Location:* ${formData.location || "Not specified"}

📝 *Notes:*
${formData.notes || "None"}

🔗 *Inspiration:*
${formData.inspiration_urls || "None"}`;
  };

  if (submitted) {
    const summary = generateSummary();
    const emailSubject = encodeURIComponent(`New Booking Enquiry — ${formData.name}`);
    const emailBody = encodeURIComponent(summary);
    const whatsappText = encodeURIComponent(summary);

    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-auto max-w-xl rounded-lg border border-border bg-card p-8 text-center"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
            <Check className="h-8 w-8 text-gold" />
          </div>
          <h2 className="font-serif text-3xl text-card-foreground">
            Enquiry Submitted!
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Thank you, {formData.name}. We've received your enquiry and will be
            in touch within 24 hours.
          </p>
          <div className="mt-8 space-y-3">
            <a
              href={`mailto:hello@maadomotions.com?subject=${emailSubject}&body=${emailBody}`}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold/90"
            >
              <Send className="h-4 w-4" />
              Send via Email
            </a>
            <a
              href={`https://wa.me/2348000000000?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <Camera className="h-4 w-4" />
              Send via WhatsApp
            </a>
          </div>
          <a
            href="/"
            className="mt-6 inline-block text-sm text-muted-foreground transition-colors hover:text-gold"
          >
            Back to Home
          </a>
        </motion.div>
      </main>
    );
  }

  const steps = [
    { number: 1, label: "Your Details", icon: User },
    { number: 2, label: "Project Info", icon: Calendar },
    { number: 3, label: "Requirements", icon: FileText },
    { number: 4, label: "Review", icon: Send },
  ];

  return (
    <main className="min-h-screen bg-background pt-24 pb-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-gold">
            Book a Session
          </p>
          <h1 className="font-serif text-3xl text-foreground sm:text-4xl">
            Let's Capture Your Vision
          </h1>
        </div>

        {/* Stepper */}
        <div className="mb-10 flex items-center justify-between">
          {steps.map((s, i) => (
            <div key={s.number} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors ${
                    step >= s.number
                      ? "border-gold bg-gold text-primary-foreground"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  {step > s.number ? <Check className="h-4 w-4" /> : s.number}
                </div>
                <span
                  className={`mt-2 hidden text-xs font-medium sm:block ${
                    step >= s.number ? "text-gold" : "text-muted-foreground"
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`mx-2 h-0.5 flex-1 transition-colors ${
                    step > s.number ? "bg-gold" : "bg-border"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <h3 className="font-serif text-xl text-card-foreground">
                  Your Information
                </h3>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                    placeholder="Enter Fullname and Surname"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                    placeholder="example@gmail.com"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                    placeholder="082 123 4567"
                  />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <h3 className="font-serif text-xl text-card-foreground">
                  Project Details
                </h3>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Service Required *
                  </label>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {services.map((service) => (
                      <button
                        key={service}
                        onClick={() => updateField("service_type", service)}
                        className={`rounded-md border px-4 py-3 text-left text-sm transition-all ${
                          formData.service_type === service
                            ? "border-gold bg-gold/10 text-gold"
                            : "border-input text-muted-foreground hover:border-gold/50"
                        }`}
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferred_date}
                    onChange={(e) => updateField("preferred_date", e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Budget Range
                  </label>
                  <select
                    value={formData.budget_range}
                    onChange={(e) => updateField("budget_range", e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                  >
                    <option value="">Select a budget range</option>
                    {budgetRanges.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Location / Venue
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => updateField("location", e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                    placeholder="City, Venue name, or address"
                  />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <h3 className="font-serif text-xl text-card-foreground">
                  Requirements & Inspiration
                </h3>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Additional Notes
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                    rows={4}
                    className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                    placeholder="Tell us about your vision, style preferences, must-have shots..."
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Inspiration Links (one per line)
                  </label>
                  <textarea
                    value={formData.inspiration_urls}
                    onChange={(e) => updateField("inspiration_urls", e.target.value)}
                    rows={3}
                    className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
                    placeholder="https://pinterest.com/...&#10;https://instagram.com/..."
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    Paste links to Pinterest boards, Instagram posts, or any
                    visual references.
                  </p>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <h3 className="font-serif text-xl text-card-foreground">
                  Review Your Enquiry
                </h3>
                <div className="rounded-lg border border-border bg-background p-4 space-y-3">
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">Name</span>
                    <span className="text-sm font-medium text-foreground">{formData.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">Email</span>
                    <span className="text-sm font-medium text-foreground">{formData.email}</span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">Phone</span>
                    <span className="text-sm font-medium text-foreground">{formData.phone || "—"}</span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">Service</span>
                    <span className="text-sm font-medium text-foreground">{formData.service_type}</span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">Date</span>
                    <span className="text-sm font-medium text-foreground">{formData.preferred_date || "Flexible"}</span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">Budget</span>
                    <span className="text-sm font-medium text-foreground">{formData.budget_range || "Not specified"}</span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-sm text-muted-foreground">Location</span>
                    <span className="text-sm font-medium text-foreground">{formData.location || "—"}</span>
                  </div>
                  {formData.notes && (
                    <div>
                      <span className="text-sm text-muted-foreground">Notes</span>
                      <p className="mt-1 text-sm text-foreground">{formData.notes}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <p className="mt-4 text-sm text-destructive">{error}</p>
          )}

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between">
            <button
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>

            {step < 4 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                disabled={!canProceed()}
                className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold/90 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Enquiry
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
