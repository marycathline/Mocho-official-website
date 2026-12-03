
import { FormEvent, useState } from "react";
import {
  Baby,
  BriefcaseBusiness,
  CheckCircle2,
  HeartHandshake,
  HeartPulse,
  Laptop,
  Mail,
  MessageCircleHeart,
  Scissors,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import { IMAGES } from "@/data/content";

const BRAND = "#E8194A";

const supportAreas = [
  {
    icon: HeartPulse,
    area: "Maternal & Reproductive Health Education",
  },
  {
    icon: MessageCircleHeart,
    area: "Psychosocial Support & Counselling",
  },
  {
    icon: Laptop,
    area: "Digital Skills Training",
  },
  {
    icon: Scissors,
    area: "Vocational Training",
  },
  {
    icon: BriefcaseBusiness,
    area: "Entrepreneurship & Business Skills",
  },
  {
    icon: Sparkles,
    area: "Menstrual Health Support",
  },
  {
    icon: Baby,
    area: "Baby & Childcare Support",
  },
  {
    icon: Users,
    area: "Community Outreach & Referrals",
  },
  {
    icon: HeartHandshake,
    area: "Mentorship & Leadership",
  },
];

export default function Donate() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError("");

    const formData = new URLSearchParams();
    formData.append("form-name", "mocho-donation-interest");
    formData.append("fullName", fullName);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("message", message);

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      if (!response.ok) {
        throw new Error("We could not submit your details. Please try again.");
      }

      setSubmitted(true);
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="pt-20">
      {/* HERO */}
      <section className="relative overflow-hidden bg-charcoal px-4 py-24">
        <img
          src={IMAGES.motherChild}
          alt="Mother and child"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />

        <div className="relative mx-auto max-w-4xl text-center">
          <p
            className="mb-4 text-xs font-semibold uppercase tracking-widest"
            style={{ color: BRAND }}
          >
            Donate
          </p>

          <h1
            className="mb-6 text-4xl font-semibold leading-tight text-white md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Help a Young Mother Build a Brighter Future
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-white/70">
            Your support provides the resources, opportunities and hope that
            young mothers need to thrive.
          </p>

          <a
            href="#donation-form"
            className="mt-8 inline-flex items-center gap-2 rounded-xl px-7 py-4 text-sm font-bold text-white transition hover:opacity-90"
            style={{ background: BRAND }}
          >
            Support MOCHO
            <Send size={17} />
          </a>
        </div>
      </section>

      {/* IMPACT */}
      <section
        className="px-4 py-20"
        style={{ background: "#FFF7F9" }}
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <p
              className="mb-3 text-xs font-bold uppercase tracking-[0.2em]"
              style={{ color: BRAND }}
            >
              Your Impact
            </p>

            <h2
              className="mb-3 text-3xl font-semibold text-charcoal md:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Your Support Creates Possibility
            </h2>

            <p className="mx-auto max-w-xl leading-7 text-mid">
              Every contribution helps strengthen programs that support
              adolescent girls, young mothers and their children.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {supportAreas.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.area}
                  className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      background: "#FFF0F4",
                      color: BRAND,
                    }}
                  >
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-semibold leading-5 text-charcoal">
                    {item.area}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DONOR INTEREST FORM */}
      <section id="donation-form" className="scroll-mt-24 px-4 py-20">
        <div className="mx-auto max-w-2xl">
          <div className="mb-10 text-center">
            <p
              className="mb-3 text-xs font-bold uppercase tracking-[0.2em]"
              style={{ color: BRAND }}
            >
              Get Involved
            </p>

            <h2
              className="mb-3 text-3xl font-semibold text-charcoal md:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Support Our Work
            </h2>

            <p className="mx-auto max-w-xl text-sm leading-7 text-mid">
              Thank you for considering supporting MOCHO. Please complete
              the form below and our team will get in touch with you to
              discuss how you can contribute.
            </p>
          </div>

          {submitted ? (
            <div className="rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm md:p-12">
              <div
                className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full"
                style={{
                  background: "#EAF8F0",
                  color: "#087A45",
                }}
              >
                <CheckCircle2 size={34} />
              </div>

              <h3
                className="text-2xl font-semibold text-charcoal md:text-3xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Thank You for Your Interest!
              </h3>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-mid">
                Your details have been submitted. The MOCHO team appreciates
                your willingness to support our work and will be in touch.
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-8 rounded-xl px-7 py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
                style={{ background: BRAND }}
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form
              name="mocho-donation-interest"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm"
            >
              <input
                type="hidden"
                name="form-name"
                value="mocho-donation-interest"
              />

              <p className="hidden">
                <label>
                  Do not fill this field:
                  <input name="bot-field" />
                </label>
              </p>

              <div className="p-6 md:p-8">
                <h3
                  className="text-xl font-semibold text-charcoal"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Your Details
                </h3>

                <p className="mt-2 text-xs leading-5 text-mid">
                  Let us know how to reach you so we can discuss your
                  interest in supporting MOCHO.
                </p>

                <div className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="donor-name"
                      className="mb-2 block text-sm font-medium text-charcoal"
                    >
                      Full name
                    </label>

                    <input
                      id="donor-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="donor-email"
                      className="mb-2 block text-sm font-medium text-charcoal"
                    >
                      Email address
                    </label>

                    <div className="relative">
                      <Mail
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        id="donor-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="donor-phone"
                      className="mb-2 block text-sm font-medium text-charcoal"
                    >
                      Phone number
                      <span className="ml-1 text-xs font-normal text-mid">
                        (optional)
                      </span>
                    </label>

                    <input
                      id="donor-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+254 7XX XXX XXX"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="donor-message"
                      className="mb-2 block text-sm font-medium text-charcoal"
                    >
                      How would you like to support MOCHO?
                    </label>

                    <textarea
                      id="donor-message"
                      name="message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us a little about how you would like to support our work..."
                      className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                    />
                  </div>
                </div>

                {error && (
                  <p className="mt-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm leading-6 text-red-700">
                    {error}
                  </p>
                )}
              </div>

              <div
                className="p-6 md:p-8"
                style={{ background: "#FFF7F9" }}
              >
                <button
                  type="submit"
                  disabled={sending || !fullName.trim() || !email.trim()}
                  className="flex w-full items-center justify-center gap-2 rounded-xl py-4 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  style={{ background: BRAND }}
                >
                  {sending ? "Submitting..." : "Submit Your Details"}
                  {!sending && <Send size={17} />}
                </button>

                <p className="mt-4 text-center text-xs leading-5 text-mid">
                  Your information will only be used by MOCHO to respond
                  to your enquiry.
                </p>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
