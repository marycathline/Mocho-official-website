
import { useState } from "react";
import { stories, news } from "@/data/content";

const categories = [
  "All",
  "Community Outreach",
  "Maternal Health",
  "Digital Skills",
  "Young Mothers",
  "Economic Empowerment",
  "Events",
  "Partnerships",
];

export default function Stories() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredNews = news.filter((a) => {
    const matchCat =
      activeCategory === "All" || a.category === activeCategory;

    const matchSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase());

    return matchCat && matchSearch;
  });

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="py-20 px-4" style={{ background: "#FFF0F4" }}>
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "#E8194A" }}
          >
            Stories & News
          </p>

          <h1
            className="text-4xl md:text-5xl font-semibold text-charcoal mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Stories of Resilience
          </h1>

          <p className="text-mid text-lg max-w-xl mx-auto">
            Real voices from young mothers and girls building brighter futures
            with MOCHO.
          </p>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-2xl font-semibold text-charcoal mb-10"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Voices from Our Community
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            {stories.map((story) => (
              <div
                key={story.id}
                className="bg-white rounded-2xl border border-gray-100 hover:shadow-md transition-all"
              >
                <div className="p-6">
                  <span
                    className="inline-block px-3 py-0.5 rounded-full text-xs font-semibold mb-3"
                    style={{
                      background: "#FFF0F4",
                      color: "#E8194A",
                    }}
                  >
                    {story.program}
                  </span>

                  <p className="text-mid text-sm italic leading-relaxed mb-6">
                    "{story.excerpt}"
                  </p>

                  <div>
                    <p className="font-semibold text-charcoal text-sm">
                      {story.name}
                    </p>

                    <p className="text-xs text-mid mt-1">
                      {story.location} · {story.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>


        </div>
      </section>

      {/* News & Articles */}
      <section className="py-20 px-4" style={{ background: "#FFF7F9" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center gap-6 mb-10">
            <h2
              className="text-2xl font-semibold text-charcoal flex-1"
              style={{ fontFamily: "var(--font-display)" }}
            >
              News & Updates from the Field
            </h2>

            {/* Search */}
            <div className="relative max-w-xs w-full">
              <input
                type="search"
                placeholder="Search stories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-4 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand bg-white"
              />
            </div>
          </div>

          {/* Category filter */}
          <div className="flex gap-2 flex-wrap mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "text-white"
                    : "text-mid bg-white border border-gray-200 hover:border-gray-300"
                }`}
                style={
                  activeCategory === cat
                    ? { background: "#E8194A" }
                    : {}
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredNews.length === 0 ? (
            <div className="text-center py-16 text-mid">
              <p className="font-medium text-charcoal mb-1">
                No articles found
              </p>
              <p className="text-sm">
                Try a different category or search term.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {filteredNews.map((article) => (
                <article
                  key={article.id}
                  className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all"
                >
                  <div className="aspect-video overflow-hidden bg-gray-100">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                        style={{
                          background: "#FFF0F4",
                          color: "#E8194A",
                        }}
                      >
                        {article.category}
                      </span>

                      <span className="text-xs text-mid">
                        {article.date}
                      </span>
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

                    <p className="text-xs text-mid">
                      By {article.author}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
