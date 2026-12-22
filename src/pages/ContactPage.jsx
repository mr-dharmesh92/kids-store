import { useState } from "react";
import { FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import toast from "react-hot-toast";
import { STORE_INFO } from "../config/store";

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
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
    toast.success("Message validated! Email delivery connects in Phase 4.");
    setForm({ name: "", email: "", message: "" });
    setErrors({});
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-taupe bg-sand p-8">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-light">
            Contact
          </p>
          <h1 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
            We&apos;d love to hear from you.
          </h1>
          <p className="mt-4 text-sm leading-7 text-muted">
            Questions about sizing, products, or orders? Send us a message or
            reach out using the details below.
          </p>

          <ul className="mt-8 space-y-5 text-sm text-ink">
            <li className="flex items-start gap-3">
              <FiMapPin className="mt-1 shrink-0 text-brand" aria-hidden="true" />
              <span>{STORE_INFO.location}</span>
            </li>
            <li className="flex items-center gap-3">
              <FiMail className="shrink-0 text-brand" aria-hidden="true" />
              <a href={`mailto:${STORE_INFO.email}`} className="hover:text-brand hover:underline">
                {STORE_INFO.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FiPhone className="shrink-0 text-brand" aria-hidden="true" />
              <span>{STORE_INFO.phone}</span>
            </li>
            <li className="flex items-start gap-3">
              <FiClock className="mt-1 shrink-0 text-brand" aria-hidden="true" />
              <span>{STORE_INFO.hours}</span>
            </li>
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-[2rem] border border-taupe bg-white p-8 shadow-xs"
        >
          <h2 className="text-2xl font-bold text-ink">Send a Message</h2>

          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-ink">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: "" });
              }}
              placeholder="Your name"
              className="w-full rounded-xl border border-taupe px-4 py-3 text-sm outline-none focus:border-brand"
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-ink">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: "" });
              }}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-taupe px-4 py-3 text-sm outline-none focus:border-brand"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-ink">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={form.message}
              onChange={(e) => {
                setForm({ ...form, message: e.target.value });
                if (errors.message) setErrors({ ...errors, message: "" });
              }}
              placeholder="How can we help?"
              className="w-full rounded-xl border border-taupe px-4 py-3 text-sm outline-none focus:border-brand"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-600">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-brand py-3.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactPage;
