
import { useEffect, useState } from "react";
import { stories, news, type NewsArticle } from "@/data/content";

// News category filters
const categories = [
  "All",
  "Field Updates",
  "Impact Stories",
  "Maternal Health",
  "Digital Skills",
  "Young Mothers",
  "Economic Empowerment",
  "Events & Partnerships",
];

// Convert existing and incoming categories into the website's filter structure
const getDisplayCategory = (category: string) => {
  const normalized = category.trim().toLowerCase();

  const categoryMap: Record<string, string> = {
    "community outreach": "Field Updates",
    "field update": "Field Updates",
    "field updates": "Field Updates",

    "events": "Events & Partnerships",
    "partnerships": "Events & Partnerships",
    "events & partnerships": "Events & Partnerships",

    "impact story": "Impact Stories",
    "impact stories": "Impact Stories",

    "maternal health": "Maternal Health",
    "maternal health and wellbeing": "Maternal Health",
    "maternal and reproductive health": "Maternal Health",

    "digital skills": "Digital Skills",

    "young mother": "Young Mothers",
    "young mothers": "Young Mothers",

    "economic empowerment": "Economic Empowerment",
    "economic empowerment and community development": "Economic Empowerment",
  };

  return categoryMap[normalized] || category;
};

export default function Stories() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedArticle, setSelectedArticle] =
    useState<NewsArticle | null>(null);

  // Close the article window when the Escape key is pressed
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedArticle(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Search and filter articles
  const filteredNews = news.filter((article) => {
    const displayCategory = getDisplayCategory(article.category);
    const searchTerm = search.trim().toLowerCase();

    const matchCat =
      activeCategory === "All" ||
      displayCategory === activeCategory;

    const searchableText = [
      article.title,
      article.excerpt,
      article.category,
      displayCategory,
      article.author,
      article.date,
      ...(article.content || []),
    ]
      .join(" ")
      .toLowerCase();

    const matchSearch =
      searchTerm === "" || searchableText.includes(searchTerm);

    return matchCat && matchSearch;
  });

  return (
    <main className="pt-20">

      {/* Hero */}
      <section
        className="py-20 px-4"
        style={{ background: "#FFF0F4" }}
      >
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

      {/* News, Stories & Insights */}
      <section
        className="py-20 px-4"
        style={{ background: "#FFF7F9" }}
      >
        <div className="max-w-7xl mx-auto">

          {/* Heading and Search */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <h2
              className="text-2xl font-semibold text-charcoal"
              style={{ fontFamily: "var(--font-display)" }}
            >
              News, Stories & Insights
            </h2>

            <div className="w-full md:max-w-xs">
              <input
                type="search"
                placeholder="Search stories, topics, categories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand bg-white"
                aria-label="Search news and stories"
              />
            </div>

          </div>

          {/* Introductory description */}
          <p className="text-mid text-sm md:text-base italic leading-relaxed mt-4 mb-8 max-w-3xl">
            Discover the latest updates, stories of transformation, community
            initiatives and insights from MOCHO's work.
          </p>

          {/* Category filters */}
          <div className="flex gap-2 flex-wrap mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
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

          {/* Results count */}
          <p className="text-xs text-mid mb-5">
            Showing {filteredNews.length}{" "}
            {filteredNews.length === 1 ? "article" : "articles"}
          </p>

          {/* Articles */}
          {filteredNews.length === 0 ? (
            <div className="text-center py-16 text-mid">

              <p className="font-medium text-charcoal mb-2">
                No articles found
              </p>

              <p className="text-sm">
                Try another search term or select a different category.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                className="mt-5 text-sm font-semibold underline"
                style={{ color: "#E8194A" }}
              >
                Clear search and filters
              </button>

            </div>
          ) : (

            <div className="grid md:grid-cols-3 gap-6">
              {filteredNews.map((article) => (
                <article
                  key={article.id}
                  className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all flex flex-col"
                >

                  {/* Article image */}
                  <div className="aspect-video overflow-hidden bg-gray-100">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Article details */}
                  <div className="p-6 flex flex-col flex-1">

                    <div className="flex items-center gap-3 mb-3 flex-wrap">

                      <span
                        className="text-xs font-semibold px-2.5 py-1 rounded-full"
                        style={{
                          background: "#FFF0F4",
                          color: "#E8194A",
                        }}
                      >
                        {getDisplayCategory(article.category)}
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

                    <div className="mt-auto pt-2">

                      <p className="text-xs text-mid mb-4">
                        By {article.author}
                      </p>

                      <button
                        onClick={() => setSelectedArticle(article)}
                        className="text-sm font-semibold transition-colors hover:underline"
                        style={{ color: "#E8194A" }}
                      >
                        Read Article →
                      </button>

                    </div>

                  </div>
                </article>
              ))}
            </div>

          )}

        </div>
      </section>

      {/* Full Article Reading Window */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-title"
            className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Article image */}
            <div className="relative">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-56 md:h-72 object-cover"
              />

              <button
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 bg-white text-charcoal rounded-full px-4 py-2 text-sm font-semibold shadow-md hover:bg-gray-100"
              >
                Close
              </button>
            </div>

            {/* Article content */}
            <div className="p-6 md:p-10">

              <div className="flex items-center gap-3 flex-wrap mb-4">

                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{
                    background: "#FFF0F4",
                    color: "#E8194A",
                  }}
                >
                  {getDisplayCategory(selectedArticle.category)}
                </span>

                <span className="text-xs text-mid">
                  {selectedArticle.date}
                </span>

              </div>

              <h2
                id="article-title"
                className="text-2xl md:text-3xl font-semibold text-charcoal leading-tight mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {selectedArticle.title}
              </h2>

              <p className="text-sm text-mid mb-7">
                By {selectedArticle.author}
              </p>

              <div className="space-y-5 text-mid leading-relaxed text-sm md:text-base">
                {(selectedArticle.content || [selectedArticle.excerpt]).map(
                  (paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  )
                )}
              </div>

              <div className="border-t border-gray-100 mt-8 pt-6">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="text-sm font-semibold hover:underline"
                  style={{ color: "#E8194A" }}
                >
                  ← Back to News & Stories
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </main>
  );
}
