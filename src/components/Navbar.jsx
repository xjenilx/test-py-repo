import { useState } from "react";
import { IoMdHome } from "react-icons/io";
import { CgDetailsMore } from "react-icons/cg";
import { PiNumberSquareThreeBold, PiIntersectThreeBold } from "react-icons/pi";
import { Link, useNavigate } from "react-router-dom";
import { LiaWpbeginner } from "react-icons/lia";
import { MdMenu, MdClose } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";
import { Contact, Eye } from "lucide-react";
import UserDropdown from "./UserDropdown";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login status on mount and listen for changes
  useState(() => {
    const checkAuth = () => {
      const auth = localStorage.getItem('isAuthenticated');
      setIsLoggedIn(!!auth);
    };
    checkAuth();

    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    window.dispatchEvent(new Event('storage'));
    setIsLoggedIn(false);
    navigate('/');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] navbar-glass transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 group"
          onClick={() => { setIsMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 transform transition-transform group-hover:rotate-6">
            <IoMdHome size={22} />
          </div>
          <span className="text-2xl font-black tracking-tighter text-gray-900 dark:text-white group-hover:text-indigo-600 transition-colors">
            DSATogether
          </span>
        </Link>

        {/* Desktop Links - Middle */}
        <div className="hidden lg:flex items-center gap-1 bg-gray-100/50 dark:bg-gray-800/50 p-1.5 rounded-2xl border border-gray-200/20">
          {[
            { to: '/about', label: 'About', icon: <CgDetailsMore size={16} /> },
            { to: '/contact', label: 'Contact', icon: <Contact size={16} /> },
            { to: '/Beginner', label: 'Beginner', icon: <LiaWpbeginner size={16} /> },
            { to: '/Advance', label: 'Advance', icon: <PiIntersectThreeBold size={16} /> },
            { to: '/All-in-one', label: 'All-in-one', icon: <PiNumberSquareThreeBold size={16} /> },
            { to: '/visualizer', label: 'Visualizer', icon: <Eye size={16} /> },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-5 py-2 rounded-xl text-xs font-black text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-white transition-all shadow-sm shadow-transparent hover:shadow-indigo-500/5 flex items-center gap-2"
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </div>

        {/* Auth / Right side */}
        <div className="hidden lg:flex items-center gap-4">
          {isLoggedIn ? (
            <UserDropdown
              userEmail={localStorage.getItem('userEmail')}
              onLogout={handleLogout}
            />
          ) : (
            <Link
              to="/auth/login"
              className="px-8 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-xs transition-all active:scale-95 shadow-xl shadow-indigo-500/20"
            >
              Get Started
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all"
        >
          {isMobileMenuOpen ? <MdClose size={28} /> : <MdMenu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white dark:bg-[#0a0a0c] border-b border-gray-100 dark:border-gray-800 p-6 flex flex-col gap-4 shadow-2xl"
          >
            {[
              { to: '/about', label: 'About', icon: <CgDetailsMore size={20} /> },
              { to: '/contact', label: 'Contact', icon: <Contact size={20} /> },
              { to: '/Beginner', label: 'Beginner', icon: <LiaWpbeginner size={20} /> },
              { to: '/Advance', label: 'Advance', icon: <PiIntersectThreeBold size={20} /> },
              { to: '/All-in-one', label: 'All-in-one', icon: <PiNumberSquareThreeBold size={20} /> },
              { to: '/visualizer', label: 'Visualizer', icon: <Eye size={20} /> },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMobileMenu}
                className="flex items-center gap-4 p-3 rounded-2xl text-lg font-black text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-indigo-600 transition-colors"
              >
                <div className="text-indigo-500">{item.icon}</div>
                {item.label}
              </Link>
            ))}
            <hr className="border-gray-100 dark:border-gray-800 my-2" />
            {isLoggedIn ? (
              <button
                onClick={() => { handleLogout(); closeMobileMenu(); }}
                className="w-full py-4 bg-gray-900 dark:bg-gray-800 text-white rounded-2xl font-black flex items-center justify-center gap-2"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/auth/login"
                onClick={closeMobileMenu}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-center shadow-lg shadow-indigo-500/20"
              >
                Sign In
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;