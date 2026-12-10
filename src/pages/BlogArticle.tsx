import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getArticleBySlug, getRelatedArticles } from "@/data/blogArticles";

const BlogArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticleBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-screen bg-white text-[#241832]">
        <Navbar />
        <main className="px-5 py-24 sm:px-7 lg:px-8">
          <div className="site-container mx-auto max-w-2xl rounded-[2rem] border border-[#EAE2F1] bg-[#FBF9FE] p-10 text-center shadow-sm">
            <span className="eyebrow">
              <BookOpen size={14} /> Evika Blog
            </span>
            <h1 className="mt-5 text-3xl font-bold text-[#241832]">
              Article Not Found
            </h1>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              The article you are looking for may have moved or the link may be
              incomplete. Explore all published insights on our Blog page.
            </p>
            <Link
              to="/blog"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(115deg,#351653_0%,#542C7D_60%,#70449B_100%)] px-6 py-3 text-sm font-semibold text-white"
            >
              <ArrowLeft size={16} /> Back to Blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedArticles = getRelatedArticles(article, 3);

  return (
    <div className="min-h-screen bg-white text-[#241832]">
      <Navbar />

      <main>
        {/* Article Header */}
        <section className="bg-[linear-gradient(120deg,#FFFFFF_0%,#FBF9FE_58%,#F2EAFB_100%)] px-5 pb-12 pt-12 sm:px-7 sm:pb-16 sm:pt-16 lg:px-8">
          <div className="site-container mx-auto max-w-4xl">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#62358B] transition-colors hover:text-[#351653]"
            >
              <ArrowLeft size={16} /> Back to Blog
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-6"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#E1D3F0] bg-[#F3EBFB] px-3.5 py-1 text-xs font-semibold text-[#5E3387]">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <Clock size={14} className="text-[#70449B]" />
                  {article.readingTime}
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#241832] sm:text-4xl lg:text-5xl">
                {article.title}
              </h1>

              <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                {article.excerpt}
              </p>
            </motion.div>

            {/* Main Featured Image */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-9 overflow-hidden rounded-[2rem] border border-[#E7DDF2] bg-white p-2 shadow-[0_20px_55px_rgba(53,22,83,0.1)]"
            >
              <div className="aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-[#F1EAF7]">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Article Body */}
        <article className="px-5 py-12 sm:px-7 sm:py-16 lg:px-8">
          <div className="site-container mx-auto max-w-3xl">
            {/* Introduction */}
            <div className="space-y-5 border-b border-[#EEE8F3] pb-9 text-base leading-8 text-slate-700 sm:text-[17px]">
              {article.introduction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Structured Sections */}
            <div className="mt-10 space-y-11">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold tracking-tight text-[#241832] sm:text-[26px]">
                    {section.heading}
                  </h2>

                  <div className="mt-4 space-y-4 text-base leading-8 text-slate-600">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-5 space-y-3 rounded-[1.5rem] border border-[#ECE3F4] bg-[#FBF9FE] p-6">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-7 text-slate-700 sm:text-base"
                        >
                          <CheckCircle2
                            size={18}
                            className="mt-1 shrink-0 text-[#70449B]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Conclusion */}
            <div className="mt-12 rounded-[1.75rem] border border-[#E5D9F2] bg-[linear-gradient(135deg,#FBF9FE_0%,#F2EAFB_100%)] p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#70449B]">
                Key Takeaway
              </p>
              <div className="mt-3 space-y-4 text-base leading-8 text-[#2C1E3D]">
                {article.conclusion.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {article.relatedProductLink && (
                <div className="mt-6 border-t border-[#E3D5F0] pt-5">
                  <Link
                    to={article.relatedProductLink.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#542C7D] transition-colors hover:text-[#351653]"
                  >
                    {article.relatedProductLink.label}{" "}
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              )}
            </div>

            {/* Bottom Back Navigation */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#EEE8F3] pt-8">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 rounded-full border border-[#DFD2EE] bg-white px-5 py-2.5 text-sm font-semibold text-[#4B2477] transition-colors hover:bg-[#F6F0FC]"
              >
                <ArrowLeft size={16} /> Back to All Articles
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(115deg,#351653_0%,#542C7D_60%,#70449B_100%)] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
              >
                Connect With Evika <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </article>

        {/* Related Articles */}
        <section className="border-t border-[#EEE8F3] bg-[#FBF9FE] px-5 py-16 sm:px-7 lg:px-8">
          <div className="site-container">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8969A7]">
                  Continue Reading
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#241832] sm:text-3xl">
                  Related Articles
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#62358B] hover:text-[#351653]"
              >
                Browse all insights <ArrowRight size={15} />
              </Link>
            </div>

            <div className="mt-8 grid gap-7 md:grid-cols-3">
              {relatedArticles.map((related) => (
                <article
                  key={related.id}
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#EAE2F1] bg-white shadow-[0_10px_30px_rgba(61,34,86,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(61,34,86,0.1)]"
                >
                  <Link
                    to={`/blog/${related.slug}`}
                    className="relative block aspect-[16/9] overflow-hidden bg-[#F1EAF7]"
                  >
                    <img
                      src={related.image}
                      alt={related.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#68438C]">
                          {related.category}
                        </span>
                        <span className="text-slate-500">
                          {related.readingTime}
                        </span>
                      </div>
                      <h3 className="mt-3 text-lg font-bold leading-snug text-[#241832] group-hover:text-[#542C7D]">
                        <Link to={`/blog/${related.slug}`}>
                          {related.title}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                        {related.excerpt}
                      </p>
                    </div>

                    <Link
                      to={`/blog/${related.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#62358B] group-hover:text-[#351653]"
                    >
                      Read Article <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BlogArticle;
