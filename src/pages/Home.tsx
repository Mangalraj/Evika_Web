import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Building2,
  GraduationCap,
  Layers,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";

const solutionAreas = [
  {
    title: "Healthcare & Rehabilitation",
    description:
      "Immersive experiences designed to support engaging rehabilitation, therapy and patient training journeys.",
    icon: Activity,
    number: "01",
  },
  {
    title: "Education & Training",
    description:
      "Interactive learning environments and practical simulations that make complex concepts easier to experience.",
    icon: GraduationCap,
    number: "02",
  },
  {
    title: "Digital Twins & Industry",
    description:
      "Virtual representations and simulation-led experiences for industrial learning and operational understanding.",
    icon: Building2,
    number: "03",
  },
  {
    title: "XR & AI Experiences",
    description:
      "Connected AR, VR, MR and intelligent technologies shaped around real-world use cases.",
    icon: Layers,
    number: "04",
  },
];

const Home = () => {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-3 sm:pt-4">
        {/* Hero */}
        <section className="evika-hero relative isolate overflow-hidden">
          <div className="evika-hero-orb evika-hero-orb-one" />
          <div className="evika-hero-orb evika-hero-orb-two" />

          <div className="site-container relative grid items-center gap-12 px-5 py-16 sm:px-7 sm:py-20 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14 lg:px-8 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative z-10"
            >
              <div className="hero-eyebrow">
                <Sparkles size={14} /> Extended Reality + Artificial
                Intelligence
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12 }}
                className="mt-7 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.8rem]"
              >
                <span className="hero-white-gradient">
                  Heal, Learn, and Explore
                </span>{" "}
                <span className="hero-purple-gradient">Beyond Boundaries.</span>
              </motion.h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
                Evika Innovations brings together XR and AI to create immersive
                digital experiences for healthcare, education and enterprise.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-white px-7 text-[#4B2477] shadow-lg shadow-black/15 hover:bg-[#F4ECFC]"
                >
                  <Link to="/products">
                    Explore Solutions <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-white/35 bg-white/5 px-7 text-white backdrop-blur-sm hover:bg-white/10 hover:text-white"
                >
                  <Link to="/contact">
                    Book a Demo <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-sm font-medium text-white/75">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#C6A0F2]" />
                  Immersive experiences
                </span>

                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#C6A0F2]" />
                  Practical innovation
                </span>

                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#C6A0F2]" />
                  Human-centred design
                </span>
              </div>
            </motion.div>

            {/* Hero Logo - Floating overlay box removed */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, x: 18 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.14 }}
              className="relative mx-auto flex w-full max-w-2xl items-center justify-center"
            >
              <div className="hero-logo-halo" />

              <div className="hero-logo-card relative z-10 flex min-h-[260px] w-full items-center justify-center overflow-hidden rounded-[2rem] px-7 py-12 shadow-[0_28px_90px_rgba(9,3,25,0.28)] sm:min-h-[310px] sm:px-10">
                <div className="hero-logo-ring hero-logo-ring-one" />
                <div className="hero-logo-ring hero-logo-ring-two" />

                <div className="relative z-10 flex w-full flex-col items-center">
                  <img
                    src="/evika-logo-primary.png"
                    alt="Evika Innovations — Reality Revamped"
                    className="h-auto w-full max-w-[540px] object-contain drop-shadow-[0_8px_24px_rgba(76,37,117,0.12)]"
                    width="2420"
                    height="354"
                    fetchPriority="high"
                  />

                  <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#E5D9F1] bg-white/80 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#68418D] shadow-sm sm:text-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8655BC]" />
                    Reality Revamped
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Intro strip */}
        <section className="border-y border-[#EFE8F5] bg-white px-5 py-8 sm:px-7 lg:px-8">
          <div className="site-container flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              We turn emerging technologies into useful, engaging experiences
              built around people and real-world needs.
            </p>

            <Link
              to="/about"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#62358B] hover:text-[#351653]"
            >
              Discover Evika <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>

        {/* Solution areas */}
        <section className="px-5 py-20 sm:px-7 sm:py-24 lg:px-8">
          <div className="site-container">
            <div className="max-w-3xl">
              <span className="eyebrow">What we do</span>

              <h2 className="section-title mt-5">
                Technology built around real-world possibilities.
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
                From immersive training to digital experiences, our work brings
                together creativity, technology and practical application.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {solutionAreas.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.number}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.07 }}
                    className="surface-card group p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1E9F8] text-[#62358B] transition-colors group-hover:bg-[#542C7D] group-hover:text-white">
                        <Icon size={23} />
                      </div>

                      <span className="text-xs font-semibold tracking-[0.18em] text-[#B8A6C9]">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-7 text-lg font-bold leading-snug text-[#261A35]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured products */}
        <section className="bg-[#F8F5FB] px-5 py-20 sm:px-7 sm:py-24 lg:px-8">
          <div className="site-container">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="eyebrow">Our solutions</span>

                <h2 className="section-title mt-5">
                  Explore what we are building.
                </h2>

                <p className="mt-4 text-base leading-8 text-slate-600">
                  Discover selected products from the Evika portfolio.
                </p>
              </div>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#62358B] hover:text-[#351653]"
              >
                View all products <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.map((product, index) => (
                <motion.article
                  key={product.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group overflow-hidden rounded-3xl border border-[#EAE2F1] bg-white shadow-[0_12px_38px_rgba(61,34,86,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(61,34,86,0.12)]"
                >
                  <div className="product-artwork-frame relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden">
                    <img
                      src={product.cardImage || product.image}
                      alt={product.alt}
                      loading="lazy"
                      className="product-artwork-image h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.035] sm:p-4"
                    />

                    <span className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0B0B18]/35 to-transparent" />
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#261A35]">
                      {product.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 min-h-[76px] text-sm leading-7 text-slate-600">
                      {product.description}
                    </p>

                    <Link
                      to={`/products/${product.slug}`}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#62358B] hover:text-[#351653]"
                    >
                      Explore product <ArrowRight size={16} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* About / capabilities */}
        <section className="px-5 py-20 sm:px-7 sm:py-24 lg:px-8">
          <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-[2rem] bg-[#211332] p-2 shadow-[0_24px_70px_rgba(50,24,76,0.18)]">
                <video
                  src="/logo_aniamtion.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="aspect-video w-full rounded-[1.5rem] object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <span className="eyebrow">About Evika</span>

              <h2 className="section-title mt-5">
                Immersive technology. Meaningful experiences.
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600">
                Evika Innovations is focused on integrating extended reality
                (XR) and artificial intelligence (AI) across healthcare,
                education and enterprise. We create interactive simulations,
                digital twins and immersive training experiences designed around
                practical needs.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-600">
                Guided by integrity, collaboration and continuous learning, we
                work to make emerging technology more accessible, useful and
                human-centred.
              </p>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="mt-8 rounded-full border-[#CDB9E1] px-6 text-[#542C7D] hover:bg-[#F5EFFA]"
              >
                <Link to="/about">
                  More about Evika <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 pb-20 sm:px-7 sm:pb-24 lg:px-8">
          <div className="site-container overflow-hidden rounded-[2rem] bg-[linear-gradient(115deg,#351653_0%,#542C7D_58%,#70449B_100%)] px-7 py-12 text-white shadow-[0_24px_70px_rgba(57,26,84,0.2)] sm:px-12 sm:py-16">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DCC9F0]">
                  Let's create something meaningful
                </p>

                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  Have an idea for an immersive experience?
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                  Talk to our team about XR, AI, training simulations and
                  digital experiences for your organisation.
                </p>
              </div>

              <Button
                asChild
                size="lg"
                className="h-12 rounded-full bg-white px-7 font-semibold text-[#4B2477] hover:bg-[#F2EAF8]"
              >
                <Link to="/contact">
                  Talk to our team <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
