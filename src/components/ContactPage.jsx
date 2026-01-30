import emailjs from "@emailjs/browser";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MessageSquare,
  Send,
  ChevronDown,
  ArrowLeft,
  HelpCircle,
  CheckCircle2
} from "lucide-react";

const ContactPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("contact");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [activeFaq, setActiveFaq] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_USER_ID
      )
      .then(() => {
        toast.success("Message sent! We'll be in touch soon. 🚀");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        toast.error("Oops! Something went wrong. Please try again.");
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const faqData = [
    {
      question: "How do I get started with DSA?",
      answer: "Start with our Beginner section. We've laid out the basics—Arrays, Strings, and Complexity—in a logical order to build your confidence from Day 1."
    },
    {
      question: "What's the difference between Beginner and Advanced?",
      answer: "Beginner focuses on fundamentals (Arrays, Linked Lists, Recursion). Advanced dives into complex logic like Dynamic Programming, Graphs, and System Design."
    },
    {
      question: "Is this platform suitable for interview prep?",
      answer: "Yes! Our curated roadmap and practice problems are specifically selected based on patterns frequently asked in FAANG and top tech company interviews."
    },
    {
      question: "How long until I see results?",
      answer: "Consistency is everything. With just 1-2 problems daily, most learners see a significant improvement in their problem-solving logic within 3-4 months."
    }
  ];

  return (
    <div className="min-h-screen pt-28 pb-20 bg-white dark:bg-[#0a0a0c] transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col items-center mb-16">
          <motion.button
            whileHover={{ x: -4 }}
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-black text-sm uppercase tracking-widest mb-8"
          >
            <ArrowLeft size={18} /> Back home
          </motion.button>

          <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tighter mb-4 text-center">
            Let's <span className="text-indigo-600 dark:text-indigo-500">Connect</span>
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 text-center max-w-xl">
            Have questions about the roadmap or just want to share your progress? We're all ears!
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center mb-12 p-1 bg-gray-100 dark:bg-gray-800 rounded-2xl max-w-xs mx-auto shadow-inner">
          <button
            onClick={() => setActiveTab("contact")}
            className={`flex-1 py-2 rounded-xl text-sm font-black transition-all ${activeTab === 'contact' ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'}`}
          >
            Contact
          </button>
          <button
            onClick={() => setActiveTab("faq")}
            className={`flex-1 py-2 rounded-xl text-sm font-black transition-all ${activeTab === 'faq' ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'}`}
          >
            FAQ
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "contact" ? (
            <motion.div
              key="contact"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-indigo-500/5 border border-gray-100 dark:border-gray-700"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 px-1">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="John Doe"
                      className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none font-medium dark:text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 px-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="john@example.com"
                      className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none font-medium dark:text-white"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 px-1">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="5"
                    placeholder="Tell us what's on your mind..."
                    className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none font-medium resize-none dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black shadow-xl shadow-indigo-500/20 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Send size={18} /> Send Message</>}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="faq"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="space-y-4"
            >
              {faqData.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  >
                    <span className="font-black text-gray-900 dark:text-white">{faq.question}</span>
                    <ChevronDown size={20} className={`text-indigo-500 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {activeFaq === idx && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 pb-6 text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer info */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex items-center gap-4 p-6 bg-indigo-50 dark:bg-indigo-900/10 rounded-3xl border border-indigo-100 dark:border-indigo-900/30">
            <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400">Email Us</p>
              <p className="font-bold dark:text-white">support@dsatogether.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-6 bg-emerald-50 dark:bg-emerald-900/10 rounded-3xl border border-emerald-100 dark:border-emerald-900/30">
            <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-lg">
              <HelpCircle size={24} />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Community FAQ</p>
              <p className="font-bold dark:text-white">Updated daily by mentors</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
