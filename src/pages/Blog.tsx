import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Clock,
  Cpu,
  Glasses,
  Layers,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  BLOG_CATEGORIES,
  BlogCategory,
  blogArticles,
} from "@/data/blogArticles";

const technologyPillars = [
  {
    title: "Virtual Reality",
    description:
      "Interactive 3D worlds built for immersive exploration, spatial presence and experiential learning.",
    icon: Glasses,
    href: "/services",
  },
  {
    title: "Artificial Intelligence",
    description:
      "Context-aware spatial perception, intelligent virtual assistants and adaptive digital workflows.",
    icon: BrainCircuit,
    href: "/services",
  },
  {
    title: "Digital Twins",
    description:
      "Accurate 3D representations of physical equipment and environments for visualization and simulation.",
    icon: Cpu,
    href: "/services",
  },
  {
    title: "Immersive Experiences",
    description:
      "AR, MR, architectural walkthroughs and holographic media connecting digital ideas with real spaces.",
    icon: Layers,
    href: "/products",
  },
];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState<
    "All Articles" | BlogCategory
  >("All Articles");

  const featuredArticle = useMemo(
    () => blogArticles.find((article) => article.featured) ?? blogArticles[0],
    [],
  );

  const regularArticles = useMemo(() => {
    if (selectedCategory === "All Articles") {
      return blogArticles.filter((article) => !article.featured);
    }
    return blogArticles.filter(
      (article) => article.category === selectedCategory,
    );
  }, [selectedCategory]);

  const showFeaturedSpotlight = selectedCategory === "All Articles";

  const getCategoryCount = (category: "All Articles" | BlogCategory) => {
    if (category === "All Articles") return blogArticles.length;
    return blogArticles.filter((article) => article.category === category)
      .length;
  };

  return (
    <div className="min-h-screen bg-white text-[#241832]">
      <Navbar />

      <main>
        {/* A. Blog Hero Section */}
        <section className="relative overflow-hidden bg-[linear-gradient(120deg,#FFFFFF_0%,#FBF9FE_52%,#F1E8FA_100%)] px-5 pb-16 pt-14 sm:px-7 sm:pb-20 sm:pt-18 lg:px-8 lg:py-22">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#70449B]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#542C7D]/8 blur-3xl" />

          <div className="site-container relative grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <span className="eyebrow">
                <BookOpen size={14} /> Evika Editorial &amp; Research
              </span>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#241832] sm:text-5xl lg:text-6xl">
                Blog &amp;{" "}
                <span className="bg-[linear-gradient(110deg,#351653_0%,#62358B_55%,#8B5CF6_100%)] bg-clip-text text-transparent">
                  Insights
                </span>
              </h1>

              <p className="mt-4 text-xl font-semibold tracking-tight text-[#4B2477] sm:text-2xl">
                Exploring the Future of Immersive Technology.
              </p>

              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Discover insights, ideas and perspectives on Virtual Reality,
                Extended Reality, Artificial Intelligence, Digital Twins and the
                technologies transforming the way we live, learn and work.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-medium text-[#68438C]">
                <span className="rounded-full border border-[#E5D9F2] bg-white/85 px-3.5 py-1.5 shadow-sm">
                  {blogArticles.length} In-Depth Articles
                </span>
                <span className="rounded-full border border-[#E5D9F2] bg-white/85 px-3.5 py-1.5 shadow-sm">
                  XR &bull; AI &bull; Digital Twins &bull; 3D Visualization
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-[2rem] border border-[#E6DCF2] bg-white p-2.5 shadow-[0_24px_65px_rgba(53,22,83,0.12)]">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-[#F1EAF7]">
                  <img
                    src="/blog/hero-xr-ai.png"
                    alt="Person wearing a VR headset surrounded by subtle holographic spatial interfaces and 3D architectural wireframes"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#241832]/35 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/65 bg-white/90 px-4 py-2.5 backdrop-blur-md">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#351653]">
                      <Sparkles size={15} className="text-[#70449B]" />
                      <span>Spatial Computing &amp; Intelligent Systems</span>
                    </div>
                    <span className="hidden text-[11px] font-medium text-[#68438C] sm:inline">
                      Evika Innovations
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* B. Blog Categories Filter Bar */}
        <section
          aria-label="Blog categories"
          className="border-b border-[#EEE8F3] bg-[#FBF9FE]/70 px-5 py-7 sm:px-7 lg:px-8"
        >
          <div className="site-container">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8969A7]">
                Filter by Topic
              </p>
              <p className="text-xs text-slate-500">
                Showing{" "}
                <span className="font-semibold text-[#4B2477]">
                  {selectedCategory === "All Articles"
                    ? blogArticles.length
                    : regularArticles.length}
                </span>{" "}
                {selectedCategory === "All Articles"
                  ? "articles across all disciplines"
                  : `article${regularArticles.length === 1 ? "" : "s"} in ${selectedCategory}`}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {BLOG_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                const count = getCategoryCount(category);

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                      isActive
                        ? "bg-[linear-gradient(115deg,#351653_0%,#542C7D_60%,#70449B_100%)] text-white shadow-[0_8px_22px_rgba(84,44,125,0.25)]"
                        : "border border-[#E5DCF0] bg-white text-[#4E3A63] hover:border-[#B99AD6] hover:bg-[#F5EFFB] hover:text-[#351653]"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-[#F3ECF9] text-[#68438C]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* C. Featured Article Spotlight (shown on All Articles) */}
        {showFeaturedSpotlight && featuredArticle && (
          <section className="px-5 pt-14 sm:px-7 sm:pt-16 lg:px-8">
            <div className="site-container">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8969A7]">
                  Featured Perspective
                </p>
              </div>

              <motion.article
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
                className="group overflow-hidden rounded-[2rem] border border-[#E6DCF1] bg-[linear-gradient(135deg,#FFFFFF_0%,#F9F5FD_100%)] shadow-[0_18px_50px_rgba(53,22,83,0.08)] transition-shadow duration-300 hover:shadow-[0_24px_65px_rgba(53,22,83,0.13)]"
              >
                <div className="grid items-stretch lg:grid-cols-[1.12fr_0.88fr]">
                  <Link
                    to={`/blog/${featuredArticle.slug}`}
                    className="relative block aspect-[16/9] overflow-hidden bg-[#EFE6F7] lg:aspect-auto lg:min-h-[360px]"
                  >
                    <img
                      src={featuredArticle.image}
                      alt={featuredArticle.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-[#351653]/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
                      Featured Article
                    </span>
                  </Link>

                  <div className="flex flex-col justify-between p-7 sm:p-9 lg:p-11">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full border border-[#E3D6F1] bg-[#F4ECFC] px-3.5 py-1 text-xs font-semibold text-[#5E3387]">
                          {featuredArticle.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                          <Clock size={14} className="text-[#70449B]" />
                          {featuredArticle.readingTime}
                        </span>
                      </div>

                      <h2 className="mt-5 text-2xl font-bold leading-snug text-[#241832] transition-colors group-hover:text-[#542C7D] sm:text-3xl">
                        <Link to={`/blog/${featuredArticle.slug}`}>
                          {featuredArticle.title}
                        </Link>
                      </h2>

                      <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                        {featuredArticle.excerpt}
                      </p>

                      <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
                        {featuredArticle.introduction[0]}
                      </p>
                    </div>

                    <div className="mt-7 border-t border-[#ECE3F4] pt-6">
                      <Link
                        to={`/blog/${featuredArticle.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(115deg,#351653_0%,#542C7D_60%,#70449B_100%)] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(84,44,125,0.22)] transition-all hover:opacity-95"
                      >
                        Read Article <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            </div>
          </section>
        )}

        {/* D. Main Blog Articles Grid */}
        <section className="px-5 py-14 sm:px-7 sm:py-16 lg:px-8">
          <div className="site-container">
            <div className="mb-9 flex flex-col justify-between gap-3 border-b border-[#EEE8F3] pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8969A7]">
                  {selectedCategory === "All Articles"
                    ? "Knowledge & Perspectives"
                    : selectedCategory}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#241832] sm:text-3xl">
                  {selectedCategory === "All Articles"
                    ? "Latest Articles & Deep Dives"
                    : `${selectedCategory} Insights`}
                </h2>
              </div>
              {selectedCategory !== "All Articles" && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All Articles")}
                  className="self-start text-sm font-semibold text-[#62358B] underline-offset-4 hover:underline sm:self-auto"
                >
                  View all articles
                </button>
              )}
            </div>

            <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {regularArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#EAE2F1] bg-white shadow-[0_12px_36px_rgba(61,34,86,0.06)] transition-shadow duration-300 hover:border-[#D4C1E7] hover:shadow-[0_20px_50px_rgba(61,34,86,0.12)]"
                >
                  <Link
                    to={`/blog/${article.slug}`}
                    className="relative block aspect-[16/9] overflow-hidden bg-[#F1EAF7]"
                  >
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-3.5 left-3.5 rounded-full border border-white/75 bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#5E3387] shadow-sm backdrop-blur">
                      {article.category}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                        <Clock size={13} className="text-[#70449B]" />
                        <span>{article.readingTime}</span>
                      </div>

                      <h3 className="mt-3 text-xl font-bold leading-snug text-[#241832] transition-colors group-hover:text-[#542C7D]">
                        <Link to={`/blog/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h3>

                      <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#F0EAF6] pt-4">
                      <Link
                        to={`/blog/${article.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#62358B] transition-colors group-hover:text-[#351653]"
                      >
                        Read Article{" "}
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* E. Explore Our Technology */}
        <section className="bg-[linear-gradient(180deg,#FFFFFF_0%,#F8F4FC_100%)] px-5 py-16 sm:px-7 lg:px-8">
          <div className="site-container">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8969A7]">
                Core Capabilities
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#241832] sm:text-3xl">
                Explore Our Technology
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                Discover the spatial computing, artificial intelligence and 3D
                visualization pillars behind Evika Innovations.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {technologyPillars.map((pillar, index) => {
                const Icon = pillar.icon;

                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                  >
                    <Link
                      to={pillar.href}
                      className="group flex h-full flex-col justify-between rounded-[1.5rem] border border-[#E7DDF2] bg-white p-6 shadow-[0_10px_30px_rgba(53,22,83,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#C5A9E0] hover:shadow-[0_18px_40px_rgba(53,22,83,0.1)]"
                    >
                      <div>
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2E9FA] text-[#5E3387] transition-colors group-hover:bg-[#542C7D] group-hover:text-white">
                          <Icon size={20} />
                        </div>
                        <h3 className="mt-4 text-lg font-bold text-[#241832]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {pillar.description}
                        </p>
                      </div>

                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#62358B] group-hover:text-[#351653]">
                        Learn more <ArrowUpRight size={14} />
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* F. Final CTA Section */}
        <section className="px-5 py-16 sm:px-7 sm:py-20 lg:px-8">
          <div className="site-container overflow-hidden rounded-[2rem] bg-[linear-gradient(115deg,#351653_0%,#542C7D_58%,#70449B_100%)] px-7 py-11 text-white shadow-[0_24px_70px_rgba(57,26,84,0.18)] sm:px-12 sm:py-14">
            <div className="grid items-center gap-7 md:grid-cols-[1fr_auto]">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DCC9F0]">
                  Collaborate With Us
                </p>
                <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                  Have an Idea Worth Exploring?
                </h2>
                <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
                  Let&apos;s discuss how XR, AI and immersive technology can
                  help bring your ideas to life.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#4B2477] shadow-md transition-colors hover:bg-[#F2EAF8]"
              >
                Connect With Evika <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
