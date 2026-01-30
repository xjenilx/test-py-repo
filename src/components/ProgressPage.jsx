import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, CheckCircle, Clock, Award, BarChart3, ChevronRight, Zap } from 'lucide-react';
import useProgress from '../hooks/useProgress';

import { TOPICS_DATA } from '../constants/topics';
import { toast } from 'sonner';

const ProgressPage = () => {
    const { completed, streak, updateProgress } = useProgress();

    // Calculate real totals from TOPICS_DATA
    const stats = Object.keys(TOPICS_DATA).reduce((acc, key) => {
        const categoryTopics = TOPICS_DATA[key];
        const subtopicsCount = categoryTopics.reduce((sum, topic) => sum + topic.subtopics.length, 0);
        acc[key] = {
            total: subtopicsCount,
            name: key
        };
        acc.allTotal += subtopicsCount;
        return acc;
    }, { allTotal: 0 });

    const totalProblems = stats.allTotal || 44; // Fallback if data is missing
    const progressPercent = Math.min((completed / totalProblems) * 100, 100);

    const handleReset = () => {
        if (window.confirm("Are you sure you want to reset all your progress? This action cannot be undone. ⚠️")) {
            localStorage.removeItem('dsa-progress');
            updateProgress({
                completed: 0,
                streak: 0,
                lastActivityDate: null,
                clickedProblems: [],
                subtopics: {}
            });
            toast.success("Progress has been reset. Starting fresh! 🚀");
        }
    };

    const levels = [
        { name: 'Beginner', solved: Math.min(completed, stats.Beginner.total), total: stats.Beginner.total, color: 'indigo' },
        { name: 'Intermediate', solved: Math.max(0, Math.min(completed - stats.Beginner.total, stats.Advance.total)), total: stats.Advance.total, color: 'blue' },
        { name: 'Master', solved: Math.max(0, completed - stats.Beginner.total - stats.Advance.total), total: stats["All-in-one"].total, color: 'purple' },
    ];

    return (
        <div className="min-h-screen bg-white dark:bg-[#0a0a0c] pt-28 pb-20 transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-6">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-12">
                    <div>
                        <h1 className="text-6xl font-black tracking-tighter text-gray-900 dark:text-white mb-4">
                            Your <span className="text-emerald-500 italic underline decoration-wavy decoration-emerald-200 dark:decoration-emerald-900">Progress</span>
                        </h1>
                        <p className="text-xl text-gray-500 dark:text-gray-400 font-medium">
                            Tracking every milestone on your way to mastery.
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <div className="px-6 py-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-3xl border border-emerald-100 dark:border-emerald-800/50 flex items-center gap-3">
                            <Zap className="text-emerald-600 dark:text-emerald-400" />
                            <div>
                                <p className="text-[10px] uppercase font-black text-emerald-600/60 dark:text-emerald-400/60 leading-none mb-1">Current Streak</p>
                                <p className="text-2xl font-black text-emerald-700 dark:text-emerald-300">{streak} Days</p>
                            </div>
                        </div>
                        <button
                            onClick={handleReset}
                            className="px-6 py-4 bg-rose-50 dark:bg-rose-900/20 rounded-3xl border border-rose-100 dark:border-rose-800/50 text-rose-600 dark:text-rose-400 font-black text-xs uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all"
                        >
                            Reset
                        </button>
                    </div>
                </div>

                {/* Progress Overview Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-[#080808] rounded-[2.5rem] p-10 border border-gray-100 dark:border-gray-800/30 shadow-2xl shadow-indigo-500/5 mb-12"
                >
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        {/* Circle Chart */}
                        <div className="relative w-48 h-48 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="96" cy="96" r="80"
                                    className="stroke-gray-100 dark:stroke-gray-800"
                                    strokeWidth="16" fill="transparent"
                                />
                                <motion.circle
                                    cx="96" cy="96" r="80"
                                    className="stroke-emerald-500"
                                    strokeWidth="16" fill="transparent"
                                    strokeDasharray={2 * Math.PI * 80}
                                    initial={{ strokeDashoffset: 2 * Math.PI * 80 }}
                                    animate={{ strokeDashoffset: (2 * Math.PI * 80) * (1 - progressPercent / 100) }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute flex flex-col items-center">
                                <span className="text-4xl font-black text-gray-900 dark:text-white">{Math.round(progressPercent)}%</span>
                                <span className="text-[10px] uppercase font-black text-gray-400 tracking-widest leading-none">Overall</span>
                            </div>
                        </div>

                        {/* Stats Info */}
                        <div className="flex-1 w-full space-y-8">
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                <div>
                                    <p className="flex items-center gap-2 text-gray-400 font-bold text-sm mb-2">
                                        <CheckCircle size={16} className="text-emerald-500" /> Solved
                                    </p>
                                    <p className="text-3xl font-black text-gray-900 dark:text-white">{completed}</p>
                                </div>
                                <div>
                                    <p className="flex items-center gap-2 text-gray-400 font-bold text-sm mb-2">
                                        <TrendingUp size={16} className="text-indigo-500" /> Mastery
                                    </p>
                                    <p className="text-3xl font-black text-gray-900 dark:text-white">
                                        {progressPercent > 80 ? 'Wizarding' : progressPercent > 40 ? 'Intermediate' : 'Beginner'}
                                    </p>
                                </div>
                                <div>
                                    <p className="flex items-center gap-2 text-gray-400 font-bold text-sm mb-2">
                                        <Clock size={16} className="text-orange-500" /> Goal
                                    </p>
                                    <p className="text-3xl font-black text-gray-900 dark:text-white">{totalProblems}</p>
                                </div>
                            </div>

                            {/* Legend/Bar */}
                            <div className="space-y-4 pt-4 border-t border-gray-50 dark:border-gray-800/50">
                                {levels.map((level, i) => (
                                    <div key={i} className="space-y-2">
                                        <div className="flex justify-between text-xs font-black uppercase tracking-widest text-gray-500">
                                            <span>{level.name}</span>
                                            <span>{level.solved} / {level.total}</span>
                                        </div>
                                        <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${(level.solved / level.total) * 100}%` }}
                                                className={`h-full ${i === 0 ? 'bg-indigo-500' : i === 1 ? 'bg-blue-500' : 'bg-purple-500'}`}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Master Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Mastery Card */}
                    <div className="bg-white dark:bg-[#080808] rounded-[2rem] p-8 border border-gray-100 dark:border-gray-800/30">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 rounded-2xl">
                                <BarChart3 size={24} />
                            </div>
                            <h3 className="text-2xl font-black text-gray-900 dark:text-white">Skill Mastery</h3>
                        </div>
                        <div className="space-y-6">
                            {['Arrays', 'Linked Lists', 'Trees', 'Dynamic Programming'].map((skill, i) => (
                                <div key={skill} className="flex items-center justify-between group cursor-pointer">
                                    <span className="font-bold text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 transition-colors uppercase tracking-widest text-xs">{skill}</span>
                                    <div className="flex items-center gap-3">
                                        <span className={`text-xs font-bold ${i < 2 ? 'text-emerald-500' : 'text-gray-400 italic'}`}>
                                            {i < 2 ? 'Mastered 🎉' : 'Learning...'}
                                        </span>
                                        <ChevronRight size={16} className="text-gray-300 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Milestones Card */}
                    <div className="bg-white dark:bg-[#080808] rounded-[2rem] p-8 border border-gray-100 dark:border-gray-800/30">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-orange-50 dark:bg-orange-900/30 text-orange-600 rounded-2xl">
                                <Award size={24} />
                            </div>
                            <h3 className="text-2xl font-black text-gray-900 dark:text-white">Milestones</h3>
                        </div>
                        <div className="flex flex-col gap-4">
                            <div className="p-4 bg-gray-50 dark:bg-[#0c0c0c] rounded-2xl border border-transparent hover:border-gray-200 dark:hover:border-gray-800 transition-all">
                                <p className="text-xs font-black text-gray-400 mb-1">NEXT GOAL</p>
                                <p className="font-bold text-gray-900 dark:text-white">Solve 10 more Problems to reach "Intermediate"</p>
                            </div>
                            <div className="p-4 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-2xl border border-emerald-100/50 dark:border-emerald-900/30">
                                <p className="text-xs font-black text-emerald-600/60 mb-1 tracking-widest uppercase">LAST UNLOCKED</p>
                                <p className="font-bold text-emerald-700 dark:text-emerald-300">5-Day Hot Streak! 🔥</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProgressPage;
