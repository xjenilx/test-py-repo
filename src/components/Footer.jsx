import { Link } from "react-router-dom";
import {
  Github,
  Linkedin,
  Twitter,
  MessageSquare,
  Heart,
  MapPin,
  Mail,
  ArrowUpRight,
  Home,
  Info,
  BookOpen,
  Zap,
  Send
} from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/xjenilx", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/jjinme/", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/", label: "Twitter" },
    { icon: MessageSquare, href: "https://discord.gg/FsWzCm9W", label: "Discord" },
  ];

  const quickLinks = [
    { name: "Home", path: "/", icon: <Home size={16} /> },
    { name: "About", path: "/about", icon: <Info size={16} /> },
    { name: "Beginner", path: "/Beginner", icon: <BookOpen size={16} /> },
    { name: "Advanced", path: "/Advance", icon: <Zap size={16} /> },
    { name: "Contact", path: "/contact", icon: <Send size={16} /> },
  ];

  return (
    <footer className="relative bg-[#0d0d0f] text-gray-400 pt-24 pb-12 overflow-hidden border-t border-gray-800/50">
      {/* Subtle Background Element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">

          {/* Brand Column */}
          <div className="lg:col-span-1 border-b border-gray-800 md:border-0 pb-12 md:pb-0">
            <Link to="/" className="inline-flex items-center gap-3 mb-8 group">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:rotate-6 transition-transform">
                <Zap size={22} fill="currentColor" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">
                DSATogether
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-500 mb-8 max-w-xs font-medium">
              We bridge the gap between complex algorithms and practical understanding. Built for the next generation of engineers.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-gray-800/50 border border-gray-700/50 flex items-center justify-center text-gray-400 hover:bg-indigo-600 hover:text-white hover:border-indigo-500 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-500 mb-8">Navigation</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group flex items-center text-sm font-bold text-gray-400 hover:text-white transition-colors"
                  >
                    <span className="mr-3 text-indigo-500/50 group-hover:text-indigo-400 transition-colors">{link.icon}</span>
                    {link.name}
                    <ArrowUpRight size={14} className="ml-2 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-30 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-500 mb-8">Get in Touch</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-gray-800/50 border border-gray-700/50 flex items-center justify-center text-gray-400 group-hover:text-indigo-400 transition-colors">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-white uppercase mb-1">Office</p>
                    <p className="text-sm text-gray-500 font-medium">West Bengal, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-gray-800/50 border border-gray-700/50 flex items-center justify-center text-gray-400 group-hover:text-indigo-400 transition-colors">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-white uppercase mb-1">Email</p>
                    <a href="mailto:letsdodsa@gmail.com" className="text-sm text-gray-500 hover:text-indigo-400 transition-colors font-medium">hello@dsatogether.com</a>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-600/10 to-transparent p-6 rounded-3xl border border-indigo-500/10 hidden sm:block">
                <h5 className="text-sm font-black text-white mb-2">Join our Newsletter</h5>
                <p className="text-xs text-gray-500 font-medium mb-4 leading-relaxed">Get weekly DSA tips and problem breakdowns.</p>
                <div className="flex gap-2">
                  <input type="email" placeholder="Email addr..." className="bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-2 text-xs w-full focus:outline-none focus:border-indigo-500 transition-all" />
                  <button className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all"><Send size={16} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-10 border-t border-gray-800/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-bold text-gray-600">
            © {new Date().getFullYear()} LetsDoDsaTogether. Crafted for future engineers.
          </p>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-500">
            <span>Made with</span>
            <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" />
            <span>in West Bengal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;