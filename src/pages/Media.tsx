
import { useEffect, useState } from "react";
import { galleryItems, albums } from "@/data/content";
import type { GalleryItem } from "@/data/content";

const tabs = [
  "All",
  "Photos",
  "Videos",
  "Events",
  "Training",
  "Outreach",
];

const ITEMS_PER_PAGE = 12;

// Connect each album to its corresponding gallery category
const albumCategories: Record<string, string> = {
  "Young Mothers Empowerment": "Photos",
  "Digital Skills Training": "Training",
  "Community Outreach": "Outreach",
  "Maternal Health Activities": "Photos",
  "Events & Graduation": "Events",
  "Field Visits": "Outreach",
};

function Lightbox({
  item,
  onClose,
  onPrev,
  onNext,
}: {
  item: GalleryItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div
      className="lightbox-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Media viewer"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous image"
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-all text-2xl z-10"
      >
        ‹
      </button>

      <div
        className="relative max-w-5xl w-full mx-12 sm:mx-16"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close media viewer"
          className="absolute -top-12 right-0 text-white/70 hover:text-white text-sm flex items-center gap-2"
        >
          Close ✕
        </button>

        {item.mediaType === "video" ? (
          <video
            src={item.src}
            controls
            autoPlay
            className="w-full rounded-xl max-h-[70vh] bg-black"
          />
        ) : (
          <img
            src={item.src}
            alt={item.caption}
            decoding="async"
            className="w-full rounded-xl object-contain max-h-[70vh]"
          />
        )}

        <div className="bg-black/60 rounded-b-xl px-4 sm:px-6 py-4 text-white">
          <p className="font-medium mb-2">{item.caption}</p>

          <div className="flex flex-wrap gap-3 sm:gap-4 text-xs text-white/60">
            {item.date && <span>{item.date}</span>}
            {item.location && <span>{item.location}</span>}
            <span>{item.category}</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-all text-2xl z-10"
      >
        ›
      </button>
    </div>
  );
}

export default function Media() {
  const [activeTab, setActiveTab] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<"gallery" | "albums">("gallery");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const allMedia: GalleryItem[] = galleryItems;

  // Filter gallery items based on the selected category.
  const filtered: GalleryItem[] = (() => {
    switch (activeTab) {
      case "All":
        return allMedia;

      case "Photos":
        return allMedia.filter((item) => item.mediaType !== "video");

      case "Videos":
        return allMedia.filter((item) => item.mediaType === "video");

      default:
        return allMedia.filter((item) => item.category === activeTab);
    }
  })();

  // Only show the current page of filtered items.
  const visibleItems = filtered.slice(0, visibleCount);

  // Reset pagination and close lightbox when category changes.
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
    setLightboxIndex(null);
  }, [activeTab]);

  // Lightbox controls.
  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevImage = () => {
    setLightboxIndex((previous) =>
      previous !== null && filtered.length > 0
        ? (previous - 1 + filtered.length) % filtered.length
        : null
    );
  };

  const nextImage = () => {
    setLightboxIndex((previous) =>
      previous !== null && filtered.length > 0
        ? (previous + 1) % filtered.length
        : null
    );
  };

  // Open an album and show its related category.
  const openAlbum = (album: (typeof albums)[number]) => {
    const category = albumCategories[album.title] ?? "All";

    setActiveTab(category);
    setViewMode("gallery");
    setLightboxIndex(null);
  };

  // Keep filter counts consistent with gallery filtering.
  const getTabCount = (tab: string): number => {
    if (tab === "All") return allMedia.length;

    if (tab === "Photos") {
      return allMedia.filter((item) => item.mediaType !== "video").length;
    }

    if (tab === "Videos") {
      return allMedia.filter((item) => item.mediaType === "video").length;
    }

    return allMedia.filter((item) => item.category === tab).length;
  };

  return (
    <main className="pt-20">
      {/* HERO */}
      <section
        className="py-16 px-4"
        style={{ background: "#FFF0F4" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "#E8194A" }}
          >
            Media Gallery
          </p>

          <h1
            className="text-4xl md:text-5xl font-semibold text-charcoal mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            See Our Work
          </h1>

          <p className="text-mid text-lg max-w-xl mx-auto">
            A growing visual archive of MOCHO's community work,
            training, outreach, events and the lives we touch every day.
          </p>
        </div>
      </section>

      {/* MEDIA CONTENT */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">

          {/* VIEW TOGGLE AND FILTERS */}
          <div className="flex flex-col gap-5 mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => setViewMode("gallery")}
                  aria-pressed={viewMode === "gallery"}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    viewMode === "gallery"
                      ? "bg-charcoal text-white"
                      : "text-mid bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  Gallery
                </button>

                <button
                  type="button"
                  onClick={() => setViewMode("albums")}
                  aria-pressed={viewMode === "albums"}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    viewMode === "albums"
                      ? "bg-charcoal text-white"
                      : "text-mid bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  Albums
                </button>
              </div>

              <p className="text-sm text-mid">
                {allMedia.length} media items available
              </p>
            </div>

            {viewMode === "gallery" && (
              <div className="flex gap-2 flex-wrap">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    aria-pressed={activeTab === tab}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                      activeTab === tab
                        ? "text-white"
                        : "text-mid bg-gray-100 hover:bg-gray-200"
                    }`}
                    style={
                      activeTab === tab
                        ? { background: "#E8194A" }
                        : {}
                    }
                  >
                    {tab}
                    <span className="ml-2 opacity-70">
                      {getTabCount(tab)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* GALLERY VIEW */}
          {viewMode === "gallery" && (
            <>
              {visibleItems.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                  {visibleItems.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openLightbox(index)}
                      aria-label={`View media: ${item.caption}`}
                      className="group relative aspect-4/3 w-full overflow-hidden rounded-xl bg-gray-100 text-left cursor-pointer"
                    >
                      {item.mediaType === "video" ? (
                        <video
                          src={item.src}
                          muted
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <img
                          src={item.src}
                          alt={item.caption}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}

                      {/* HOVER CAPTION */}
                      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 sm:p-4">
                        <div>
                          <p className="text-white text-xs sm:text-sm font-medium leading-tight">
                            {item.caption}
                          </p>

                          {item.date && (
                            <p className="text-white/70 text-xs mt-1">
                              {item.date}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* VIDEO LABEL */}
                      {item.mediaType === "video" && (
                        <span className="absolute top-3 right-3 bg-black/60 text-white rounded-full px-3 py-1 text-xs">
                          ▶ Video
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 text-mid">
                  <div className="text-5xl mb-4">
                    {activeTab === "Videos" ? "🎬" : "📷"}
                  </div>

                  <h3 className="text-lg font-semibold text-charcoal mb-2">
                    No {activeTab.toLowerCase()} available yet
                  </h3>

                  <p className="text-sm">
                    Check back soon for more MOCHO updates.
                  </p>
                </div>
              )}

              {/* LOAD MORE */}
              {visibleCount < filtered.length && (
                <div className="text-center mt-12">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((count) => count + ITEMS_PER_PAGE)
                    }
                    className="px-8 py-3 rounded-full border-2 text-sm font-semibold transition-all hover:bg-[#E8194A] hover:text-white"
                    style={{
                      borderColor: "#E8194A",
                      color: "#E8194A",
                    }}
                  >
                    Load More Media
                  </button>
                </div>
              )}

              <p className="text-xs text-mid text-center mt-5">
                Showing {visibleItems.length} of {filtered.length} items
              </p>
            </>
          )}

          {/* ALBUMS VIEW */}
          {viewMode === "albums" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {albums.map((album) => {
                const category =
                  albumCategories[album.title] ?? "All";

                const albumCount = getTabCount(category);

                return (
                  <button
                    key={album.id}
                    type="button"
                    onClick={() => openAlbum(album)}
                    className="group text-left rounded-2xl overflow-hidden border border-gray-100 bg-white hover:shadow-md transition-all"
                  >
                    <div className="aspect-4/3 overflow-hidden bg-gray-100 relative">
                      <img
                        src={album.cover}
                        alt={album.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all" />

                      <div
                        className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-xs font-semibold text-white"
                        style={{ background: "#E8194A" }}
                      >
                        {albumCount} items
                      </div>
                    </div>

                    <div className="p-4">
                      <h3
                        className="font-semibold text-charcoal"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {album.title}
                      </h3>

                      <p className="text-xs text-mid mt-1">
                        View album →
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <Lightbox
          item={filtered[lightboxIndex]}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </main>
  );
}
