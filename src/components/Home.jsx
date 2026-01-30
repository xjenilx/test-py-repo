import { useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  LiaWpbeginner
} from "react-icons/lia";
import {
  PiNumberSquareThreeBold,
  PiIntersectThreeBold
} from "react-icons/pi";
import {
  BookOpen,
  Code2,
  Trophy,
  Target,
  Activity,
  Heart,
  ChevronRight,
  Sparkles,
  Search,
  Layout
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ProfileCard from "./ProfileCard";

const Home = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const checkAuth = () => {
      const auth = localStorage.getItem('isAuthenticated');
      const email = localStorage.getItem('userEmail');
      setIsLoggedIn(!!auth);
      setUserEmail(email || "");
      setUserName(email ? email.split('@')[0] : "Guest");
    };
    checkAuth();
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  const handleLevelClick = (level) => {
    navigate(`/${level}`);
  };

  const dailyPick = {
    title: "Two Sum",
    difficulty: "Easy",
    tags: ["Arrays", "Hash Table"],
    link: "https://leetcode.com/problems/two-sum/description/"
  };

  return (
    <div className="home-container min-h-screen pt-24 pb-12 transition-colors duration-300 bg-white dark:bg-[#0a0a0c] overflow-x-hidden">
      <div className="container mx-auto px-6">

        {/* Hero Section */}
        <header className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-bold text-sm mb-6 border border-indigo-100 dark:border-indigo-800"
          >
            <span className="mr-2">✨</span> Learning is better when we do it together
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">
            Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">DSA</span> Challenges
          </h1>
          <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A curated community platform to learn, practice, and grow your algorithmic skills together.
          </p>
        </header>

        {/* User Status / Auth Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          {isLoggedIn ? (
            <ProfileCard userInfo={{ name: userName, email: userEmail }} />
          ) : (
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl pointer-events-none" />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                  <h2 className="text-3xl font-black mb-2">Ready to level up? 🚀</h2>
                  <p className="text-indigo-100 text-lg opacity-90 max-w-md">
                    Join our friendly circle of developers and track your daily coding progress.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/auth/signup"
                    className="px-8 py-4 bg-white text-indigo-600 rounded-2xl font-black hover:bg-indigo-50 transition-colors shadow-lg active:scale-95"
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/auth/login"
                    className="px-8 py-4 bg-indigo-500/30 border-2 border-white/20 text-white rounded-2xl font-black hover:bg-white/10 transition-colors active:scale-95"
                  >
                    Log In
                  </Link>
                </div>
              </div>
            </div>
          )}
        </motion.section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Level Cards Section */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Beginner */}
            <div
              className="group bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-700 shadow-xl hover:shadow-indigo-500/10 transition-all cursor-pointer relative overflow-hidden"
              onClick={() => handleLevelClick("Beginner")}
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 scale-150 rotate-12 group-hover:rotate-0 transition-transform">
                <LiaWpbeginner size={80} />
              </div>
              <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                <BookOpen size={28} />
              </div>
              <h3 className="text-2xl font-black mb-3 text-gray-900 dark:text-white">Beginner</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
                Perfect for those starting their DSA journey. Fundamentals and basic arrays.
              </p>
              <div className="flex items-center text-emerald-500 font-bold gap-2 group-hover:gap-4 transition-all">
                Explore Topics <ChevronRight size={18} />
              </div>
            </div>

            {/* Advance */}
            <div
              className="group bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-700 shadow-xl hover:shadow-purple-500/10 transition-all cursor-pointer relative overflow-hidden"
              onClick={() => handleLevelClick("Advance")}
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 scale-150 rotate-12 group-hover:rotate-0 transition-transform">
                <PiNumberSquareThreeBold size={80} />
              </div>
              <div className="w-14 h-14 bg-purple-50 dark:bg-purple-900/30 text-purple-500 rounded-2xl flex items-center justify-center mb-6">
                <Code2 size={28} />
              </div>
              <h3 className="text-2xl font-black mb-3 text-gray-900 dark:text-white">Advance</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
                Intermediate concepts like Trees, Graphs, and Dynamic Programming.
              </p>
              <div className="flex items-center text-purple-500 font-bold gap-2 group-hover:gap-4 transition-all">
                Challenge Yourself <ChevronRight size={18} />
              </div>
            </div>

            {/* All-in-one */}
            <div
              className="group md:col-span-2 bg-gradient-to-r from-gray-900 to-indigo-950 dark:from-indigo-950 dark:to-black rounded-[2.5rem] p-8 border border-white/5 shadow-2xl transition-all cursor-pointer relative overflow-hidden"
              onClick={() => navigate("/roadmap")}
            >
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <div className="w-12 h-12 bg-white/10 text-white rounded-xl flex items-center justify-center mb-4 backdrop-blur-md">
                    <Layout size={24} />
                  </div>
                  <h3 className="text-2xl font-black mb-2 text-white">Full Roadmap</h3>
                  <p className="text-indigo-200/70 max-w-sm">
                    Comprehensive guide from scratch to advanced mastery.
                  </p>
                </div>
                <div className="px-8 py-3 bg-white text-indigo-950 rounded-2xl font-black hover:bg-indigo-50 transition-colors">
                  View Roadmap
                </div>
              </div>
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 transition-transform">
                <PiIntersectThreeBold size={120} />
              </div>
            </div>
          </div>

          {/* Sidebar: Daily Pick & Community */}
          <div className="space-y-6">
            {/* Daily Pick */}
            <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-[2.5rem] p-8">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-500 font-black mb-6">
                <Sparkles size={18} fill="currentColor" /> Daily Pick
              </div>
              <h4 className="text-2xl font-black text-gray-900 dark:text-white mb-2">{dailyPick.title}</h4>
              <div className="flex gap-2 mb-6">
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 text-xs font-bold rounded-full">{dailyPick.difficulty}</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                {dailyPick.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-amber-800/50 dark:text-amber-400/50">#{tag}</span>
                ))}
              </div>
              <a
                href={dailyPick.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-white rounded-2xl font-black hover:bg-amber-600 transition-all active:scale-95 shadow-lg shadow-amber-200 dark:shadow-none"
              >
                Solve Now <ChevronRight size={18} />
              </a>
            </div>

            {/* Free Resources Card */}
            <Link
              to="/resources"
              className="block bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30 rounded-[2.5rem] p-8 hover:border-indigo-500/30 transition-all group"
            >
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-black mb-4">
                <Heart size={18} fill="currentColor" /> Free Resources
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm font-medium mb-4 group-hover:text-indigo-600 transition-colors">
                Access our shared drive of notes, cheat sheets, and interview guides.
              </p>
              <div className="text-indigo-500 font-bold text-sm flex items-center gap-2">
                Browse Drive <ChevronRight size={16} />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
