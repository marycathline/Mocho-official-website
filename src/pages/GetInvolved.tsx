import { Link } from "react-router-dom";
import { IMAGES } from "@/data/content";

export default function GetInvolved() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 overflow-hidden bg-charcoal">
        <img
          src={IMAGES.handshake}
          alt="Community support"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#E8194A" }}>
            Get Involved
          </p>
          <h1 className="text-4xl md:text-6xl font-semibold text-white leading-tight mb-6" style={{ fontFamily: "var(--font-display)" }}>
            There Are Many Ways to Stand With a Young Mother
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Whether you give your time, your expertise, your resources or your voice, you can make a real difference.
          </p>
        </div>
      </section>

      {/* Four Ways */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {[
            {
              icon: "💖",
              title: "Donate",
              desc: "Financial support enables MOCHO to deliver programs, reach more communities, and sustain our work for the long term. Every contribution large or small directly impacts the lives of young mothers and adolescent girls.",
              items: ["Fund digital skills training", "Support menstrual health campaigns", "Cover counselling and psychosocial support", "Enable community outreach missions"],
              cta: "Donate Today",
              to: "/donate",
              primary: true,
            },
            {
              icon: "🙌",
              title: "Volunteer",
              desc: "Share your skills, time and expertise with MOCHO. We welcome professionals, community advocates, students and committed individuals who want to contribute meaningfully.",
              items: ["Digital skills trainers", "Health professionals", "Communication & storytelling", "Community mobilizers", "Administrative support"],
              cta: "Apply to Volunteer",
              to: "/contact",
              primary: false,
            },
            {
              icon: "🤝",
              title: "Partner With MOCHO",
              desc: "We partner with NGOs, government agencies, development partners, private sector organizations and community-based organizations aligned with our mission.",
              items: ["Program co-delivery", "Research & evaluation", "Resource mobilization", "Campaigns & advocacy", "Capacity building"],
              cta: "Explore Partnership",
              to: "/contact",
              primary: false,
            },
            {
              icon: "📣",
              title: "Support a Campaign",
              desc: "MOCHO runs targeted community campaigns around menstrual health, maternal health awareness, digital literacy and more. Join a campaign and help mobilize resources and reach.",
              items: ["Menstrual Health Campaign", "Zero Maternal Mortality Campaign", "Digital Access for Mothers", "Safe Motherhood Awareness"],
              cta: "Join a Campaign",
              to: "/contact",
              primary: false,
            },
          ].map((card) => (
            <div key={card.title} className="mb-12 grid md:grid-cols-2 gap-10 items-start py-12 border-b border-gray-100 last:border-0">
              <div>
                <div className="text-4xl mb-4">{card.icon}</div>
                <h2 className="text-3xl font-semibold text-charcoal mb-4" style={{ fontFamily: "var(--font-display)" }}>
                  {card.title}
                </h2>
                <p className="text-mid leading-relaxed mb-6">{card.desc}</p>
                <Link
                  to={card.to}
                  className={`inline-flex items-center px-7 py-3.5 rounded-full font-semibold text-sm transition-all hover:scale-[1.03] ${
                    card.primary ? "text-white" : "border-2"
                  }`}
                  style={
                    card.primary
                      ? { background: "#E8194A" }
                      : { borderColor: "#E8194A", color: "#E8194A" }
                  }
                >
                  {card.cta}
                </Link>
              </div>
              <div className="bg-subtle rounded-2xl p-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-mid mb-4">How You Can Help</p>
                <ul className="space-y-3">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-charcoal">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#E8194A" }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="py-16 px-4" style={{ background: "#E8194A" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
            Ready to Make a Difference?
          </h2>
          <p className="text-white/80 mb-8">Contact our team and we will find the best way for you to contribute.</p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-semibold text-sm bg-white"
            style={{ color: "#E8194A" }}
          >
            Contact MOCHO
          </Link>
        </div>
      </section>
    </main>
  );
}
