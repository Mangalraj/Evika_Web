import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Activity, Building2, Cpu, GraduationCap, Layers, Laptop, MonitorPlay, Wrench } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Holographic Solutions",
    description: "State-of-the-art holographic projects for Holofans and 3D displays. We transform static content into floating, 360-degree visual experiences for retail and events.",
    icon: Cpu,
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1000&q=85",
    category: "Immersive experiences",
  },
  {
    title: "XR Hardware Support & AMC",
    description: "Dedicated maintenance for Meta Quest, HTC Vive, and HoloLens devices. We provide hardware troubleshooting, hygiene solutions, and Annual Maintenance Contracts (AMC).",
    icon: Wrench,
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1000&q=85",
    category: "Hardware support",
  },
  {
    title: "3D Architectural Visualization",
    description: "High-fidelity 3D modeling and elevation models for apartments. We create immersive walkthroughs allowing clients to 'step inside' buildings before construction.",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
    category: "3D visualization",
  },
  {
    title: "VR Lab Setup & Infrastructure",
    description: "End-to-end setup of XR Labs for educational institutions and corporate training centers, including specialized PCs, sensor calibration, and networking.",
    icon: Laptop,
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1000&q=85",
    category: "Learning environments",
  },
  {
    title: "VitaVerse VR Rehab Services",
    description: "Our flagship clinical service using XR for physical and cognitive rehabilitation. We provide data-driven recovery pathways for patients in healthcare facilities.",
    icon: Activity,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=85",
    category: "Healthcare technology",
  },
  {
    title: "Industrial Simulators",
    description: "Custom VR training solutions for high-risk industrial environments. Our simulators mitigate hazards and reduce training costs through digital twin technology.",
    icon: GraduationCap,
    image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&w=1000&q=85",
    category: "Simulation & training",
  },
  {
    title: "Digital Twin Integration",
    description: "Creating real-time virtual representations of physical assets to monitor performance and predict maintenance needs accurately using XR overlays.",
    icon: MonitorPlay,
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85",
    category: "Digital twins",
  },
  {
    title: "Mixed Reality Consultancy",
    description: "Strategic advice on implementing XR into your existing workflow. We help you choose the right tech stack (AR vs VR) and calculate ROI for your startup.",
    icon: Layers,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=85",
    category: "Technology consulting",
  },
];

const Services = () => (
  <div className="min-h-screen bg-white">
    <Navbar />
    <main>
      <section className="bg-[linear-gradient(115deg,#FFFFFF_0%,#FBF9FE_60%,#F2EAFB_100%)] px-5 py-16 sm:px-7 sm:py-20 lg:px-8">
        <div className="site-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="max-w-3xl">
            <span className="eyebrow"><Layers size={14} /> Our capabilities</span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#241832] sm:text-5xl lg:text-6xl">Technology services for <span className="text-[#70449B]">new possibilities.</span></h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">From immersive content and XR infrastructure to simulation and digital twin experiences, explore how Evika can support your next initiative.</p>
          </motion.div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-7 sm:py-20 lg:px-8">
        <div className="site-container">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8969A7]">What we offer</p>
            <h2 className="mt-2 text-2xl font-bold text-[#261A35] sm:text-3xl">Explore our services</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
                  className="group overflow-hidden rounded-3xl border border-[#EAE2F1] bg-white shadow-[0_12px_38px_rgba(61,34,86,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(61,34,86,0.12)]"
                >
                  <div className="relative h-52 overflow-hidden bg-[#F4EFF8]">
                    <img src={service.image} alt={service.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#68438C] shadow-sm">{service.category}</span>
                  </div>
                  <div className="p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1E9F8] text-[#62358B]"><Icon size={21} /></div>
                    <h3 className="mt-5 text-lg font-bold text-[#261A35]">{service.title}</h3>
                    <p className="mt-3 min-h-[112px] text-sm leading-7 text-slate-600">{service.description}</p>
                    <Link to="/contact" className="mt-5 inline-flex items-center gap-2 border-t border-[#EEE8F3] pt-5 text-sm font-semibold text-[#62358B] hover:text-[#351653]">
                      Discuss this service <ArrowRight size={16} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-7 lg:px-8">
        <div className="site-container overflow-hidden rounded-[2rem] bg-[linear-gradient(115deg,#351653_0%,#542C7D_58%,#70449B_100%)] px-7 py-12 text-white sm:px-12 sm:py-14">
          <div className="grid items-center gap-7 md:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DCC9F0]">Start a conversation</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">Have a challenge we can help solve?</h2>
              <p className="mt-4 text-sm leading-7 text-white/75 sm:text-base">Tell us about your requirements and explore the right XR or digital solution for your organisation.</p>
            </div>
            <Button asChild size="lg" className="rounded-full bg-white px-7 text-[#4B2477] hover:bg-[#F2EAF8]">
              <Link to="/contact">Contact our team <ArrowUpRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Services;
