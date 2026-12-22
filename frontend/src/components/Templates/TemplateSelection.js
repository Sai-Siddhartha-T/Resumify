import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Heart,
  ShieldCheck,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  LayoutGrid,
} from "lucide-react";
import {
  TEMPLATES_REGISTRY,
  TEMPLATE_CATEGORIES,
} from "../../data/templatesRegistry";

const FAV_KEY = "resumify_favorite_templates_v1";

const MiniPreview = ({ tpl }) => {
  const isSidebarLeft = tpl.layout === "sidebar-left";
  const isSidebarRight = tpl.layout === "sidebar-right";
  const isBanner = tpl.layout === "banner" || tpl.headerStyle === "banner";
  const isAcademic = tpl.layout === "academic";
  const sidebarBg = tpl.accent === "#2563eb" ? "#0f172a" : tpl.accent;

  // Editorial Magazine Banner Archetype (Bottom-Left Benchmark)
  if (isBanner) {
    return (
      <div
        className="flex h-48 w-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-inner transition group-hover:shadow-md"
        style={{ fontFamily: tpl.font }}
      >
        <div
          className="border-b px-3 py-3"
          style={{ backgroundColor: "#faf6f0", borderColor: "#e6dfd3" }}
        >
          <div className="h-1 w-10 rounded" style={{ backgroundColor: "#b48a3c" }} />
          <div
            className="mt-1.5 h-3 w-28 rounded"
            style={{ backgroundColor: tpl.accent }}
          />
          <div className="my-1.5 h-[1px] w-14" style={{ backgroundColor: "#b48a3c" }} />
          <div className="h-1.5 w-20 rounded bg-slate-500/70" />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-3">
          <div className="h-1.5 w-14 rounded" style={{ backgroundColor: tpl.accent, opacity: 0.75 }} />
          <div className="h-1.5 w-full rounded bg-slate-100" />
          <div className="h-1.5 w-5/6 rounded bg-slate-100" />
          <div className="mt-1 h-1.5 w-16 rounded" style={{ backgroundColor: tpl.accent, opacity: 0.75 }} />
          <div className="h-1.5 w-full rounded bg-slate-200/80" />
          <div className="h-1.5 w-4/5 rounded bg-slate-100" />
        </div>
      </div>
    );
  }

  // Academic Hanging-Date Archetype (Bottom-Right Benchmark)
  if (isAcademic) {
    return (
      <div
        className="flex h-48 w-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white p-3 shadow-inner transition group-hover:shadow-md"
        style={{ fontFamily: "'Merriweather', Georgia, serif" }}
      >
        <div className="border-b border-slate-900 pb-2 text-center">
          <div className="mx-auto h-2 w-20 rounded bg-slate-900" />
          <div className="mx-auto mt-1 h-1 w-14 rounded bg-slate-500" />
          <div className="mx-auto mt-1 h-1 w-16 rounded bg-slate-400" />
        </div>
        <div className="mt-2.5 space-y-2">
          <div className="h-1 w-12 rounded bg-slate-800" />
          <div className="grid grid-cols-4 gap-1.5">
            <div className="h-1.5 rounded bg-slate-400" />
            <div className="col-span-3 space-y-1">
              <div className="h-1.5 w-full rounded bg-slate-700" />
              <div className="h-1 w-4/5 rounded bg-slate-200" />
              <div className="h-1 w-3/5 rounded bg-slate-100" />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            <div className="h-1.5 rounded bg-slate-400" />
            <div className="col-span-3 space-y-1">
              <div className="h-1.5 w-5/6 rounded bg-slate-700" />
              <div className="h-1 w-3/4 rounded bg-slate-200" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex h-48 w-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-inner transition group-hover:shadow-md"
      style={{ fontFamily: tpl.font }}
    >
      <div
        className={`flex flex-1 gap-2 ${
          isSidebarRight ? "flex-row-reverse" : "flex-row"
        }`}
      >
        {(isSidebarLeft || isSidebarRight) && (
          <div
            className="flex w-[34%] flex-col gap-1.5 p-2"
            style={{ backgroundColor: sidebarBg }}
          >
            <div className="mx-auto h-7 w-7 rounded-sm border border-white/70 bg-white/15" />
            <div className="mt-1 h-1 w-full rounded bg-white/30" />
            <div className="h-1 w-5/6 rounded bg-white/30" />
            <div className="mt-2 h-1 w-10 rounded bg-white/80" />
            <div className="h-1 w-full overflow-hidden rounded bg-white/20">
              <div className="h-full w-4/5 bg-white" />
            </div>
            <div className="h-1 w-full overflow-hidden rounded bg-white/20">
              <div className="h-full w-3/5 bg-white" />
            </div>
            <div className="h-1 w-full overflow-hidden rounded bg-white/20">
              <div className="h-full w-3/4 bg-white" />
            </div>
          </div>
        )}

        <div className="flex flex-1 flex-col gap-2 p-2.5">
          {!isSidebarLeft && !isSidebarRight ? (
            <div
              className={`border-b pb-1.5 ${
                tpl.headerStyle === "center" ? "text-center" : ""
              }`}
              style={{
                borderColor:
                  tpl.headerStyle === "border-left" ? "transparent" : "#cbd5e1",
                borderLeftWidth: tpl.headerStyle === "border-left" ? 3 : 0,
                borderLeftColor: tpl.accent,
                paddingLeft: tpl.headerStyle === "border-left" ? 6 : 0,
              }}
            >
              <div
                className={`h-2.5 w-24 rounded ${
                  tpl.headerStyle === "center" ? "mx-auto" : ""
                }`}
                style={{ backgroundColor: "#0f172a" }}
              />
              <div
                className={`mt-1 h-1 w-20 rounded bg-slate-400 ${
                  tpl.headerStyle === "center" ? "mx-auto" : ""
                }`}
              />
            </div>
          ) : (
            <div className="border-b-2 border-slate-900 pb-1">
              <div className="h-2.5 w-20 rounded bg-slate-900" />
              <div className="mt-1 h-1 w-12 rounded bg-slate-400" />
            </div>
          )}

          <div className="space-y-1">
            <div
              className="h-1 w-12 rounded"
              style={{ backgroundColor: tpl.accent, opacity: 0.8 }}
            />
            <div className="h-1.5 w-full rounded bg-slate-100" />
            <div className="h-1.5 w-5/6 rounded bg-slate-100" />
          </div>

          <div className="space-y-1">
            <div
              className="h-1 w-14 rounded"
              style={{ backgroundColor: tpl.accent, opacity: 0.8 }}
            />
            <div className="h-1.5 w-full rounded bg-slate-200/80" />
            <div className="h-1.5 w-4/5 rounded bg-slate-100" />
            <div className="h-1.5 w-3/5 rounded bg-slate-100" />
          </div>

          <div className="mt-auto flex flex-wrap gap-1">
            <span className="h-2 w-8 rounded bg-slate-100" />
            <span className="h-2 w-10 rounded bg-slate-100" />
            <span className="h-2 w-7 rounded bg-slate-100" />
          </div>
        </div>
      </div>
    </div>
  );
};

const TemplateSelection = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [classification, setClassification] = useState("All");
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFav = (id, e) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filtered = useMemo(() => {
    return TEMPLATES_REGISTRY.filter((t) => {
      if (category !== "All" && t.category !== category) return false;
      if (classification === "ATS-Safe" && !t.atsSafe) return false;
      if (classification === "Creative" && t.atsSafe) return false;
      if (onlyFavs && !favorites.includes(t.id)) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.layoutLabel.toLowerCase().includes(q) ||
          t.fontName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [category, classification, onlyFavs, search, favorites]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              <ArrowLeft className="h-4 w-4" /> Home
            </button>
            <div>
              <h1 className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight">
                <LayoutGrid className="h-5 w-5 text-blue-600" />
                Template Marketplace
              </h1>
              <p className="text-xs text-slate-500">
                {TEMPLATES_REGISTRY.length} distinct templates • Switch anytime without losing content
              </p>
            </div>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search templates, styles, fonts..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-6">
        {/* Classification + Favorites Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {["All", "ATS-Safe", "Creative"].map((cls) => (
              <button
                key={cls}
                onClick={() => setClassification(cls)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  classification === cls
                    ? "bg-slate-900 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {cls === "ATS-Safe" && <ShieldCheck className="h-3.5 w-3.5" />}
                {cls === "Creative" && <Sparkles className="h-3.5 w-3.5" />}
                {cls}
              </button>
            ))}
            <button
              onClick={() => setOnlyFavs((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                onlyFavs
                  ? "bg-rose-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${onlyFavs ? "fill-white" : ""}`} />
              Favorites ({favorites.length})
            </button>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Showing {filtered.length} of {TEMPLATES_REGISTRY.length} templates
          </span>
        </div>

        {/* Category Pills */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {["All", ...TEMPLATE_CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? "bg-blue-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((tpl) => {
            const isFav = favorites.includes(tpl.id);
            return (
              <div
                key={tpl.id}
                onClick={() =>
                  navigate("/resume-builder", {
                    state: { selectedTemplate: tpl.id, templateConfig: tpl },
                  })
                }
                className="group flex cursor-pointer flex-col rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
              >
                <div className="relative">
                  <MiniPreview tpl={tpl} />
                  <button
                    onClick={(e) => toggleFav(tpl.id, e)}
                    aria-label="Favorite template"
                    className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 text-slate-400 shadow hover:text-rose-500"
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${
                        isFav ? "fill-rose-500 text-rose-500" : ""
                      }`}
                    />
                  </button>
                </div>

                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {tpl.name}
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      {tpl.layoutLabel} • {tpl.fontName}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      tpl.atsSafe
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-purple-50 text-purple-700"
                    }`}
                  >
                    {tpl.atsSafe ? "ATS-Safe" : "Creative"}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: tpl.accent }}
                    />
                    {tpl.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 group-hover:translate-x-0.5 transition">
                    Use <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default TemplateSelection;
