import { useState } from "react";
import { FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import toast from "react-hot-toast";
import { api, getApiErrorMessage } from "../services/api";
import PageContainer from "../components/ui/PageContainer";
import PageHero from "../components/ui/PageHero";
import { FormInput, FormTextarea } from "../components/ui/FormInput";
import Button from "../components/ui/Button";
import { STORE_INFO } from "../config/store";

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please enter at least 10 characters.";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post("/contact", form);
      toast.success(data.message || "Inquiry submitted.");
      setForm({ name: "", email: "", message: "" });
      setErrors({});
    } catch (err) {
      toast.error(
        getApiErrorMessage(err, "Backend offline — inquiry was not saved.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageContainer>
      <PageHero
        eyebrow="Customer Support"
        title="We'd love to hear from you."
        description="Questions about sizing, orders, or upcoming collections? Reach out using the details below or preview our contact form."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact Us" }]}
      />

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-2xl border border-[#E9E5EF] bg-[#EAE4F5]/65 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-[#30205F]">
            Store Details
          </h2>
          <p className="mt-2 text-sm text-[#24202D]/80">
            Fields marked [PLACEHOLDER] can be updated once finalized.
          </p>

          <ul className="mt-7 space-y-5 text-sm text-[#24202D]">
            {[
              { Icon: FiMapPin, label: "Location", value: STORE_INFO.location },
              {
                Icon: FiMail,
                label: "Email",
                value: STORE_INFO.email,
                href: `mailto:${STORE_INFO.email}`,
              },
              { Icon: FiPhone, label: "Phone", value: STORE_INFO.phone },
              { Icon: FiClock, label: "Hours", value: STORE_INFO.hours },
            ].map((item) => (
              <li key={item.label} className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#30205F] shadow-xs">
                  <item.Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#60458E]">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-0.5 block font-medium hover:text-[#30205F] hover:underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-0.5 font-medium">{item.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-2xl border border-[#E9E5EF] bg-white p-6 shadow-[0_6px_24px_rgba(48,32,95,0.04)] sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-semibold text-[#30205F]">
              Send a Message
            </h2>
            <span className="rounded-full bg-[#EAE4F5] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#30205F]">
              Demo Form
            </span>
          </div>

          <FormInput
            id="contact-name"
            label="Your Name"
            type="text"
            placeholder="Enter your name"
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: "" });
            }}
            error={errors.name}
          />

          <FormInput
            id="contact-email"
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: "" });
            }}
            error={errors.email}
          />

          <FormTextarea
            id="contact-message"
            label="Message"
            rows={4}
            placeholder="How can we help?"
            value={form.message}
            onChange={(e) => {
              setForm({ ...form, message: e.target.value });
              if (errors.message) setErrors({ ...errors, message: "" });
            }}
            error={errors.message}
          />

          <Button type="submit" fullWidth size="lg" loading={submitting}>
            Send Message
          </Button>
        </form>
      </div>
    </PageContainer>
  );
}

export default ContactPage;
