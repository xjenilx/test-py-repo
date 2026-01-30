import React from 'react';
import { motion } from 'framer-motion';
import {
    Heart,
    Sparkles,
    BookOpen,
    Target,
    ArrowLeft,
    ChevronRight,
    Star,
    MessageCircle,
    Layout,
    Code2,
    Compass
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Resources = () => {
    const navigate = useNavigate();

    const sections = [
        {
            title: "What is DSA?",
            color: "bg-gray-50 dark:bg-gray-900/50",
            icon: <BookOpen className="text-indigo-600 dark:text-indigo-400" />,
            content: "Data Structures are specialized formats for organizing and storing data, while Algorithms are the step-by-step procedures for processing that data efficiently."
        },
        {
            title: "Data Structures",
            color: "bg-gray-50 dark:bg-gray-900/50",
            icon: <Layout className="text-purple-600 dark:text-purple-400" />,
            content: "From elementary Arrays to complex Graphs, choosing the right structure is the first step in optimizing code performance."
        },
        {
            title: "Algorithms",
            color: "bg-gray-50 dark:bg-gray-900/50",
            icon: <Code2 className="text-emerald-600 dark:text-emerald-400" />,
            content: "The logic behind searching, sorting, and dynamic problem-solving. It's the engine that makes your data structures come to life."
        },
        {
            title: "Mastery Flow",
            color: "bg-gray-50 dark:bg-gray-900/50",
            icon: <Compass className="text-orange-600 dark:text-orange-400" />,
            content: "Honing your skills through patterns. Understanding the 'why' behind the logic is essential for acing high-stakes technical interviews."
        }
    ];

    const roadmap = [
        {
            phase: "Foundations",
            duration: "Phase 1",
            items: [
                "Language Syntax (C++, Java, or Python)",
                "Basic Operators, Conditionals & Loops",
                "Asymptotic Analysis (Big O Notation)"
            ]
        },
        {
            phase: "Linear Data Modeling",
            duration: "Phase 2",
            items: [
                "Arrays & String Manipulation",
                "Linked List Implementations",
                "Stack & Queue Data Structures"
            ]
        },
        {
            phase: "Hierarchical & Relationship Data",
            duration: "Phase 3",
            items: [
                "Tree Traversals & Binary Search Trees",
                "Graph Theory: BFS & DFS",
                "Recursion & Divide and Conquer Sorting"
            ]
        },
        {
            phase: "Optimization Techniques",
            duration: "Phase 4",
            items: [
                "Dynamic Programming Patterns",
                "Greedy Strategy Applications",
                "Advanced Data: Heaps, Tries & Disjoint Sets"
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-white dark:bg-[#121214] pt-28 pb-20 transition-colors duration-400">
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-8">
                    <div className="max-w-3xl">
                        <motion.button
                            whileHover={{ x: -4 }}
                            onClick={() => navigate('/')}
                            className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-black text-xs uppercase tracking-widest mb-6"
                        >
                            <ArrowLeft size={16} /> Dashboard
                        </motion.button>
                        <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 tracking-tighter">
                            DSA <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Knowledge</span> Base
                        </h1>
                        <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl">
                            A curated repository of foundational concepts, structured roadmaps, and high-quality practice resources to accelerate your learning journey.
                        </p>
                    </div>
                </div>

                {/* Quick Notes Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
                    {sections.map((section, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`${section.color} p-10 rounded-[2rem] border border-gray-100 dark:border-gray-800/50 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300`}
                        >
                            <div className="w-14 h-14 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-8 shadow-sm text-2xl">
                                {section.icon}
                            </div>
                            <h3 className="text-xl font-black mb-4 text-gray-900 dark:text-white tracking-tight">{section.title}</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed font-medium">
                                {section.content}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Roadmap List */}
                <div className="bg-gray-50/50 dark:bg-gray-900/30 rounded-[3rem] p-8 md:p-16 border border-gray-100 dark:border-gray-800/80 mb-24 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                        <Star size={200} className="text-indigo-500" />
                    </div>

                    <div className="relative z-10">
                        <h2 className="text-4xl font-black mb-16 dark:text-white text-gray-900 tracking-tighter flex items-center gap-4">
                            The Master <span className="text-indigo-600 italic">Curriculum</span>
                        </h2>

                        <div className="space-y-12">
                            {roadmap.map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="flex flex-col md:flex-row gap-12 pb-12 border-b border-gray-100 dark:border-gray-800 last:border-0 last:pb-0"
                                >
                                    <div className="md:w-1/3">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 px-4 py-2 rounded-full mb-4 inline-block">{step.duration}</span>
                                        <h4 className="text-2xl font-black dark:text-white text-gray-900 tracking-tight">{step.phase}</h4>
                                    </div>
                                    <div className="md:w-2/3">
                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {step.items.map((item, i) => (
                                                <li key={i} className="flex items-center gap-3 text-gray-500 dark:text-gray-400 font-bold text-sm">
                                                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" /> {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom CTA Section */}
                <div className="flex flex-col lg:flex-row gap-8">
                    <motion.div
                        whileHover={{ y: -4 }}
                        className="flex-1 bg-gray-900 rounded-[2.5rem] p-12 text-white relative overflow-hidden group shadow-2xl"
                    >
                        <div className="relative z-10 flex flex-col justify-center h-full">
                            <h3 className="text-3xl font-black mb-4 tracking-tighter">Consistency is Key 🗝️</h3>
                            <p className="text-gray-400 text-lg mb-10 max-w-sm">
                                Join our community platform and start solving at least one challenge every single day.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <a href="https://leetcode.com/explore/featured/card/leetcodes-interview-crash-course-data-structures-and-algorithms/" target="_blank" rel="noreferrer" className="px-8 py-4 bg-white text-gray-900 rounded-2xl font-black hover:bg-indigo-50 transition-all active:scale-95 shadow-lg">Open LeetCode</a>
                                <a href="https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/" target="_blank" rel="noreferrer" className="px-8 py-4 bg-gray-800 text-white border border-gray-700 rounded-2xl font-black hover:bg-gray-700 transition-all active:scale-95">Explore GFG</a>
                            </div>
                        </div>
                        <Sparkles className="absolute right-[-20px] bottom-[-20px] text-white/5 w-64 h-64 group-hover:rotate-12 transition-transform duration-1000" />
                    </motion.div>

                    <div className="lg:w-96 bg-indigo-600 rounded-[2.5rem] p-12 text-white flex flex-col items-center justify-center text-center shadow-2xl shadow-indigo-500/20">
                        <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mb-8 shadow-inner backdrop-blur-md">
                            <MessageCircle size={40} />
                        </div>
                        <h4 className="text-2xl font-black mb-2 tracking-tight">Need Support?</h4>
                        <p className="text-indigo-100 font-medium mb-8">Discuss problems and roadblocks with our circle of mentors.</p>
                        <a
                            href="https://discord.gg/FsWzCm9W"
                            target="_blank"
                            rel="noreferrer"
                            className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black hover:bg-indigo-50 transition-all shadow-lg active:scale-95 flex items-center justify-center"
                        >
                            Join Discord
                        </a>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Resources;
