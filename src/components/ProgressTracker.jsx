import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import useProgress from "../hooks/useProgress";
// import "./Home.css";

const ProgressTracker = () => {
    const { completed, streak } = useProgress();
    const total = 500; // Total mock problems

    const progress = (completed / total) * 100;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-4 right-4 z-50 pointer-events-none"
        >
            <motion.div
                className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 pointer-events-auto w-72"
                whileHover={{ scale: 1.02 }}
            >
                <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-sm flex items-center gap-2">
                        <TrendingUp size={16} className="text-green-500" />
                        Daily Progress
                    </h4>
                    <span className="text-xs bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded-full font-medium">
                        {streak} Day Streak 🔥
                    </span>
                </div>

                <div className="relative h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden mb-3">
                    <motion.div
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-indigo-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    />
                </div>

                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>{completed} Solved</span>
                    <span>{total} Total</span>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default ProgressTracker;
