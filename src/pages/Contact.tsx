import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [result, setResult] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResult("Sending...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (response.ok) {
        setResult("Message sent successfully!");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        console.error("Error:", data.message);
        setResult(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setResult("Unable to send your message right now. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <section className="bg-[linear-gradient(115deg,#FFFFFF_0%,#FBF9FE_60%,#F2EAFB_100%)] px-5 py-16 sm:px-7 sm:py-20 lg:px-8">
          <div className="site-container">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="max-w-3xl">
              <span className="eyebrow"><MessageCircle size={14} /> Get in touch</span>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-[#241832] sm:text-5xl lg:text-6xl">Let's build what comes <span className="text-[#70449B]">next.</span></h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">Have a project, a question or an idea to explore? Reach out to the Evika team and let's start a conversation.</p>
            </motion.div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-7 sm:py-20 lg:px-8">
          <div className="site-container grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55 }} className="space-y-6">
              <div className="rounded-3xl bg-[#F7F3FA] p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8969A7]">Contact information</p>
                <h2 className="mt-3 text-2xl font-bold text-[#261A35]">We're happy to hear from you.</h2>
                <div className="mt-8 space-y-6">
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#62358B] shadow-sm"><MapPin size={20} /></div>
                    <div>
                      <p className="text-sm font-semibold text-[#261A35]">Registered address</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">3/46 B Gandhinagar, Kappalur, Madurai - 625008</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#62358B] shadow-sm"><Phone size={20} /></div>
                    <div>
                      <p className="text-sm font-semibold text-[#261A35]">Phone number</p>
                      <a href="tel:+916363252306" className="mt-1 block text-sm text-slate-600 hover:text-[#62358B]">+91 6363252306</a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#62358B] shadow-sm"><Mail size={20} /></div>
                    <div>
                      <p className="text-sm font-semibold text-[#261A35]">Email</p>
                      <a href="mailto:support@evikainnovations.com" className="mt-1 block break-all text-sm text-slate-600 hover:text-[#62358B]">support@evikainnovations.com</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-[#EAE2F1] bg-[#F7F3FA] shadow-[0_12px_38px_rgba(61,34,86,0.06)]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.895345129846!2d78.01640387569664!3d9.85914697544114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00d202bcf0fd83%3A0xe98209367445c32d!2sService%20Rd%2C%20Tamil%20Nadu%20625008!5e0!3m2!1sen!2sin!4v1776313538597!5m2!1sen!2sin"
                  className="h-[280px] w-full border-0 sm:h-[320px]"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Evika Innovations registered address map"
                />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.08 }} className="rounded-3xl border border-[#EAE2F1] bg-white p-6 shadow-[0_16px_48px_rgba(61,34,86,0.08)] sm:p-9">
              <div className="mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8969A7]">Send an enquiry</p>
                <h2 className="mt-3 text-2xl font-bold text-[#261A35] sm:text-3xl">Tell us about your requirements.</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">Share a few details and our team will get back to you.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-semibold text-[#342346]">Name</label>
                    <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" className="h-12 rounded-xl border-[#E3D9EC] bg-[#FCFBFD] focus-visible:ring-[#70449B]" required />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#342346]">Email</label>
                    <Input id="email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" className="h-12 rounded-xl border-[#E3D9EC] bg-[#FCFBFD] focus-visible:ring-[#70449B]" required />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-[#342346]">Phone</label>
                  <Input id="phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Your phone number" className="h-12 rounded-xl border-[#E3D9EC] bg-[#FCFBFD] focus-visible:ring-[#70449B]" />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold text-[#342346]">Message</label>
                  <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell us a little about your project or question..." className="min-h-[150px] resize-y rounded-xl border-[#E3D9EC] bg-[#FCFBFD] focus-visible:ring-[#70449B]" required />
                </div>
                <Button type="submit" size="lg" className="h-12 w-full rounded-full bg-[#542C7D] font-semibold text-white hover:bg-[#432064] sm:w-auto sm:px-9">
                  Send message <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
              {result && <p role="status" aria-live="polite" className={`mt-5 rounded-xl px-4 py-3 text-sm ${result.startsWith("Message sent") ? "bg-green-50 text-green-700" : result.startsWith("Sending") ? "bg-[#F5F0F9] text-[#62358B]" : "bg-amber-50 text-amber-800"}`}>{result}</p>}
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
