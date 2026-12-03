import { Link } from "react-router-dom";
import { programs, IMAGES } from "@/data/content";

export default function Programs() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 overflow-hidden bg-charcoal">
        <img
          src={IMAGES.womenGroup}
          alt="Young mothers in a program"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#E8194A" }}>
            Our Programs
          </p>
          <h1
            className="text-4xl md:text-6xl font-semibold text-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Six Pathways to Possibility
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            MOCHO's programs address the interconnected challenges young mothers face  from health and wellbeing to skills, confidence and economic independence.
          </p>
        </div>
      </section>

      {/* Program detail sections */}
      {programs.map((prog, i) => (
        <section
          key={prog.id}
          id={prog.id}
          className={`py-20 px-4 ${i % 2 === 1 ? "bg-subtle" : ""}`}
        >
          <div className={`max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <div className="rounded-3xl overflow-hidden aspect-4/3 bg-gray-100">
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className={i % 2 === 1 ? "md:order-1" : ""}>
              <div className="flex items-center gap-3 mb-4">
                <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#E8194A" }}>
                  Program {String(i + 1).padStart(2, "0")}
                </p>
              </div>
              <h2
                className="text-3xl md:text-4xl font-semibold text-charcoal mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {prog.title}
              </h2>
              <p className="text-mid leading-relaxed mb-8">{prog.description}</p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm text-white"
                style={{ background: "#E8194A" }}
              >
                Get Involved in This Program
              </Link>
            </div>
          </div>
        </section>
      ))}

      {/* Featured: Digital Futures */}
      <section className="py-24 px-4 bg-charcoal">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="rounded-3xl overflow-hidden aspect-4/3 bg-gray-900">
            <img
              src={IMAGES.digitalTraining}
              alt="Digital Futures training program"
              className="w-full h-full object-cover opacity-80"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#E8194A" }}>
              Featured Initiative
            </p>
            <h2
              className="text-3xl md:text-4xl font-semibold text-white mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Digital Futures for Teen Mothers
            </h2>
            <p className="text-lg italic mb-6" style={{ color: "#E8194A", fontFamily: "var(--font-display)" }}>
              Empowered Mothers. Brighter Futures.
            </p>
            <p className="text-white/70 leading-relaxed mb-6">
              This flagship initiative provides a holistic pathway for young mothers: personal development, psychosocial grounding, financial literacy, digital skills, entrepreneurship, vocational pathways, mentorship and practical access to income opportunities.
            </p>
            <p className="text-white/70 leading-relaxed mb-8">
              Participants leave the program not only with skills but with confidence, community and a clear vision for their futures.
            </p>
            <Link
              to="/get-involved"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white border border-white/30 hover:bg-white/10 transition-all"
            >
              Support This Initiative →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4" style={{ background: "#FFF0F4" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-charcoal mb-4" style={{ fontFamily: "var(--font-display)" }}>
            Help Us Expand Our Programs
          </h2>
          <p className="text-mid mb-8">Your support enables MOCHO to reach more young mothers across Kenya.</p>
          <Link
            to="/donate"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-semibold text-white text-sm"
            style={{ background: "#E8194A" }}
          >
            Donate Today
          </Link>
        </div>
      </section>
    </main>
  );
}
