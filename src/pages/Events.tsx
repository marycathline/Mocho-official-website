import { useState } from "react";
import { events } from "@/data/content";

type Status = "Upcoming" | "Ongoing" | "Completed";

const statusColors: Record<Status, { bg: string; text: string }> = {
  Upcoming: { bg: "#FFF0F4", text: "#E8194A" },
  Ongoing: { bg: "#FFF8E1", text: "#F59E0B" },
  Completed: { bg: "#F0FFF4", text: "#16A34A" },
};

export default function Events() {
  const [filter, setFilter] = useState<"All" | Status>("All");

  const filtered = filter === "All" ? events : events.filter((e) => e.status === filter);
  const upcoming = events.filter((e) => e.status === "Upcoming")[0];

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="py-16 px-4" style={{ background: "#FFF0F4" }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#E8194A" }}>
            Events
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold text-charcoal mb-4" style={{ fontFamily: "var(--font-display)" }}>
            Join MOCHO in the Field
          </h1>
          <p className="text-mid text-lg max-w-xl mx-auto">
            Trainings, graduations, campaigns and community events — happening across Kenya.
          </p>
        </div>
      </section>

      {/* Featured upcoming event */}
      {upcoming && (
        <section className="py-16 px-4 bg-charcoal">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-3xl overflow-hidden aspect-4/3 bg-gray-800">
              <img src={upcoming.image} alt={upcoming.title} className="w-full h-full object-cover opacity-80" />
            </div>
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6 text-white" style={{ background: "#E8194A" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                Featured Upcoming Event
              </span>
              <h2 className="text-3xl font-semibold text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
                {upcoming.title}
              </h2>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-3 text-white/70 text-sm">
                  <span>📅</span><span>{upcoming.date}</span>
                </div>
                <div className="flex items-center gap-3 text-white/70 text-sm">
                  <span>⏰</span><span>{upcoming.time}</span>
                </div>
                <div className="flex items-center gap-3 text-white/70 text-sm">
                  <span>📍</span><span>{upcoming.location}</span>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-8">{upcoming.description}</p>
              <button
                className="px-7 py-3.5 rounded-full font-semibold text-sm text-white"
                style={{ background: "#E8194A" }}
              >
                Register for This Event
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Event list */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h2 className="text-2xl font-semibold text-charcoal" style={{ fontFamily: "var(--font-display)" }}>
              All Events
            </h2>
            <div className="flex gap-2">
              {(["All", "Upcoming", "Ongoing", "Completed"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    filter === s ? "text-white" : "text-mid bg-gray-100 hover:bg-gray-200"
                  }`}
                  style={filter === s ? { background: "#E8194A" } : {}}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-mid">
              <div className="text-4xl mb-4">📅</div>
              <p>No events in this category.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((event) => (
                <div key={event.id} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all">
                  <div className="aspect-video overflow-hidden bg-gray-100 relative">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <span
                      className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: statusColors[event.status].bg,
                        color: statusColors[event.status].text,
                      }}
                    >
                      {event.status}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-charcoal mb-3 text-base leading-snug" style={{ fontFamily: "var(--font-display)" }}>
                      {event.title}
                    </h3>
                    <div className="space-y-1.5 mb-4">
                      <div className="flex items-center gap-2 text-xs text-mid">
                        <span>📅</span><span>{event.date} · {event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-mid">
                        <span>📍</span><span>{event.location}</span>
                      </div>
                    </div>
                    <p className="text-sm text-mid leading-relaxed mb-4">{event.description}</p>
                    {event.status === "Upcoming" && (
                      <button
                        className="w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
                        style={{ background: "#E8194A" }}
                      >
                        Register Now
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
