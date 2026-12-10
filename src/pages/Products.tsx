import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Boxes } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";

const Products = () => (
  <div className="min-h-screen bg-white">
    <Navbar />
    <main>
      <section className="bg-[linear-gradient(115deg,#FFFFFF_0%,#FBF9FE_60%,#F2EAFB_100%)] px-5 py-16 sm:px-7 sm:py-20 lg:px-8">
        <div className="site-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="max-w-3xl">
            <span className="eyebrow"><Boxes size={14} /> Products & solutions</span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#241832] sm:text-5xl lg:text-6xl">Ideas transformed into <span className="text-[#70449B]">experiences.</span></h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">Explore the products and immersive solutions developed by Evika Innovations across rehabilitation, digital experiences, simulation and virtual environments.</p>
          </motion.div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-7 sm:py-20 lg:px-8">
        <div className="site-container">
          <div className="mb-9 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8969A7]">The Evika portfolio</p>
              <h2 className="mt-2 text-2xl font-bold text-[#261A35] sm:text-3xl">Explore our products</h2>
            </div>
            <span className="hidden rounded-full bg-[#F5F0F9] px-4 py-2 text-sm font-medium text-[#69458B] sm:inline-flex">{products.length} solutions</span>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <motion.article
                key={product.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#EAE2F1] bg-white shadow-[0_12px_38px_rgba(61,34,86,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(61,34,86,0.12)]"
              >
                <div className="product-artwork-frame relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden">
                  <img src={product.cardImage || product.image} alt={product.alt} loading="lazy" className="product-artwork-image h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.035] sm:p-4" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-bold text-[#261A35]">{product.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{product.description}</p>
                  <Link to={`/products/${product.slug}`} className="mt-6 inline-flex items-center gap-2 border-t border-[#EEE8F3] pt-5 text-sm font-semibold text-[#62358B] transition-colors hover:text-[#351653]">
                    View product details <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-7 lg:px-8">
        <div className="site-container rounded-[2rem] bg-[#F7F3FA] px-7 py-10 sm:px-10 sm:py-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-[#261A35] sm:text-3xl">Looking for a solution for your organisation?</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">Connect with Evika to discuss your requirements and explore the possibilities.</p>
            </div>
            <Button asChild size="lg" className="rounded-full bg-[#542C7D] px-7 text-white hover:bg-[#432064]">
              <Link to="/contact">Discuss your project <ArrowUpRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Products;
