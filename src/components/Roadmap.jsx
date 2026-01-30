import React from "react";
import { TOPICS_DATA } from "../constants/topics";
import useProgress from "../hooks/useProgress";
import "./Roadmap.css";

const Roadmap = () => {
  const { trackProblemClick } = useProgress();
  // Combine all topics for the roadmap view
  const allLevels = [
    { name: "Beginner", data: TOPICS_DATA.Beginner },
    { name: "Advance", data: TOPICS_DATA.Advance },
    { name: "All-in-one", data: TOPICS_DATA["All-in-one"] }
  ];

  return (
    <div className="roadmap-container bg-white dark:bg-gray-900 transition-colors duration-300 pt-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 pt-10">🚀 Master DSA Roadmap</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Your step-by-step guide from basic data structures to advanced algorithmic mastery.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-12 pb-20">
        {allLevels.map((level) => (
          <div key={level.name} className="roadmap-level-section">
            <h2 className="text-2xl font-black text-purple-600 dark:text-purple-400 mb-6 flex items-center gap-3">
              <span className="bg-purple-100 dark:bg-purple-900/30 px-3 py-1 rounded-lg">
                {level.name === "Beginner" ? "🌱" : "🔥"}
              </span>
              {level.name} Path
            </h2>

            <div className="space-y-6 border-l-4 border-purple-200 dark:border-purple-800 ml-4 pl-8">
              {level.data.map((topic, index) => (
                <div key={topic.id} className="roadmap-topic-card relative bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all">
                  {/* Timeline dot */}
                  <div className="absolute -left-11 top-8 w-6 h-6 bg-purple-500 rounded-full border-4 border-white dark:border-gray-900" />

                  <h3 className="text-xl font-bold mb-2 flex items-center justify-between">
                    {topic.title}
                    <span className="text-xs font-mono text-gray-400">Step {index + 1}</span>
                  </h3>

                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 italic">
                    {topic.description || "Master the core concepts of this topic."}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {topic.subtopics.map(sub => (
                      <span key={sub} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs rounded-full">
                        {sub}
                      </span>
                    ))}
                  </div>

                  {topic.practiceLinks && (
                    <div className="practice-links mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Practice Problems:</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {topic.practiceLinks.map((link) => (
                          <a
                            key={link.name}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackProblemClick(link.url)}
                            className="text-sm text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1"
                          >
                            {link.name} 🔗
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2">
        <button
          className="px-8 py-3 bg-purple-600 text-white font-bold rounded-full shadow-lg hover:bg-purple-700 hover:scale-105 transition-all flex items-center gap-2"
          onClick={() => window.history.back()}
        >
          ← Back to Journey
        </button>
      </div>
    </div>
  );
};

export default Roadmap;
