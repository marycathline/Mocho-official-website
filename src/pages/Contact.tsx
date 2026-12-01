
import { useState, type ChangeEvent, type FormEvent } from "react";

const reasons = [
  "General Inquiry",
  "Partnership",
  "Volunteering",
  "Donation",
  "Program Support",
  "Media",
  "Other",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    reason: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError("");

    const formData = new URLSearchParams();

    formData.append("form-name", "mocho-contact");
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("phone", form.phone);
    formData.append("organization", form.organization);
    formData.append("reason", form.reason);
    formData.append("message", form.message);

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setSubmitted(true);

    } catch (err) {
      console.error("Contact form submission error:", err);
      setError(
        "Sorry, we could not send your message. Please try again or contact us directly through email."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="py-16 px-4" style={{ background: "#FFF0F4" }}>
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "#E8194A" }}
          >
            Contact
          </p>

          <h1
            className="text-4xl md:text-5xl font-semibold text-charcoal mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Get in Touch with MOCHO
          </h1>

          <p className="text-mid text-lg max-w-xl mx-auto">
            We would love to hear from you, whether you are a donor, partner,
            volunteer, researcher or community member.
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">

          {/* Contact info */}
          <div>
            <h2
              className="text-2xl font-semibold text-charcoal mb-8"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Our Offices
            </h2>

            <div className="space-y-8">
              {[
                {
                  location: "Nairobi",
                  address: "Kayole, Nairobi County",
                  desc: "Urban programming hub for digital skills, vocational training and psychosocial support.",
                },
                {
                  location: "Homa Bay County",
                  address: "Rusinga Island & Homa Bay Town, Homa Bay County",
                  desc: "Our founding region community health outreach and young mothers empowerment programs.",
                },
              ].map((office) => (
                <div key={office.location} className="flex gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-white text-sm font-bold"
                    style={{ background: "#E8194A" }}
                  ></div>

                  <div>
                    <p className="font-semibold text-charcoal">
                      {office.location}
                    </p>
                    <p className="text-sm text-mid mb-1">
                      {office.address}
                    </p>
                    <p className="text-xs text-mid">{office.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xl">✉️</span>
                <a
                  href="mailto:motherchildorganization@gmail.com"
                  className="text-sm hover:underline"
                  style={{ color: "#E8194A" }}
                >
                  motherchildorganization@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xl">📞</span>
                <p className="text-sm text-mid">+254710600451</p>
              </div>
            </div>

            {/* Social */}
            <div className="mt-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-mid mb-4">
                Follow MOCHO
              </p>

              <div className="flex gap-3">

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/mocho-kenya/posts/?viewAsMember=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#C21845] hover:bg-[#FFF5F7] hover:border-[#F3D5DE] hover:text-[#A9143A] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8194A]/30"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/MotherchildHealthOrganization"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#C21845] hover:bg-[#FFF5F7] hover:border-[#F3D5DE] hover:text-[#A9143A] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8194A]/30"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4Z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/motherchildhealthorganization/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#C21845] hover:bg-[#FFF5F7] hover:border-[#F3D5DE] hover:text-[#A9143A] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8194A]/30"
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
                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="0.8"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="https://www.youtube.com/channel/UC39MDQJvNU3qMBF3ZIiBgqw"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#C21845] hover:bg-[#FFF5F7] hover:border-[#F3D5DE] hover:text-[#A9143A] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8194A]/30"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12 9.545 15.568z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Map */}
            <div>
              <div>
                <div className="mt-10 rounded-2xl overflow-hidden bg-gray-100 aspect-4/3 border border-gray-200 shadow-sm">
                  <iframe
                    title="Find MOCHO in Kayole, Nairobi"
                    src="https://maps.google.com/maps?q=Kayole%2C%20Nairobi%2C%20Kenya&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-mid">
                    <span className="font-medium text-charcoal">MOCHO</span> —
                    Kayole, Nairobi, Kenya
                  </p>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Kayole%2C+Nairobi%2C+Kenya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#C21845] hover:underline"
                  >
                    Open in Google Maps ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h2
              className="text-2xl font-semibold text-charcoal mb-8"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Send Us a Message
            </h2>

            {submitted ? (
              <div className="text-center py-16 px-8 bg-white rounded-3xl border border-gray-100 shadow-sm">
                <div className="text-5xl mb-4">✅</div>

                <h3
                  className="text-2xl font-semibold text-charcoal mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Message Sent!
                </h3>

                <p className="text-mid">
                  Thank you for reaching out. Our team will respond within 2–3
                  business days.
                </p>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      organization: "",
                      reason: "",
                      message: "",
                    });
                    setError("");
                  }}
                  className="mt-8 px-7 py-3 rounded-full text-sm font-semibold text-white"
                  style={{ background: "#E8194A" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                name="mocho-contact"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <input
                  type="hidden"
                  name="form-name"
                  value="mocho-contact"
                />

                {[
                  {
                    label: "Full Name",
                    name: "name",
                    type: "text",
                    placeholder: "Your full name",
                    required: true,
                  },
                  {
                    label: "Email Address",
                    name: "email",
                    type: "email",
                    placeholder: "your@email.com",
                    required: true,
                  },
                  {
                    label: "Phone Number",
                    name: "phone",
                    type: "tel",
                    placeholder: "+254 700 000 000",
                    required: false,
                  },
                  {
                    label: "Organization (if applicable)",
                    name: "organization",
                    type: "text",
                    placeholder: "Your organization",
                    required: false,
                  },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-mid mb-1.5">
                      {field.label}{" "}
                      {field.required && (
                        <span style={{ color: "#E8194A" }}>*</span>
                      )}
                    </label>

                    <input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      required={field.required}
                      value={form[field.name as keyof typeof form]}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand bg-white"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-mid mb-1.5">
                    Reason for Contact{" "}
                    <span style={{ color: "#E8194A" }}>*</span>
                  </label>

                  <select
                    name="reason"
                    required
                    value={form.reason}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand bg-white"
                  >
                    <option value="">Select a reason</option>
                    {reasons.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-mid mb-1.5">
                    Message <span style={{ color: "#E8194A" }}>*</span>
                  </label>

                  <textarea
                    name="message"
                    placeholder="Tell us how we can help or how you would like to collaborate..."
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand bg-white resize-none"
                  />
                </div>

                {error && (
                  <p className="text-sm text-red-600" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-4 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ background: "#E8194A" }}
                >
                  {sending ? "Sending Message..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
