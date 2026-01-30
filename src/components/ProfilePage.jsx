import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Activity, Star, Trophy, Target, ShieldCheck, User, Calendar, MapPin, Link as LinkIcon, Save } from 'lucide-react';
import { toast } from 'sonner';
import useProgress from '../hooks/useProgress';

const ProfilePage = () => {
    const { completed, streak } = useProgress();
    const [isEditing, setIsEditing] = useState(false);

    // User data state with persistence
    const [userData, setUserData] = useState(() => {
        const email = localStorage.getItem('userEmail') || 'guest@example.com';
        return {
            name: localStorage.getItem('userName') || email.split('@')[0] || 'User',
            email: email,
            bio: localStorage.getItem('userBio') || 'Passionate DSA explorer on a journey to master algorithms and data structures.',
            location: localStorage.getItem('userLocation') || 'Internet',
            role: localStorage.getItem('userRole') || 'Student',
            joinedDate: localStorage.getItem('userJoinedDate') || 'Jan 2026'
        };
    });

    const handleSave = () => {
        localStorage.setItem('userName', userData.name);
        localStorage.setItem('userBio', userData.bio);
        localStorage.setItem('userLocation', userData.location);
        setIsEditing(false);
        toast.success("Profile updated successfully! ✨");
    };

    const roleColors = {
        'Student': 'text-blue-500 bg-blue-50 dark:bg-blue-900/20',
        'Mentor': 'text-purple-500 bg-purple-50 dark:bg-purple-900/20',
        'Contributor': 'text-orange-500 bg-orange-50 dark:bg-orange-900/20'
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#0a0a0c] pt-28 pb-20 transition-colors duration-300">
            <div className="max-w-5xl mx-auto px-6">
                {/* Profile Header Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-[#080808] rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-indigo-500/5 border border-gray-100 dark:border-gray-800/30 relative overflow-hidden mb-8"
                >
                    <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-bl-full -mr-32 -mt-32 pointer-events-none" />

                    <div className="flex flex-col md:flex-row items-center md:items-start gap-10 relative z-10">
                        {/* Avatar */}
                        <div className="relative">
                            <div className="w-40 h-40 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-indigo-500/20 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                <span className="text-7xl font-black select-none">{userData.name.charAt(0).toUpperCase()}</span>
                            </div>
                            <div className="absolute -bottom-3 -right-3 bg-white dark:bg-[#080808] p-3 rounded-2xl shadow-xl border-4 border-white dark:border-[#080808]">
                                <ShieldCheck size={28} className="text-indigo-500" />
                            </div>
                        </div>

                        {/* Info */}
                        <div className="flex-1 text-center md:text-left pt-4">
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-4">
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={userData.name}
                                        onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                                        className="text-4xl font-black tracking-tighter text-gray-900 dark:text-white bg-transparent border-b-2 border-indigo-500 focus:outline-none max-w-xs"
                                    />
                                ) : (
                                    <h1 className="text-5xl font-black tracking-tighter text-gray-900 dark:text-white">
                                        {userData.name}
                                    </h1>
                                )}
                                <span className={`px-6 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${roleColors[userData.role] || roleColors.Student}`}>
                                    {userData.role}
                                </span>
                            </div>

                            <div className="flex flex-wrap justify-center md:justify-start gap-6 text-gray-500 dark:text-gray-400 mb-8 font-medium">
                                <span className="flex items-center gap-2">
                                    <Mail size={18} /> {userData.email}
                                </span>
                                <span className="flex items-center gap-2">
                                    <Calendar size={18} /> Joined {userData.joinedDate}
                                </span>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={userData.location}
                                        onChange={(e) => setUserData({ ...userData, location: e.target.value })}
                                        className="flex items-center gap-2 bg-transparent border-b border-indigo-400 focus:outline-none"
                                        placeholder="Location"
                                    />
                                ) : (
                                    <span className="flex items-center gap-2">
                                        <MapPin size={18} /> {userData.location}
                                    </span>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8">
                                <div className="px-8 py-4 bg-gray-50 dark:bg-[#0c0c0c] rounded-3xl border border-gray-100 dark:border-gray-800/50">
                                    <p className="text-[10px] uppercase font-black text-gray-400 mb-1 tracking-widest">Streak</p>
                                    <p className="text-2xl font-black text-orange-500">{streak} Days 🔥</p>
                                </div>
                                <div className="px-8 py-4 bg-gray-50 dark:bg-[#0c0c0c] rounded-3xl border border-gray-100 dark:border-gray-800/50">
                                    <p className="text-[10px] uppercase font-black text-gray-400 mb-1 tracking-widest">Solved</p>
                                    <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{completed} Problems</p>
                                </div>
                            </div>

                            <div className="flex justify-center md:justify-start">
                                {isEditing ? (
                                    <button
                                        onClick={handleSave}
                                        className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                                    >
                                        <Save size={18} /> Save Profile
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-black rounded-2xl font-black shadow-lg hover:scale-105 active:scale-95 transition-all"
                                    >
                                        Edit Profile
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Secondary Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* About Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="md:col-span-2 bg-white dark:bg-[#080808] rounded-[2rem] p-8 border border-gray-100 dark:border-gray-800/30"
                    >
                        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6">Bio</h2>
                        {isEditing ? (
                            <textarea
                                value={userData.bio}
                                onChange={(e) => setUserData({ ...userData, bio: e.target.value })}
                                className="w-full min-h-[120px] p-4 bg-gray-50 dark:bg-[#0c0c0c] rounded-2xl border border-indigo-400 focus:outline-none text-gray-600 dark:text-gray-400 font-medium"
                            />
                        ) : (
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
                                {userData.bio}
                            </p>
                        )}

                        <div className="mt-10 pt-8 border-t border-gray-50 dark:border-gray-800/50 flex gap-4">
                            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer">
                                <LinkIcon size={20} />
                            </div>
                            <div className="px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-xl text-sm font-black text-gray-700 dark:text-gray-300 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer flex items-center gap-2">
                                <Activity size={16} /> Activity Log
                            </div>
                        </div>
                    </motion.div>

                    {/* Achievements Summary */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white dark:bg-[#080808] rounded-[2rem] p-8 border border-gray-100 dark:border-gray-800/30"
                    >
                        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6 text-center">Badges</h2>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { icon: <Star className="text-yellow-500" />, label: 'Fast Learner' },
                                { icon: <Trophy className="text-indigo-500" />, label: '10 Day Hero' },
                                { icon: <Target className="text-emerald-500" />, label: 'Accuracy' },
                                { icon: <Activity className="text-orange-500" />, label: 'Consistency' },
                            ].map((badge, i) => (
                                <div key={i} className="flex flex-col items-center gap-2 p-4 bg-gray-50 dark:bg-[#0c0c0c] rounded-2xl border border-gray-50 dark:border-gray-800">
                                    {badge.icon}
                                    <span className="text-[10px] font-black uppercase text-gray-500">{badge.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
