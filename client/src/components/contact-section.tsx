import { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Send, Loader2, MessageCircle, Instagram } from "lucide-react";
import { SectionBackground } from "@/components/section-background";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const contactInfo = [
  {
    icon: <Phone className="w-5 h-5" />,
    label: "Phone",
    value: "+234 816 843 8930",
    href: "tel:+2348168438930",
    gradient: "bg-gradient-clay",
  },
  {
    icon: <MessageCircle className="w-5 h-5" />,
    label: "WhatsApp",
    value: "+234 816 843 8930",
    href: "https://wa.me/2348168438930",
    gradient: "bg-gradient-sage",
  },
  {
    icon: <Mail className="w-5 h-5" />,
    label: "Email",
    value: "clintonfaze@gmail.com",
    href: "mailto:clintonfaze@gmail.com",
    gradient: "bg-gradient-ember",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    label: "Location",
    value: "Nigeria \u00B7 Open to Remote",
    gradient: "bg-gradient-sage",
  },
];

const socialLinks = [
  { icon: <Github className="w-6 h-6" />, href: "https://github.com/bonifaze", label: "GitHub", color: "hover:text-ember" },
  { icon: <Github className="w-6 h-6" />, href: "https://github.com/onoyima", label: "GitHub Alt", color: "hover:text-clay" },
  { icon: <Linkedin className="w-6 h-6" />, href: "https://linkedin.com/in/boniface-onoyima-47b764287", label: "LinkedIn", color: "hover:text-sage" },
  { icon: <MessageCircle className="w-6 h-6" />, href: "https://wa.me/2348168438930", label: "WhatsApp", color: "hover:text-ember" },
  { icon: <Instagram className="w-6 h-6" />, href: "https://instagram.com/clintonfaze", label: "Instagram", color: "hover:text-clay" },
];

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const leftRef = useScrollReveal<HTMLDivElement>();
  const rightRef = useScrollReveal<HTMLDivElement>();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSending(true);

    try {
      await fetch("https://formsubmit.co/ajax/d78f70eac7f8b977061107ba187a1ce5", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });
      setSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      window.open(`mailto:clintonfaze@gmail.com?subject=${encodeURIComponent(formData.subject || "Portfolio Inquiry")}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <SectionBackground variant="contact" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/90 to-ink pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="text-center mb-20 reveal" ref={leftRef as React.RefObject<HTMLDivElement>}>
          <p className="font-handwritten text-sage text-lg mb-2">Let's Connect</p>
          <h2 className="section-title">
            Get In <span className="text-gradient-warm">Touch</span>
          </h2>
          <div className="accent-line bg-gradient-sage mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-2 space-y-8 reveal-left" ref={leftRef as React.RefObject<HTMLDivElement>}>
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div key={info.label} className="card-warm flex items-center gap-4 group hover-lift">
                  <div className={`w-14 h-14 rounded-2xl ${info.gradient} flex items-center justify-center shrink-0
                    transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-xs text-stone/60 font-medium uppercase tracking-wider">{info.label}</h4>
                    {info.href ? (
                      <a href={info.href} className="text-parchment hover:text-ember transition-colors duration-300 text-sm">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-parchment text-sm">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3 className="font-display text-xl font-bold mb-6">
                Connect <span className="text-gradient-warm">With Me</span>
              </h3>
              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-14 h-14 rounded-2xl bg-midnight border border-shadow flex items-center justify-center
                      text-stone ${link.color} transition-all duration-500 hover:scale-110 hover:border-ember/30 hover-lift`}
                    title={link.label}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 reveal-right" ref={rightRef as React.RefObject<HTMLDivElement>}>
            <form onSubmit={handleSubmit} className="card-warm space-y-6">
              {sent ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-sage flex items-center justify-center mx-auto animate-scale-in">
                    <span className="text-4xl text-ink font-bold">✓</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-sage">Thank You!</h3>
                  <p className="text-stone">Your message has been sent. I'll get back to you soon.</p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="text-ember hover:text-clay transition-colors text-sm underline underline-offset-4"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-stone mb-2">Name *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                        className="w-full bg-ink/50 border border-shadow rounded-xl px-5 py-3.5 text-parchment
                          placeholder-stone/40 focus:outline-none focus:border-ember/50 focus:ring-2 focus:ring-ember/10
                          transition-all duration-500"
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone mb-2">Email *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                        className="w-full bg-ink/50 border border-shadow rounded-xl px-5 py-3.5 text-parchment
                          placeholder-stone/40 focus:outline-none focus:border-ember/50 focus:ring-2 focus:ring-ember/10
                          transition-all duration-500"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone mb-2">Subject</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData((p) => ({ ...p, subject: e.target.value }))}
                      className="w-full bg-ink/50 border border-shadow rounded-xl px-5 py-3.5 text-parchment
                        placeholder-stone/40 focus:outline-none focus:border-ember/50 focus:ring-2 focus:ring-ember/10
                        transition-all duration-500"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone mb-2">Message *</label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                      className="w-full bg-ink/50 border border-shadow rounded-xl px-5 py-3.5 text-parchment
                        placeholder-stone/40 focus:outline-none focus:border-ember/50 focus:ring-2 focus:ring-ember/10
                        transition-all duration-500 resize-none"
                      placeholder="Tell me about your project..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-primary w-full justify-center group"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                        Send Message
                      </>
                    )}
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
