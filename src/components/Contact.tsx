import React, { useState } from "react";
import { portfolio } from "../data/portfolio";
import { FiMail, FiMapPin, FiExternalLink } from "react-icons/fi";
import { IoPaperPlaneOutline } from "react-icons/io5";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

interface ContactCardProps {
  href: string;
  label: string;
  value: string;
  icon: React.ReactNode;
  iconClassName: string;
  external?: boolean;
}

const ContactCard: React.FC<ContactCardProps> = ({ href, label, value, icon, iconClassName, external }) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    className="contact-link flex min-w-0 items-center gap-3.5 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-500 px-4 sm:px-5 py-4 rounded-2xl transition-all duration-200 group"
  >
    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${iconClassName}`}>
      {icon}
    </div>
    <div className="min-w-0">
      <span className="block text-xs text-slate-400 font-medium">{label}</span>
      <span className="block break-words text-sm font-semibold text-slate-200 transition-colors group-hover:text-white">
        {value}
      </span>
    </div>
  </a>
);

const contactLinks: ContactCardProps[] = [
  {
    label: "Email",
    value: portfolio.socials.email,
    href: `mailto:${portfolio.socials.email}`,
    icon: <FiMail size={18} />,
    iconClassName: "bg-blue-500/10 border border-blue-500/30 text-blue-400"
  },
  {
    label: "Location",
    value: portfolio.socials.location,
    href: portfolio.socials.mapsUrl,
    external: true,
    icon: <FiMapPin size={18} />,
    iconClassName: "bg-blue-500/10 border border-blue-500/30 text-blue-400"
  },
  {
    label: "GitHub",
    value: "github.com/niloy-datta",
    href: portfolio.socials.github,
    external: true,
    icon: <FaGithub size={18} />,
    iconClassName: "bg-slate-800/80 border border-slate-700 text-slate-300 group-hover:text-white"
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/niloy-d",
    href: portfolio.socials.linkedin,
    external: true,
    icon: <FaLinkedin size={18} />,
    iconClassName: "bg-blue-500/10 border border-blue-500/30 text-blue-400"
  }
];

const Contact: React.FC = () => {
  const [fullName, setFullName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${fullName || "Portfolio Visitor"}`);
    const body = encodeURIComponent(
      `${message}\n\n---\nSender: ${fullName}\nEmail: ${emailAddress}`
    );
    window.location.href = `mailto:${portfolio.socials.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-14 md:py-20 bg-slate-950/70 border-t border-slate-800/60 relative overflow-hidden">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-6xl relative z-10">
        <div className="text-center md:text-left mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-100">
            Let's Connect
          </h2>
          <p className="text-slate-400 text-sm md:text-base mt-2">
            Interested in software development, learning opportunities and meaningful collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 items-stretch mb-8">
          <div className="minimal-card p-5 sm:p-7 md:p-9 flex flex-col justify-between relative overflow-hidden group">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Send a message
              </h3>
              <p className="text-sm text-slate-400 mt-1 mb-6">
                Opens your email app with the message filled in.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-950/70 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    className="w-full bg-slate-950/70 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-slate-950/70 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors text-sm resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="interactive-link w-full py-4 px-6 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-3 cursor-pointer mt-6"
                >
                  <IoPaperPlaneOutline size={20} className="stroke-[2.5]" />
                  <span>OPEN IN EMAIL APP</span>
                </button>
              </form>
            </div>
          </div>

          <div className="minimal-card overflow-hidden relative min-h-[320px] sm:min-h-[420px] flex flex-col">
            <div className="absolute top-4 left-4 z-20 bg-slate-950/90 backdrop-blur-md border border-slate-800 rounded-2xl p-3.5 shadow-2xl max-w-[260px]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-400"></span>
                  <span className="font-bold text-white text-sm">Sylhet Base</span>
                </div>
                <a
                  href={portfolio.socials.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                  title="Open in Google Maps"
                >
                  <FiExternalLink size={14} />
                </a>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Upashahar D Block, Sylhet, Bangladesh
              </p>
              <p className="text-[10px] text-slate-500 mt-0.5">
                No reviews
              </p>
            </div>

            <div className="w-full h-full relative overflow-hidden flex-1 min-h-[320px] sm:min-h-[380px]">
              <iframe
                title="Sylhet Base Location"
                src="https://maps.google.com/maps?q=24.888110,91.883741&hl=en&z=15&output=embed"
                className="w-full h-full border-0 min-h-[320px] sm:min-h-[380px] pointer-events-auto filter invert-[90%] hue-rotate-180 contrast-[90%] brightness-[85%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>

              <div className="absolute top-[52%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none flex flex-col items-center">
                <div className="relative flex items-center justify-center">
                  <span className="w-4 h-4 rounded-full bg-blue-400 border-2 border-slate-900 relative z-10"></span>
                </div>
                <div className="bg-slate-950/95 border border-slate-700/80 text-white font-bold text-[11px] px-2.5 py-1 rounded-lg shadow-xl mt-1.5 whitespace-nowrap">
                  Sylhet Base
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactLinks.map((link) => (
            <ContactCard key={link.label} {...link} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
