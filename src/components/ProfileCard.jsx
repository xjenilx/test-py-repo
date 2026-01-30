import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Activity, Star, Trophy, Target, ShieldCheck, ChevronRight } from 'lucide-react';
import useProgress from '../hooks/useProgress';

const ProfileCard = ({ userInfo }) => {
    const { completed, streak } = useProgress();
    const userRole = localStorage.getItem('userRole') || 'Student';

    const roleColors = {
        'Student': 'text-blue-500 bg-blue-50/50 dark:bg-blue-900/20',
        'Mentor': 'text-purple-500 bg-purple-50/50 dark:bg-purple-900/20',
        'Contributor': 'text-orange-500 bg-orange-50/50 dark:bg-orange-900/20'
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl shadow-indigo-500/5 dark:shadow-none border border-gray-100 dark:border-gray-700 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-bl-full -mr-20 -mt-20 pointer-events-none transition-transform group-hover:scale-110 duration-700" />

            <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                {/* Avatar Section */}
                <div className="relative">
                    <div className="w-28 h-28 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-indigo-500/20 transform transition-transform hover:scale-105 duration-300">
                        <span className="text-5xl font-black select-none">{userInfo.name.charAt(0)}</span>
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-white dark:bg-gray-800 p-1.5 rounded-full shadow-lg border-2 border-indigo-500">
                        <ShieldCheck size={20} className="text-indigo-500" />
                    </div>
                </div>

                {/* User Stats Section */}
                <div className="flex-1 text-center md:text-left">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-3">
                        <h2 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
                            Welcome back, {userInfo.name}! 👋
                        </h2>
                        <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${roleColors[userRole] || roleColors.Student}`}>
                            {userRole}
                        </span>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-4 text-gray-500 dark:text-gray-400 mb-8">
                        <span className="flex items-center gap-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer font-medium">
                            <Mail size={16} />
                            {userInfo.email}
                        </span>
                        <span className="hidden md:block text-gray-200 dark:text-gray-700">|</span>
                        <span className="flex items-center gap-2 text-orange-500 font-black">
                            <Activity size={18} />
                            {streak} Day Streak 🔥
                        </span>
                    </div>

                    {/* Metric Badges */}
                    <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                        <div className="flex items-center gap-3 px-5 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800 transition-all hover:border-indigo-200 dark:hover:border-indigo-900">
                            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
                                <Target size={18} />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase font-black text-gray-400 dark:text-gray-500 leading-none mb-1">Status</p>
                                <p className="font-bold text-gray-900 dark:text-gray-100">Beginner</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 px-5 py-3 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800 transition-all hover:border-emerald-200 dark:hover:border-emerald-900">
                            <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl">
                                <Trophy size={18} />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase font-black text-gray-400 dark:text-gray-500 leading-none mb-1">Solved</p>
                                <p className="font-bold text-gray-900 dark:text-gray-100">{completed} Problems</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Button */}
                <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black shadow-xl shadow-indigo-500/20 transition-all flex items-center gap-3 group"
                >
                    Daily Check-in
                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
            </div>
        </div>
    );
};

export default ProfileCard;
