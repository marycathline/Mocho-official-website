import { Link } from "react-router-dom";
import { stats, stories, IMAGES } from "@/data/content";
import StatCounter from "@/components/StatCounter";

const outcomes = [
  { label: "Young mothers who completed digital skills training reported new income streams", value: "78%", icon: "📈" },
  { label: "Participants who said they felt more confident managing their health after MOCHO support", value: "91%", icon: "💪" },
  { label: "Adolescent girls reached with menstrual hygiene education and supplies", value: "120+", icon: "🌸" },
  { label: "Community health referrals facilitated through MOCHO outreach", value: "60+", icon: "🏥" },
];

const reports = [
  { title: "MOCHO Annual Report 2023", year: "2023", category: "Annual Report", size: "2.4 MB" },
  { title: "Digital Skills Program Report — Cohort 1", year: "2024", category: "Program Report", size: "1.1 MB" },
  { title: "Community Outreach Impact Summary — Homa Bay 2023", year: "2023", category: "Program Report", size: "890 KB" },
  { title: "MOCHO Organizational Profile", year: "2024", category: "Brochure", size: "3.2 MB" },
];

export default function Impact() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 overflow-hidden" style={{ background: "#E8194A" }}>
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4 text-white/70">
            Our Impact
          </p>
          <h1
            className="text-4xl md:text-6xl font-semibold text-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Measuring Change,<br />One Life at a Time
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Every number represents a real person, a young mother who found her confidence, a girl who learned her rights, a community that became stronger.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-semibold text-charcoal" style={{ fontFamily: "var(--font-display)" }}>
              Our Reach
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-20 px-4" style={{ background: "#FFF7F9" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#E8194A" }}>
              Community Outcomes
            </p>
            <h2 className="text-3xl font-semibold text-charcoal" style={{ fontFamily: "var(--font-display)" }}>
              What We Do, What Changes
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {outcomes.map((o) => (
              <div key={o.label} className="bg-white rounded-2xl p-7 border border-gray-100 flex gap-5 items-start">
                <div className="text-3xl">{o.icon}</div>
                <div>
                  <div
                    className="text-4xl font-bold mb-2"
                    style={{ fontFamily: "var(--font-display)", color: "#E8194A" }}
                  >
                    {o.value}
                  </div>
                  <p className="text-sm text-mid leading-relaxed">{o.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories of Change */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#E8194A" }}>
                Stories of Change
              </p>
              <h2 className="text-3xl font-semibold text-charcoal" style={{ fontFamily: "var(--font-display)" }}>
                Voices from the Field
              </h2>
            </div>
            <Link to="/stories" className="text-sm font-semibold flex items-center gap-2 group" style={{ color: "#E8194A" }}>
              Read All Stories
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {stories.map((story) => (
              <div key={story.id} className="bg-white rounded-2xl border border-gray-100 p-7">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 mb-4">
                  <img src={story.image} alt={story.name} className="w-full h-full object-cover" />
                </div>
                <p className="text-mid text-sm italic leading-relaxed mb-4">"{story.excerpt}"</p>
                <p className="font-semibold text-charcoal text-sm">{story.name}</p>
                <p className="text-xs text-mid">{story.location} · {story.program}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reports */}
      <section className="py-20 px-4 bg-charcoal">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#E8194A" }}>
              Reports & Publications
            </p>
            <h2 className="text-3xl font-semibold text-white" style={{ fontFamily: "var(--font-display)" }}>
              Transparency & Evidence
            </h2>
            <p className="text-white/60 mt-3 text-sm">Download our reports, program evaluations and publications.</p>
          </div>

          {/* Filters */}
          <div className="flex gap-2 flex-wrap mb-8">
            {["All", "Annual Report", "Program Report", "Brochure", "Research"].map((f) => (
              <button
                key={f}
                className="px-4 py-1.5 rounded-full text-sm text-white/60 bg-white/10 hover:bg-white/20 transition-all"
              >
                {f}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {reports.map((r) => (
              <div
                key={r.title}
                className="flex items-center justify-between gap-4 p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-white font-bold text-xs"
                    style={{ background: "#E8194A" }}
                  >
                    PDF
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-white text-sm truncate">{r.title}</p>
                    <p className="text-xs text-white/50">{r.category} · {r.year} · {r.size}</p>
                  </div>
                </div>
                <button className="shrink-0 text-xs font-semibold px-4 py-2 rounded-full border border-white/20 text-white/70 hover:text-white hover:border-white/50 transition-all">
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
