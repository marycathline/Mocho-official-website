import { Link } from "react-router-dom";
import { team, values, IMAGES } from "@/data/content";

export default function About() {
  return (
    <main className="pt-20">
      {/* Page hero */}
      <section className="relative py-24 px-4 overflow-hidden bg-charcoal">
        <img
          src={IMAGES.community}
          alt="MOCHO community work"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#E8194A" }}>
            About MOCHO
          </p>
          <h1
            className="text-4xl md:text-6xl font-semibold text-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Rooted in Community. Driven by Purpose.
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            MOCHO is a Kenyan community-based organization working to transform the lives of adolescent girls, teen mothers and young mothers.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#E8194A" }}>
              Our Story
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-charcoal mb-6" style={{ fontFamily: "var(--font-display)" }}>
              Born from Community, Built for Change
            </h2>
            <p className="text-mid leading-relaxed mb-4">
              MOCHO began with a simple but powerful conviction: that every young mother deserves more than survival. Founded in Kenya's Homa Bay County with deep roots in Rusinga Island our work grew from witnessing firsthand the gaps in health, education and economic opportunity facing adolescent girls and teen mothers.
            </p>
            <p className="text-mid leading-relaxed mb-4">
              Over time, we expanded our presence to Nairobi, particularly Kayole and surrounding communities, bringing our integrated approach to urban settings where young mothers face new but equally pressing challenges.
            </p>
            <p className="text-mid leading-relaxed">
              Today, MOCHO works across health, psychosocial support, digital empowerment, vocational skills and community outreach not as separate programs, but as interconnected pathways toward one goal: helping young mothers thrive.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden aspect-4/5 bg-gray-100">
            <img src={IMAGES.motherBack} alt="A mother carrying her child" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-16 px-4" style={{ background: "oklch(58.6% 0.253 17.585)" }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {[
            {
              label: "Our Mission",
              text: "Our mission is to Advocate for Zero Maternal Mortality Rates.",
            },
            {
              label: "Our Vision",
              text: "At MOCHO, we envision a future where preventable maternal deaths are a thing of the past, where every girl in vulnerable communities can dream beyond survival to health, economic empowerment and where families and communities are equipped to sustain these gains for generations to come.",
            },
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-2xl p-8 border border-pink-100">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#E8194A" }}>
                {item.label}
              </p>
              <p className="text-mid leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#E8194A" }}>
              Our Values
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-charcoal" style={{ fontFamily: "var(--font-display)" }}>
              What We Stand For
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v) => (
              <div key={v.name} className="p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-md transition-all">
                <h3 className="font-semibold text-charcoal mb-2 text-lg" style={{ fontFamily: "var(--font-display)", color: "#E8194A" }}>
                  {v.name}
                </h3>
                <p className="text-sm text-mid leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


{/* Where We Work */}
<section className="py-20 px-4" style={{ background: "#FFF7F9" }}>
  <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
    {/* Locations information */}
    <div>
      <p
        className="text-xs font-semibold uppercase tracking-widest mb-4"
        style={{ color: "#E8194A" }}
      >
        Where We Work
      </p>

      <h2
        className="text-3xl font-semibold text-charcoal mb-6"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Kenya — From the Lakeshore to the City
      </h2>

      <div className="space-y-4">
        {[
          {
            place: "Rusinga Island, Homa Bay County",
            desc: "Our founding roots where MOCHO began working with adolescent girls and young mothers in lakeside communities.",
          },
          {
            place: "Homa Bay County",
            desc: "Ongoing community health outreach, maternal health support and economic empowerment programs.",
          },
          {
            place: "Kayole, Nairobi",
            desc: "Urban programming bringing digital skills, vocational training and psychosocial support to young mothers in informal settlements.",
          },
        ].map((loc) => (
          <div key={loc.place} className="flex gap-4">
            <div
              className="w-2 h-2 rounded-full mt-1.5 shrink-0"
              style={{ background: "#E8194A" }}
            />
            <div>
              <p className="font-semibold text-charcoal text-sm">
                {loc.place}
              </p>
              <p className="text-sm text-mid">{loc.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* MOCHO Locations Map */}
    <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white">
      <div className="p-5">
        <h3 className="text-lg font-semibold text-charcoal mb-2">
          Find MOCHO
        </h3>
        <p className="text-sm text-mid">
          Connecting and empowering mothers, children, girls and young
          people across Rusinga Island, Homa Bay and Nairobi.
        </p>
      </div>

      {/* Embedded Google Map */}
      <div className="w-full aspect-square">
        <iframe
          title="MOCHO locations in Rusinga Island, Homa Bay and Nairobi"
          src="https://maps.google.com/maps?q=Rusinga%20Island%2C%20Homa%20Bay%2C%20Kenya&t=&z=7&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      {/* Individual location links */}
      <div className="p-4 flex flex-wrap gap-2 border-t border-gray-100">
        <a
          href="https://www.google.com/maps/search/?api=1&query=Rusinga+Island%2C+Homa+Bay%2C+Kenya"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-[#C21845] hover:underline"
        >
          Rusinga Island ↗
        </a>

        <a
          href="https://www.google.com/maps/search/?api=1&query=Homa+Bay+Town%2C+Kenya"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-[#C21845] hover:underline"
        >
          Homa Bay ↗
        </a>

        <a
          href="https://www.google.com/maps/search/?api=1&query=Kayole%2C+Nairobi%2C+Kenya"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-[#C21845] hover:underline"
        >
          Nairobi — Kayole ↗
        </a>
      </div>
    </div>
  </div>
</section>

      {/* Team */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#E8194A" }}>
              Our Team
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-charcoal" style={{ fontFamily: "var(--font-display)" }}>
              The People Behind MOCHO
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-7">
            {team.map((member) => (
              <div key={member.id} className="group text-center">
                <div className="w-36 h-36 rounded-full overflow-hidden bg-gray-100 mx-auto mb-4 border-4 border-white shadow-sm">
                  <img
                   src={member.image}
                    alt={member.name}
                     className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                     loading="lazy"
                     decoding="async"
                      />
                      </div>
                <h3 className="font-semibold text-charcoal" style={{ fontFamily: "var(--font-display)" }}>
                  {member.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#E8194A" }}>
                  {member.role}
                </p>
                <p className="text-sm text-mid leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section
  className="py-20 px-4"
  style={{ backgroundColor: "#FFF7F9" }}
>
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#E8194A" }}>
            Partners & Supporters
          </p>
          <h2 className="text-3xl font-semibold text-#000000 mb-6" style={{ fontFamily: "var(--font-display)" }}>
            Building Change Together
          </h2>
          <p className="text-#000000/60 mb-14 max-w-lg mx-auto text-sm">
            MOCHO works with community partners, government bodies, civil society and development organizations. Partner logos and details will appear here.
          </p>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-5">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="aspect-3/2 rounded-xl border border-#000000 bg-white/5 flex items-center justify-center text-#000000/30 text-xs"
              >
                Partner {i + 1}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4" style={{ background: "#FFF0F4" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-charcoal mb-4" style={{ fontFamily: "var(--font-display)" }}>
            Ready to Support MOCHO?
          </h2>
          <p className="text-mid mb-8">Join us as a donor, volunteer, partner or advocate.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/donate"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-semibold text-white text-sm"
              style={{ background: "#E8194A" }}
            >
              Donate Today
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-semibold text-sm border-2"
              style={{ borderColor: "#E8194A", color: "#E8194A" }}
            >
              Contact MOCHO
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
