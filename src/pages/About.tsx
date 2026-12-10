import { motion } from "framer-motion";
import { Linkedin, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  const commitments = [
    {
      title: "Empowering with Technology",
      description:
        "We believe XR and AI should empower everyone by being transformative, accessible, ethical, and inclusive.",
    },
    {
      title: "Focus Areas",
      description:
        "Our solutions are designed for healthcare, education, and enterprise to create real-world impact.",
    },
    {
      title: "Ethical Standards",
      description:
        "We uphold privacy, data integrity, and responsible development in every project.",
    },
    {
      title: "Transparent Leadership",
      description:
        "Our team champions accountability, cultural respect, and human-centered design.",
    },
    {
      title: "Vision for the Future",
      description:
        "We aim to break barriers in digital engagement, setting benchmarks for smarter healthcare, richer learning, and effective enterprise training.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[linear-gradient(115deg,#FFFFFF_0%,#FBF9FE_60%,#F2EAFB_100%)] px-5 py-16 sm:px-7 sm:py-20 lg:px-8">
        <div className="site-container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow">Who we are</span>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-primary mb-6 sm:text-5xl md:text-6xl">
                Innovating with XR & AI
              </h1>

              <div className="space-y-4 text-foreground leading-relaxed">
                <p>
                  Evika Innovations drives digital transformation by integrating
                  extended reality (XR) and artificial intelligence (AI) across
                  healthcare, education, and enterprise.
                </p>

                <p>
                  Our mission is to unlock human potential through immersive,
                  data-driven solutions. We envision a world where XR and AI
                  accelerate recovery, enhance learning, and elevate
                  performance.
                </p>

                <p>
                  Backed by experts and researchers, we deliver tailored
                  solutions—from medical simulations to enterprise
                  training—designed to solve real challenges and spark
                  innovation.
                </p>

                <p>
                  With integrity, collaboration, and continuous learning at our
                  core, we are committed to responsible, ethical, and
                  sustainable digital transformation.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src="/aboutusfinalimage.png"
                alt="XR & AI Innovation"
                className="w-full rounded-[2rem] border border-white shadow-[0_24px_70px_rgba(50,24,76,0.16)]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="bg-[#F7F3FA] px-5 py-20 sm:px-7 lg:px-8">
        <div className="site-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
            className="mx-auto mb-12 max-w-3xl text-center"
          >
            <span className="eyebrow">The people guiding our vision</span>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#351653] sm:text-5xl">
              Our Leadership
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
              The vision and leadership behind Evika Innovations.
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            {/* Founder & Director: Dr. Mangalraj P */}
            <motion.article
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              viewport={{ once: true, amount: 0.15 }}
              className="group overflow-hidden rounded-[1.75rem] border border-[#E9E0F0] bg-white shadow-[0_16px_48px_rgba(61,34,86,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_56px_rgba(61,34,86,0.14)]"
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-[#EDE5F5]">
                <img
                  src="/director-mangalraj.webp"
                  alt="Dr. Mangalraj P, Founder and Director of Evika Innovations"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                  style={{ objectPosition: "center top" }}
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1E102F]/45 to-transparent" />
                <span className="absolute bottom-4 left-5 rounded-full border border-white/30 bg-[#351653]/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur">
                  Founder & Director
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-bold tracking-tight text-[#261A35]">
                  Dr. Mangalraj P
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#70449B]">
                  Founder & Director – Extended Reality Technology
                </p>

                <p className="mt-5 text-sm leading-7 text-slate-600">
                  Dr. Mangalraj leads Evika Innovations’ extended reality
                  technology direction. He brings more than 20+ years of
                  academic and research experience. He holds a Ph.D. from the
                  Indian Institute of Information Technology, Allahabad, and has
                  published over 30 papers in refereed journals and conferences.
                </p>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  His areas of expertise include augmented and virtual reality
                  application development and geoinformatics. His work has
                  explored 3D virtual tours and the use of AR/VR in vocational
                  education.
                </p>
                <a
                  href="https://www.linkedin.com/in/mangalraj86/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View Dr. Mangalraj P on LinkedIn"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#DCCBEA] px-4 py-2.5 text-sm font-semibold text-[#542C7D] transition-colors hover:border-[#542C7D] hover:bg-[#F7F2FB]"
                >
                  <Linkedin size={16} />
                  View LinkedIn Profile
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.article>

            {/* Director: Antony Arul Selvaraj */}
            <motion.article
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              viewport={{ once: true, amount: 0.15 }}
              className="group overflow-hidden rounded-[1.75rem] border border-[#E9E0F0] bg-white shadow-[0_16px_48px_rgba(61,34,86,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_56px_rgba(61,34,86,0.14)]"
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-[#EDE5F5]">
                <img
                  src="/director-antony.webp"
                  alt="Mr. Antony Arul Selvaraj, Director of Evika Innovations"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                  style={{ objectPosition: "center 31%" }}
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1E102F]/45 to-transparent" />
                <span className="absolute bottom-4 left-5 rounded-full border border-white/30 bg-[#351653]/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur">
                  Director
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-bold tracking-tight text-[#261A35]">
                  Mr. Antony Arul Selvaraj
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#70449B]">
                  Director – Cyberspace
                </p>

                <p className="mt-5 text-sm leading-7 text-slate-600">
                  Antony Arul Selvaraj contributes to Evika Innovations’
                  cyberspace and digital technology direction. He is the Founder
                  and Managing Partner of HTS Consulting, where his professional
                  focus includes cybersecurity, information security and IT
                  consulting.
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  His consulting and business leadership perspective supports a
                  security-conscious approach to technology initiatives, helping
                  keep organisational resilience and responsible technology
                  adoption in view.
                </p>

                <a
                  href="https://www.linkedin.com/in/antony-arul-selvaraj-2ba37b57/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View Antony Arul Selvaraj on LinkedIn"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#DCCBEA] px-4 py-2.5 text-sm font-semibold text-[#542C7D] transition-colors hover:border-[#542C7D] hover:bg-[#F7F2FB]"
                >
                  <Linkedin size={16} />
                  View LinkedIn Profile
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 px-6 bg-background">
        <div className="site-container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=800&q=80"
                alt="VR Headset"
                className="w-full rounded-3xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-primary mb-8">
                Our Commitment to Ethical, Inclusive Innovation
              </h2>

              <ul className="space-y-4">
                {commitments.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="font-bold text-foreground mb-1">
                      • {item.title}
                    </h3>

                    <p className="text-muted-foreground pl-4">
                      {item.description}
                    </p>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner Section */}
      <section className="py-20 px-6 bg-secondary">
        <div className="container mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-primary mb-6"
          >
            Our Valued Partners
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-foreground max-w-4xl mx-auto mb-12"
          >
            We are proud to collaborate with leading organizations to drive
            innovation and impact across industries.
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {/* Partner Logo 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
              className="aspect-video bg-background rounded-2xl flex items-center justify-center p-4 shadow-md hover:shadow-xl transition-shadow"
            >
              <img
                src="/hts_logo_1.png"
                alt="HTS Logo"
                className="w-full h-full object-contain"
              />
            </motion.div>

            {/* Partner Logo 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              viewport={{ once: true }}
              className="aspect-video bg-background rounded-2xl flex items-center justify-center p-4 shadow-md hover:shadow-xl transition-shadow"
            >
              <img
                src="https://static.wixstatic.com/media/5d1736_acdaa4af868d426085e12932722461fe~mv2.png/v1/fill/w_336,h_334,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Copy%20of%20AGSRT%20LOGO%20(13).png"
                alt="Health Tech Alpha Logo"
                className="w-full h-full object-contain"
              />
            </motion.div>

            {/* Partner Logo 3 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              viewport={{ once: true }}
              className="aspect-video bg-background rounded-2xl flex items-center justify-center p-4 shadow-md hover:shadow-xl transition-shadow"
            >
              <img
                src="/logo3.jpg"
                alt="Partner Logo 3"
                className="w-full h-full object-contain"
              />
            </motion.div>

            {/* Become a Partner block */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              viewport={{ once: true }}
              className="aspect-video bg-primary rounded-2xl flex flex-col items-center justify-center p-4 text-primary-foreground shadow-md hover:shadow-xl transition-shadow cursor-pointer group"
            >
              <h3 className="text-xl font-bold mb-2 group-hover:underline">
                Become a Partner
              </h3>

              <p className="text-sm text-center">
                Join us in shaping the future of XR & AI innovation.
              </p>

              <a
                href="/contact"
                className="mt-4 text-white hover:text-white/80 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-arrow-right group-hover:translate-x-1 transition-transform"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
