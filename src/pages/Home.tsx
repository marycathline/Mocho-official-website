
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { stats, programs, stories, news, IMAGES, galleryItems } from "@/data/content";
import StatCounter from "@/components/StatCounter";
import SEO from "@/components/SEO";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, visible } = useReveal();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

type SupportIconName = "heart" | "hands" | "handshake" | "megaphone";

function SupportIcon({ name }: { name: SupportIconName }) {
  const common = {
    width: 30,
    height: 30,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  return (
    <svg {...common}>
      {name === "heart" && (
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
      )}

      {name === "hands" && (
        <>
          <path d="M12 12V6a2 2 0 0 0-4 0v7" />
          <path d="M8 11V4a2 2 0 0 0-4 0v10l3 5a3 3 0 0 0 2.6 1.5H14a4 4 0 0 0 3.8-2.8l2-6a2 2 0 0 0-3.8-1.3L14 15" />
          <path d="M8 13l3 2" />
        </>
      )}

      {name === "handshake" && (
        <>
          <path d="m8 12 2 2a2 2 0 0 0 3 0l2-2" />
          <path d="m3 9 4-4 5 2 5-2 4 4-3 3-4-1-3 3-5-3Z" />
          <path d="m3 9-2 3 4 4 2-2" />
          <path d="m21 9 2 3-4 4-2-2" />
        </>
      )}

      {name === "megaphone" && (
        <>
          <path d="m3 11 18-7v14L3 11Z" />
          <path d="M11 14.1 13 21H8l-2-8" />
          <path d="M21 9a3 3 0 0 1 0 4" />
        </>
      )}
    </svg>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("All");

  const galleryTabs = [
    "All",
    "Photos",
    "Videos",
    "Events",
    "Training",
    "Outreach",
  ];

  const filteredGallery =
    activeTab === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeTab);

  return (
    <>
      <SEO
        title="MotherChild Health Organization | Maternal Health & Young Mothers in Kenya"
        description="MotherChild Health Organization (MOCHO) advocates for zero maternal mortality in Kenya. We support adolescent and young mothers through maternal health, reproductive health, digital skills, vocational training and economic empowerment."
        path="/"
      />

      <main>
        {/* HERO */}
        <section className="relative min-h-[95vh] flex items-end overflow-hidden bg-charcoal">
          <img
            src={IMAGES.hero}
            alt="A young mother holding her baby with warmth and hope"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/10" />

          <div className="absolute top-24 left-4 sm:left-8">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase"
              style={{ background: "#E8194A", color: "#fff" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Advocating for Zero Maternal Mortality Rate
            </div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pb-20 md:pb-28 w-full">
            <div className="max-w-3xl">
              <h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.08] mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Beyond Being a{" "}
                <span style={{ color: "#E8194A" }} className="italic">
                  Young Mother
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-white/80 leading-relaxed mb-10 max-w-xl">
                From surviving motherhood to building a livelihood.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/donate"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-white text-sm transition-all hover:scale-[1.03] active:scale-[0.98]"
                  style={{ background: "#E8194A" }}
                >
                  Support Our Work
                </Link>

                <Link
                  to="/programs"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-white text-sm border border-white/40 backdrop-blur-sm hover:bg-white/10 transition-all"
                >
                  Explore Our Programs
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* IMPACT STATS */}
        <section className="py-16 md:py-20 px-4" style={{ background: "#FFF0F4" }}>
          <div className="max-w-5xl mx-auto">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-mid mb-12">
              Our Impact at a Glance
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
              {stats.map((s) => (
                <StatCounter
                  key={s.label}
                  value={s.value}
                  suffix={s.suffix}
                  label={s.label}
                />
              ))}
            </div>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="py-20 md:py-28 px-4">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <Section>
              <div className="relative rounded-3xl overflow-hidden aspect-4/3 bg-gray-100">
                <img
                  src={IMAGES.motherChild1}
                  alt="MOCHO community work — mother and child"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />

                <div
                  className="absolute bottom-6 left-6 px-4 py-2 rounded-xl text-white text-sm font-medium backdrop-blur-sm"
                  style={{ background: "rgba(232,25,74,0.85)" }}
                >
                  Homa Bay County, Kenya
                </div>
              </div>
            </Section>

            <Section>
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: "#E8194A" }}
              >
                Who We Are
              </p>

              <h2
                className="text-3xl md:text-4xl font-semibold text-charcoal leading-tight mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                A Community Rooted in Care, Purpose and Hope
              </h2>

              <p className="text-mid leading-relaxed mb-4">
                MotherChild Health Organization (MOCHO) works with adolescent
                and young mothers who are at risk of being trapped in cycles of
                poverty and dependency. We help them build a pathway toward
                greater economic resilience. We start by addressing the health,
                psychosocial and care barriers that make it difficult for them
                to participate. We then help each mother identify an
                appropriate education, digital, vocational or entrepreneurship
                pathway and connect her to practical opportunities for
                employment or income generation. We continue supporting her
                through mentorship and follow-up rather than ending our
                relationship when training ends.
              </p>

              <p className="text-mid leading-relaxed mb-8">
                Our goal isn't simply to train young mothers. Our goal is to
                help them transition from vulnerability to opportunity, while
                improving the future of the children they are raising.
              </p>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 font-semibold text-sm group"
                style={{ color: "#E8194A" }}
              >
                Learn More About MOCHO
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </Section>
          </div>
        </section>

        {/* PROGRAMS */}
        <section className="py-20 md:py-28 px-4" style={{ background: "#FFF7F9" }}>
          <div className="max-w-7xl mx-auto">
            <Section>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-3"
                    style={{ color: "#E8194A" }}
                  >
                    Our Programs
                  </p>

                  <h2
                    className="text-3xl md:text-4xl font-semibold text-charcoal"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Six Pathways to Possibility
                  </h2>
                </div>

                <Link
                  to="/programs"
                  className="text-sm font-semibold flex items-center gap-2 group shrink-0"
                  style={{ color: "#E8194A" }}
                >
                  See All Programs
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </Section>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {programs.map((prog, i) => (
                <Section key={prog.id}>
                  <div
                    className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <div className="relative aspect-16/10 overflow-hidden bg-gray-100">
                      <img
                        src={prog.image}
                        alt={prog.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                    </div>

                    <div className="p-6">
                      <h3
                        className="text-lg font-semibold text-charcoal mb-2"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {prog.title}
                      </h3>

                      <p className="text-sm text-mid leading-relaxed mb-4">
                        {prog.description}
                      </p>

                      <Link
                        to={`/programs#${prog.id}`}
                        className="text-xs font-semibold uppercase tracking-wider flex items-center gap-2 group/link"
                        style={{ color: "#E8194A" }}
                      >
                        Learn More
                        <span className="transition-transform group-hover/link:translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </Section>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED PROGRAM */}
        <section className="py-20 md:py-28 px-4 bg-charcoal overflow-hidden">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <Section>
              <div className="relative rounded-3xl overflow-hidden aspect-4/3 bg-gray-900">
                <img
                  src={IMAGES.digitalSkills}
                  alt="Digital skills training for young mothers"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-linear-to-r from-black/30 to-transparent" />
              </div>
            </Section>

            <Section>
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: "#E8194A" }}
              >
                Featured Initiative
              </p>

              <h2
                className="text-3xl md:text-4xl font-semibold text-white leading-tight mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Digital Futures for Teen Mothers
              </h2>

              <p
                className="text-lg italic mb-6"
                style={{ color: "#E8194A", fontFamily: "var(--font-display)" }}
              >
                Empowered Mothers. Brighter Futures.
              </p>

              <p className="text-white/70 leading-relaxed mb-8">
                This initiative combines personal development, psychosocial
                support, financial literacy, digital skills, entrepreneurship,
                vocational pathways, mentorship and practical economic
                opportunities — giving young mothers the tools to shape their
                own futures.
              </p>

              <Link
                to="/programs#digital-skills"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white border border-white/30 hover:bg-white/10 transition-all"
              >
                Explore the Program
                <span>→</span>
              </Link>
            </Section>
          </div>
        </section>

        {/* IMPACT STORIES */}
        <section className="py-20 md:py-28 px-4">
          <div className="max-w-7xl mx-auto">
            <Section>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-3"
                    style={{ color: "#E8194A" }}
                  >
                    Stories of Resilience
                  </p>

                  <h2
                    className="text-3xl md:text-4xl font-semibold text-charcoal"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Voices from Our Community
                  </h2>
                </div>

                <Link
                  to="/stories"
                  className="text-sm font-semibold flex items-center gap-2 group shrink-0"
                  style={{ color: "#E8194A" }}
                >
                  Read Their Stories
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </Section>

            <div className="grid md:grid-cols-3 gap-6">
              {stories.map((story) => (
                <Section key={story.id}>
                  <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300">
                    <div className="p-6">
                      <span
                        className="inline-block px-3 py-0.5 rounded-full text-xs font-semibold mb-3"
                        style={{ background: "#FFF0F4", color: "#E8194A" }}
                      >
                        {story.program}
                      </span>

                      <p className="text-mid text-sm leading-relaxed mb-4 italic">
                        "{story.excerpt}"
                      </p>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-charcoal text-sm">
                            {story.name}
                          </p>
                          <p className="text-xs text-mid">{story.location}</p>
                        </div>

                        <Link
                          to="/stories"
                          className="text-xs font-semibold"
                          style={{ color: "#E8194A" }}
                        >
                          Read Story →
                        </Link>
                      </div>
                    </div>
                  </div>
                </Section>
              ))}
            </div>
          </div>
        </section>

        {/* LATEST NEWS */}
        <section className="py-20 md:py-28 px-4" style={{ background: "#FFF7F9" }}>
          <div className="max-w-7xl mx-auto">
            <Section>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-3"
                    style={{ color: "#E8194A" }}
                  >
                    Latest News & Stories
                  </p>

                  <h2
                    className="text-3xl md:text-4xl font-semibold text-charcoal"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    From the Field
                  </h2>
                </div>

                <Link
                  to="/stories"
                  className="text-sm font-semibold flex items-center gap-2 group shrink-0"
                  style={{ color: "#E8194A" }}
                >
                  View All Stories
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </Section>

            <div className="grid md:grid-cols-3 gap-6">
              {news.map((article) => (
                <Section key={article.id}>
                  <article className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300">
                    <div className="aspect-video overflow-hidden bg-gray-100">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                          style={{ background: "#FFF0F4", color: "#E8194A" }}
                        >
                          {article.category}
                        </span>
                        <span className="text-xs text-mid">{article.date}</span>
                      </div>

                      <h3
                        className="font-semibold text-charcoal leading-snug mb-2 text-base"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {article.title}
                      </h3>

                      <p className="text-sm text-mid leading-relaxed mb-4">
                        {article.excerpt}
                      </p>

                      <Link
                        to="/stories"
                        className="text-xs font-semibold flex items-center gap-1 group/link"
                        style={{ color: "#E8194A" }}
                      >
                        Read More
                        <span className="transition-transform group-hover/link:translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>
                  </article>
                </Section>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY PREVIEW */}
        <section className="py-20 md:py-28 px-4">
          <div className="max-w-7xl mx-auto">
            <Section>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-4">
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-3"
                    style={{ color: "#E8194A" }}
                  >
                    Media Gallery
                  </p>

                  <h2
                    className="text-3xl md:text-4xl font-semibold text-charcoal"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    See Our Work
                  </h2>
                </div>

                <Link
                  to="/media"
                  className="text-sm font-semibold flex items-center gap-2 group shrink-0"
                  style={{ color: "#E8194A" }}
                >
                  View Full Gallery
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>

              {/* Gallery filter tabs */}
              <div className="flex gap-2 flex-wrap mb-8">
                {galleryTabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                      activeTab === tab
                        ? "text-white"
                        : "text-mid bg-gray-100 hover:bg-gray-200"
                    }`}
                    style={activeTab === tab ? { background: "#E8194A" } : {}}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </Section>

            {/* Responsive four-column gallery preview */}
            <Section>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {filteredGallery.slice(0, 6).map((item) => (
                  <Link
                    key={item.id}
                    to="/media"
                    aria-label={`View gallery: ${item.caption}`}
                    className="group relative block aspect-4/3 w-full overflow-hidden rounded-xl bg-gray-100"
                  >
                    <img
                      src={item.src}
                      alt={item.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                      <p className="text-white text-xs sm:text-sm font-medium leading-tight">
                        {item.caption}
                      </p>
                    </div>
                  </Link>
                ))}

                {filteredGallery.length === 0 && (
                  <p className="text-sm text-mid col-span-full">
                    No media available in this category yet.
                  </p>
                )}
              </div>
            </Section>
          </div>
        </section>

        {/* GET INVOLVED */}
        <section className="py-20 md:py-28 px-4 bg-charcoal">
          <div className="max-w-5xl mx-auto text-center">
            <Section>
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: "#E8194A" }}
              >
                Get Involved
              </p>

              <h2
                className="text-3xl md:text-4xl font-semibold text-white mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                There Are Many Ways to Stand With a Young Mother
              </h2>

              <p className="text-white/60 mb-14 max-w-xl mx-auto">
                Whether you give, volunteer, partner or campaign, your support
                changes real lives.
              </p>
            </Section>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: "heart" as const,
                  title: "Donate",
                  desc: "Help provide resources and opportunities for young mothers.",
                  cta: "Donate Today",
                  to: "/donate",
                },
                {
                  icon: "hands" as const,
                  title: "Volunteer",
                  desc: "Share your skills, time and expertise with MOCHO.",
                  cta: "Become a Volunteer",
                  to: "/get-involved",
                },
                {
                  icon: "handshake" as const,
                  title: "Partner With Us",
                  desc: "Work with MOCHO on programs, campaigns and initiatives.",
                  cta: "Partner With MOCHO",
                  to: "/get-involved",
                },
                {
                  icon: "megaphone" as const,
                  title: "Support a Campaign",
                  desc: "Help us raise awareness and mobilize resources for mothers and children.",
                  cta: "Support Our Campaigns",
                  to: "/get-involved",
                },
              ].map((card) => (
                <Section key={card.title}>
                  <div className="p-6 rounded-2xl border border-white/10 bg-white/5 text-left hover:bg-white/10 transition-all">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 text-[#FF7A9B] flex items-center justify-center mb-5">
                      <SupportIcon name={card.icon} />
                    </div>

                    <h3
                      className="font-semibold text-white mb-2"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {card.title}
                    </h3>

                    <p className="text-sm text-white/60 mb-5 leading-relaxed">
                      {card.desc}
                    </p>

                    <Link
                      to={card.to}
                      className="text-xs font-semibold uppercase tracking-wider flex items-center gap-2 group"
                      style={{ color: "#FF7A9B" }}
                    >
                      {card.cta}
                      <span className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </Section>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
