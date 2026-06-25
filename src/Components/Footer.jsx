
// src/components/Footer.jsx
import React from "react";
import { Phone, Mail, MapPin, Send, MessageCircle, Sparkles } from "lucide-react";

const Footer = () => {
  const whatsappNumber = "9211037448";
  const email = "info@legalpapersindia.com";
  const companyName = "LPI-B2B";
  const address = "F-2, Sector 8, Noida, Uttar Pradesh 201301, India";

  const handleContactClick = (e) => {
    const isMobile = /Mobi|Android|iPhone/i.test(navigator.userAgent);
    if (!isMobile) {
      e.preventDefault();
      window.open(
        `https://wa.me/${whatsappNumber}?text=Hi!%20I%20visited%20your%20website%20and%20want%20to%20know%20more.`,
        "_blank"
      );
    }
  };

  const quickLinks = ["Home", "Portfolio", "Services", "About Us"];

  return (
    <footer className="relative bg-white dark:bg-slate-950
      border-t border-slate-200 dark:border-slate-800/60
      pt-16 pb-8 overflow-hidden"
    >
      <style>{`
        @keyframes footerFloat1 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(16px, -16px); }
        }
        @keyframes footerFloat2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-16px, 16px); }
        }
        .f-orb-1 { animation: footerFloat1 10s ease-in-out infinite; }
        .f-orb-2 { animation: footerFloat2 12s ease-in-out infinite; }
      `}</style>

      {/* Orbs */}
      <div className="f-orb-1 absolute -top-24 -left-24 w-80 h-80
        bg-cyan-400/6 dark:bg-cyan-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="f-orb-2 absolute -bottom-24 -right-24 w-96 h-96
        bg-indigo-400/5 dark:bg-indigo-700/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-14">

          {/* ── Brand col ── */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-cyan-500 to-blue-600
                rounded-xl flex items-center justify-center shadow-lg shadow-cyan-600/20"
              >
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-extrabold tracking-tight
                text-slate-900 dark:text-white"
              >
                {companyName}
              </span>
            </div>

            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              We craft high-performance B2B websites & digital platforms for
              agriculture, pharma, fashion, industrial & tech brands.
              Fast. Modern. Conversion-focused.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl flex items-center justify-center
                  bg-slate-100 dark:bg-slate-800/80
                  border border-slate-200 dark:border-slate-700/50
                  text-slate-500 dark:text-slate-400
                  hover:bg-green-50 dark:hover:bg-green-950/40
                  hover:text-green-600 dark:hover:text-green-400
                  hover:border-green-300 dark:hover:border-green-800
                  transition-all duration-200"
                aria-label="WhatsApp"
              >
                <MessageCircle size={15} />
              </a>
              <a
                href={`mailto:${email}`}
                className="w-9 h-9 rounded-xl flex items-center justify-center
                  bg-slate-100 dark:bg-slate-800/80
                  border border-slate-200 dark:border-slate-700/50
                  text-slate-500 dark:text-slate-400
                  hover:bg-cyan-50 dark:hover:bg-cyan-950/40
                  hover:text-cyan-600 dark:hover:text-cyan-400
                  hover:border-cyan-300 dark:hover:border-cyan-800
                  transition-all duration-200"
                aria-label="Email"
              >
                <Mail size={15} />
              </a>
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest
              text-slate-400 dark:text-slate-500 mb-5"
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(" ", "-")}`}
                    className="group inline-flex items-center gap-1.5
                      text-sm text-slate-600 dark:text-slate-400
                      hover:text-cyan-600 dark:hover:text-cyan-400
                      font-medium transition-colors duration-200"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-cyan-500
                      transition-all duration-300 overflow-hidden" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact Info ── */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest
              text-slate-400 dark:text-slate-500 mb-5"
            >
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center
                  bg-cyan-50 dark:bg-cyan-950/50 border border-cyan-100 dark:border-cyan-900/50"
                >
                  <MapPin size={13} className="text-cyan-600 dark:text-cyan-400" />
                </div>
                <span className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                  {address}
                </span>
              </div>

              <div className="flex gap-3 items-center">
                <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center
                  bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/50"
                >
                  <Phone size={13} className="text-blue-600 dark:text-blue-400" />
                </div>
                <a
                  href={`tel:+91${whatsappNumber}`}
                  onClick={handleContactClick}
                  className="text-sm text-slate-500 dark:text-slate-400
                    hover:text-cyan-600 dark:hover:text-cyan-400
                    transition-colors duration-200 font-medium"
                >
                  +91 {whatsappNumber.replace(/(\d{5})(\d{5})/, "$1 $2")}
                </a>
              </div>

              <div className="flex gap-3 items-center">
                <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center
                  bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900/50"
                >
                  <Mail size={13} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <a
                  href={`mailto:${email}`}
                  className="text-sm text-slate-500 dark:text-slate-400
                    hover:text-cyan-600 dark:hover:text-cyan-400
                    transition-colors duration-200 font-medium break-all"
                >
                  {email}
                </a>
              </div>
            </div>
          </div>

          {/* ── Contact Form ── */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest
              text-slate-400 dark:text-slate-500 mb-5"
            >
              Send Message
            </h4>

            <form
              action={`https://formsubmit.co/${email}`}
              method="POST"
              className="space-y-3"
            >
              <input type="hidden" name="_captcha" value="true" />

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full px-3.5 py-2.5 rounded-xl text-sm
                  bg-slate-50 dark:bg-slate-900
                  border border-slate-200 dark:border-slate-800
                  focus:border-cyan-400 dark:focus:border-cyan-600
                  focus:ring-4 focus:ring-cyan-500/10
                  text-slate-800 dark:text-slate-200
                  placeholder:text-slate-400 dark:placeholder:text-slate-600
                  outline-none transition-all duration-200 font-medium"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full px-3.5 py-2.5 rounded-xl text-sm
                  bg-slate-50 dark:bg-slate-900
                  border border-slate-200 dark:border-slate-800
                  focus:border-cyan-400 dark:focus:border-cyan-600
                  focus:ring-4 focus:ring-cyan-500/10
                  text-slate-800 dark:text-slate-200
                  placeholder:text-slate-400 dark:placeholder:text-slate-600
                  outline-none transition-all duration-200 font-medium"
              />

              <textarea
                name="message"
                placeholder="Your Message..."
                rows={3}
                required
                className="w-full px-3.5 py-2.5 rounded-xl text-sm
                  bg-slate-50 dark:bg-slate-900
                  border border-slate-200 dark:border-slate-800
                  focus:border-cyan-400 dark:focus:border-cyan-600
                  focus:ring-4 focus:ring-cyan-500/10
                  text-slate-800 dark:text-slate-200
                  placeholder:text-slate-400 dark:placeholder:text-slate-600
                  outline-none transition-all duration-200
                  resize-none font-medium"
              />

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2
                  bg-slate-900 dark:bg-cyan-500
                  hover:bg-cyan-600 dark:hover:bg-cyan-400
                  text-white text-sm font-semibold
                  py-2.5 rounded-xl
                  transition-all duration-200
                  shadow-md hover:shadow-cyan-500/20"
              >
                <Send size={14} />
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800/60
          flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p className="text-xs text-slate-400 dark:text-slate-600 font-medium">
            © {new Date().getFullYear()} {companyName} Solutions. Crafted with ❤️ in India.
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-600 font-medium">
            B2B Digital Solutions
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;