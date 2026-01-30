import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { TOPICS_DATA } from "../constants/topics";
import { CheckCircle, Circle, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import useProgress from "../hooks/useProgress";
import "./Panel.css";

const Panel = () => {
  const { level } = useParams();
  const navigate = useNavigate();
  const { trackProblemClick, updateProgress, subtopics: completedSubtopics } = useProgress();

  // Normalize level keys (capitalized) to match data
  const dataKey = level && (
    level.toLowerCase() === 'begineer' ? 'Beginner' :
      level.charAt(0).toUpperCase() + level.slice(1).toLowerCase()
  );

  const topics = TOPICS_DATA[dataKey] || [];

  const toggleSubtopic = (topicId, subtopic) => {
    const key = `${topicId}-${subtopic}`;
    const isNowDone = !completedSubtopics[key];

    const newSubtopics = {
      ...completedSubtopics,
      [key]: isNowDone
    };

    // Calculate total solved from all subtopics
    const totalSolved = Object.values(newSubtopics).filter(Boolean).length;

    updateProgress({
      subtopics: newSubtopics,
      completed: totalSolved
    });

    if (isNowDone) {
      toast.success("Topic Completed! 🎉");
    }
  };

  if (!topics.length) {
    return (
      <div className="w-screen min-h-screen pt-40 px-6 bg-white dark:bg-[#0a0a0c] transition-colors duration-300">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-12 bg-gray-50 dark:bg-[#080808] rounded-[3rem] border border-gray-100 dark:border-gray-800/30 shadow-2xl shadow-indigo-500/5"
          >
            <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-900/20 rounded-3xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mx-auto mb-8 font-black text-4xl">
              🤔
            </div>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-4">
              Level not found
            </h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 font-medium mb-10 leading-relaxed">
              We couldn't find the DSA level you're looking for. It might have moved or doesn't exist yet. Keep exploring the roadmap!
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 mx-auto"
            >
              <ArrowLeft size={20} /> Return to Mission Control
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-screen min-h-screen pt-28 panel-container px-6 md:px-12 pb-20 bg-white dark:bg-[#0a0a0c]" id="container">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <motion.button
            whileHover={{ x: -4 }}
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors font-black text-sm uppercase tracking-widest"
          >
            <ArrowLeft size={18} /> Back home
          </motion.button>

          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tighter flex items-center gap-4">
            <span className="text-indigo-600 dark:text-indigo-500">{dataKey}</span> Mastery
          </h2>

          <div className="hidden md:block px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-xl font-bold text-xs">
            {topics.length} Modules
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {topics.map((topic, idx) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-xl shadow-indigo-500/5 border border-gray-100 dark:border-gray-700/50 hover:border-indigo-200 dark:hover:border-indigo-900 transition-all flex flex-col group"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {topic.title}
                </h3>
              </div>

              {topic.description && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 font-medium leading-relaxed">
                  {topic.description}
                </p>
              )}

              <div className="space-y-3 mb-8">
                {topic.subtopics.map((sub) => {
                  const isDone = completedSubtopics[`${topic.id}-${sub}`];
                  return (
                    <motion.li
                      key={sub}
                      whileHover={{ x: 4 }}
                      className={`flex items-center gap-4 p-3 rounded-2xl cursor-pointer transition-all border ${isDone ? 'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-900/50' : 'bg-gray-50 dark:bg-gray-900/50 border-transparent hover:border-gray-200 dark:hover:border-gray-700'}`}
                      onClick={() => toggleSubtopic(topic.id, sub)}
                    >
                      <div className={`transition-colors ${isDone ? 'text-emerald-500' : 'text-gray-300 dark:text-gray-600'}`}>
                        {isDone ? <CheckCircle size={22} /> : <Circle size={22} />}
                      </div>
                      <span className={`font-bold text-sm ${isDone ? 'text-gray-400 line-through dark:text-gray-600' : 'text-gray-700 dark:text-gray-200'}`}>
                        {sub}
                      </span>
                    </motion.li>
                  );
                })}
              </div>

              {topic.practiceLinks && (
                <div className="mt-auto pt-8 border-t border-gray-100 dark:border-gray-700">
                  <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-4">Practice Grounds</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {topic.practiceLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackProblemClick(link.url)}
                        className="px-4 py-3 bg-gray-50 dark:bg-gray-900/80 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-indigo-600 hover:text-white transition-all flex items-center justify-between group/link shadow-sm"
                      >
                        {link.name}
                        <ArrowLeft size={14} className="rotate-180 opacity-0 group-hover/link:opacity-100 transition-all" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-6">
          <Link to="/roadmap">
            <button className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all">
              Complete Roadmap
            </button>
          </Link>
          <a
            href="https://discord.gg/FsWzCm9W"
            target="_blank"
            rel="noreferrer"
            className="px-10 py-4 border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 rounded-2xl font-black hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all flex items-center justify-center"
          >
            Join Chat Circle
          </a>
        </div>
      </div>
    </div>
  );
};

export default Panel;
