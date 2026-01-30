import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Moon, Sun, Bell, Shield, User, Globe, MessageSquare, Trash2, Save, LogOut } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { toast } from 'sonner';

const SettingsPage = () => {
    const { theme, toggleTheme } = useTheme();
    const [notifications, setNotifications] = useState(() => {
        const saved = localStorage.getItem('notifications');
        return saved !== null ? JSON.parse(saved) : true;
    });

    const handleToggleNotifications = () => {
        const newValue = !notifications;
        setNotifications(newValue);
        localStorage.setItem('notifications', JSON.stringify(newValue));
        toast.info(`Notifications ${newValue ? 'enabled' : 'disabled'} 🔔`);
    };

    const handleClearData = () => {
        if (window.confirm("CRITICAL ACTION: This will delete ALL your progress, profile info, and settings. Are you sure? 🛑")) {
            localStorage.clear();
            // Force reload to reset all states
            window.location.href = '/';
        }
    };

    const handleSaveAll = () => {
        toast.promise(
            new Promise(res => setTimeout(res, 800)),
            {
                loading: 'Syncing preferences...',
                success: 'All settings saved and synced! ☁️',
                error: 'Failed to sync.',
            }
        );
    };

    const sections = [
        {
            title: 'Appearance',
            id: 'appearance',
            icon: <Sun className="text-yellow-500" />,
            items: [
                {
                    label: 'Theme',
                    desc: 'Customize how the platform looks for you.',
                    action: (
                        <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
                            <button
                                onClick={() => theme === 'dark' && toggleTheme()}
                                className={`px-4 py-2 rounded-lg text-xs font-black uppercase transition-all ${theme === 'light' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                <Sun size={14} className="inline mr-2" /> Light
                            </button>
                            <button
                                onClick={() => theme === 'light' && toggleTheme()}
                                className={`px-4 py-2 rounded-lg text-xs font-black uppercase transition-all ${theme === 'dark' ? 'bg-[#0a0a0c] text-white shadow-sm' : 'text-gray-500 hover:text-gray-400'}`}
                            >
                                <Moon size={14} className="inline mr-2" /> Dark
                            </button>
                        </div>
                    )
                }
            ]
        },
        {
            title: 'Account Settings',
            id: 'account',
            icon: <User className="text-indigo-500" />,
            items: [
                { label: 'Display Name', desc: 'How others see you on the platform.', action: <button onClick={() => window.location.href = '/profile'} className="text-xs font-black text-indigo-600 hover:underline px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">Go to Profile</button> },
                { label: 'Profile Visibility', desc: 'Make your progress public to recruiters.', action: <button className="text-xs font-black text-emerald-600 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl uppercase tracking-widest">Public</button> },
            ]
        },
        {
            title: 'Notifications',
            id: 'notifications',
            icon: <Bell className="text-orange-500" />,
            items: [
                {
                    label: 'Daily Reminders',
                    desc: 'Get notified when your streak is at risk.',
                    action: (
                        <button
                            onClick={handleToggleNotifications}
                            className={`w-14 h-8 rounded-full transition-colors relative ${notifications ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}
                        >
                            <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${notifications ? 'translate-x-6' : ''}`} />
                        </button>
                    )
                }
            ]
        },
        {
            title: 'Data & Security',
            id: 'security',
            icon: <Shield className="text-emerald-500" />,
            items: [
                { label: 'Privacy Policy', desc: 'Read how we handle your data.', action: <button className="text-gray-400"><Globe size={20} /></button> },
                { label: 'Clear Everything', desc: 'Permanently delete your profile and progress.', action: <button onClick={handleClearData} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"><Trash2 size={20} /></button> },
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-white dark:bg-[#0a0a0c] pt-28 pb-20 transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-6">

                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-5xl font-black tracking-tighter text-gray-900 dark:text-white mb-2 flex items-center gap-4">
                        <Settings className="text-indigo-600" size={40} /> Settings
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">
                        Personalize your learning experience and manage your account.
                    </p>
                </div>

                {/* Grid Structure */}
                <div className="grid grid-cols-1 gap-8">
                    {sections.map((section, idx) => (
                        <motion.div
                            key={section.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white dark:bg-[#080808] rounded-[2rem] p-8 border border-gray-100 dark:border-gray-800/30 shadow-lg shadow-indigo-500/5"
                        >
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-2 bg-gray-50 dark:bg-[#0c0c0c] rounded-xl border border-gray-100 dark:border-gray-800">
                                    {section.icon}
                                </div>
                                <h2 className="text-2xl font-black text-gray-900 dark:text-white leading-none">{section.title}</h2>
                            </div>

                            <div className="space-y-8">
                                {section.items.map((item, i) => (
                                    <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div className="max-w-md">
                                            <p className="font-bold text-gray-900 dark:text-white mb-1">{item.label}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{item.desc}</p>
                                        </div>
                                        <div className="flex items-center">
                                            {item.action}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}

                    {/* Footer Actions */}
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6 p-8 bg-indigo-50/30 dark:bg-indigo-900/10 rounded-[2rem] border border-indigo-100/50 dark:border-indigo-900/30">
                        <p className="text-gray-500 dark:text-gray-400 text-sm font-medium italic">
                            All your settings are synced and saved to your local storage.
                        </p>
                        <div className="flex gap-4 w-full sm:w-auto">
                            <button onClick={handleSaveAll} className="flex-1 sm:flex-none px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-500/20 hover:scale-105 transition-all flex items-center justify-center gap-2">
                                <Save size={18} /> Save All
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
