import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  GraduationCap,
  Layers,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Users,
  Building2,
  Briefcase,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const careerAreas = [
  {
    title: "XR & Immersive Development",
    description:
      "Explore the development of immersive Virtual, Augmented and Mixed Reality experiences for real-world applications.",
    skills: ["Virtual Reality", "Augmented Reality", "Mixed Reality"],
    icon: Layers,
  },
  {
    title: "Game & Simulation Development",
    description:
      "Work with interactive environments, real-time simulations and immersive applications using modern development technologies.",
    skills: ["Unity", "Unreal Engine", "C#"],
    icon: Building2,
  },
  {
    title: "Artificial Intelligence",
    description:
      "Explore intelligent technologies, AI-powered applications and innovative solutions that enhance digital experiences.",
    skills: ["AI", "Machine Learning", "Intelligent Systems"],
    icon: BrainCircuit,
  },
  {
    title: "3D Design & Visualization",
    description:
      "Create 3D environments, architectural visualizations, digital models and immersive building experiences.",
    skills: ["3D Modelling", "Blender", "Architectural Visualization"],
    icon: Sparkles,
  },
  {
    title: "Software & Web Development",
    description:
      "Contribute to modern web platforms, digital applications and technology solutions that connect people and systems.",
    skills: ["React", "JavaScript", "Web Technologies"],
    icon: Code2,
  },
  {
    title: "Research & Innovation",
    description:
      "Explore emerging technologies, experiment with new ideas and contribute to the future of immersive digital innovation.",
    skills: ["Research", "Prototyping", "Innovation"],
    icon: Lightbulb,
  },
];

const values = [
  {
    title: "Innovation",
    description:
      "We explore emerging technologies and turn ideas into meaningful digital experiences.",
    icon: Lightbulb,
  },
  {
    title: "Collaboration",
    description:
      "We value teamwork, knowledge sharing and different perspectives in solving challenges.",
    icon: Users,
  },
  {
    title: "Continuous Learning",
    description:
      "We believe curiosity and learning are essential to growing in a rapidly evolving technology landscape.",
    icon: GraduationCap,
  },
  {
    title: "Responsible Technology",
    description:
      "We aim to build technology with integrity, inclusivity, privacy and human-centred design.",
    icon: ShieldCheck,
  },
];

const Careers = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[linear-gradient(115deg,#FFFFFF_0%,#FBF9FE_55%,#F2EAFB_100%)] px-5 py-16 sm:px-7 sm:py-20 lg:px-8">
          <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#DCC5F4]/30 blur-3xl" />

          <div className="site-container relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow">
                <Briefcase size={14} />
                Careers at Evika
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-[#241832] sm:text-5xl lg:text-6xl">
                Build the Future{" "}
                <span className="bg-gradient-to-r from-[#542C7D] to-[#9B64D1] bg-clip-text text-transparent">
                  With Us.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                Be part of a technology-driven journey exploring Extended
                Reality, Artificial Intelligence and immersive digital
                experiences that can transform the way people live, learn and
                work.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-[#542C7D] px-7 text-white hover:bg-[#432064]"
                >
                  <a href="#career-areas">
                    Explore Career Areas
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-[#CDB9E1] px-7 text-[#542C7D] hover:bg-[#F5EFFA]"
                >
                  <Link to="/contact">
                    Contact Us
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="mt-9 flex flex-wrap gap-5 text-sm font-medium text-[#69458B]">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#8755BA]" />
                  Technology
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#8755BA]" />
                  Innovation
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#8755BA]" />
                  Learning
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#DCC5F4]/60 to-[#F4ECFB]/30 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-2 shadow-[0_24px_70px_rgba(50,24,76,0.15)]">
                <img
                  src="/careers-hero.png"
                  alt="Evika Innovations extended reality and immersive technology"
                  className="aspect-[5/4] w-full rounded-[1.5rem] object-cover"
                  fetchPriority="high"
                />
              </div>

              <div className="absolute -bottom-5 -left-3 rounded-2xl border border-[#E9DDF4] bg-white px-5 py-3 shadow-xl sm:left-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#9472B2]">
                  EVIKA INNOVATIONS
                </p>
                <p className="mt-1 text-sm font-bold text-[#351653]">
                  Innovate Beyond Boundaries
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Careers */}
        <section className="px-5 py-20 sm:px-7 lg:px-8">
          <div className="site-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-3xl text-center"
            >
              <span className="eyebrow">Your journey with Evika</span>

              <h2 className="section-title mt-5">
                Be part of the next wave of technology.
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600">
                At Evika Innovations, our work explores the possibilities of XR
                and AI across healthcare, education, enterprise and immersive
                digital environments. We value curiosity, creative thinking and
                the drive to develop technology that addresses meaningful
                challenges.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Career Areas */}
        <section
          id="career-areas"
          className="bg-[#F8F5FB] px-5 py-20 sm:px-7 sm:py-24 lg:px-8"
        >
          <div className="site-container">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="eyebrow">Areas of interest</span>
              <h2 className="section-title mt-5">
                Explore where your skills can make an impact.
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-600">
                Discover the technology fields connected to Evika's work. These
                are areas of interest, not announcements of current vacancies.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {careerAreas.map((area, index) => {
                const Icon = area.icon;

                return (
                  <motion.article
                    key={area.title}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
                    className="group rounded-3xl border border-[#EAE2F1] bg-white p-7 shadow-[0_12px_38px_rgba(61,34,86,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(61,34,86,0.11)]"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1E9F8] text-[#62358B] transition-colors group-hover:bg-[#542C7D] group-hover:text-white">
                      <Icon size={25} />
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-[#261A35]">
                      {area.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {area.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {area.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-[#F5F0F9] px-3 py-1.5 text-[11px] font-medium text-[#69458B]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Company Values */}
        <section className="px-5 py-20 sm:px-7 sm:py-24 lg:px-8">
          <div className="site-container">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="eyebrow">What matters to us</span>
              <h2 className="section-title mt-5">
                Grow through ideas, collaboration and innovation.
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => {
                const Icon = value.icon;

                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.07 }}
                    className="rounded-3xl border border-[#EAE2F1] bg-white p-6 text-center"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1E9F8] text-[#62358B]">
                      <Icon size={25} />
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#261A35]">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Current Vacancies */}
        <section className="px-5 pb-20 sm:px-7 sm:pb-24 lg:px-8">
          <div className="site-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="overflow-hidden rounded-[2rem] border border-[#E9DDF4] bg-[linear-gradient(115deg,#FFFFFF_0%,#F8F3FC_55%,#F0E6F8_100%)] p-7 shadow-[0_18px_55px_rgba(61,34,86,0.07)] sm:p-12"
            >
              <div className="mx-auto max-w-3xl text-center">
                <span className="eyebrow">Career opportunities</span>

                <div
                  role="status"
                  className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full border border-[#E6CDA2] bg-[#FFF9EA] px-4 py-2 text-xs font-semibold text-[#94651D]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#D49A36]" />
                  No Current Vacancies
                </div>

                <h2 className="mt-6 text-3xl font-bold tracking-tight text-[#261A35] sm:text-4xl">
                  No open positions at the moment.
                </h2>

                <p className="mt-5 text-base leading-8 text-slate-600">
                  We currently do not have any active job openings at Evika
                  Innovations. Please check this page again for future
                  opportunities as our work and teams continue to evolve.
                </p>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Interested in our work? You are welcome to connect with us
                  through our contact page for general enquiries.
                </p>

                <Button
                  asChild
                  size="lg"
                  className="mt-8 h-12 rounded-full bg-[#542C7D] px-7 text-white hover:bg-[#432064]"
                >
                  <Link to="/contact">
                    Connect With Evika
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-5 pb-20 sm:px-7 lg:px-8">
          <div className="site-container overflow-hidden rounded-[2rem] bg-[linear-gradient(115deg,#351653_0%,#542C7D_58%,#70449B_100%)] px-7 py-12 text-white shadow-[0_24px_70px_rgba(57,26,84,0.18)] sm:px-12 sm:py-14">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DCC9F0]">
                  Explore innovation with us
                </p>

                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  Have a question about working with Evika?
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                  Reach out to our team to learn more about Evika Innovations
                  and our work in XR and AI.
                </p>
              </div>

              <Button
                asChild
                size="lg"
                className="h-12 rounded-full bg-white px-7 font-semibold text-[#4B2477] hover:bg-[#F2EAF8]"
              >
                <Link to="/contact">
                  Contact Our Team
                  <ArrowRight className="ml-2 h-4 w-4" />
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

export default Careers;
