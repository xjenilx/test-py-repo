import { useState, useEffect, useCallback } from 'react';

const STORAGE_BASE_KEY = 'dsa-progress';

const getUserKey = () => {
    const email = localStorage.getItem('userEmail');
    return email ? `${STORAGE_BASE_KEY}-${email}` : `${STORAGE_BASE_KEY}-guest`;
};

const DEFAULT_DATA = {
    completed: 0,
    streak: 0,
    lastActivityDate: null,
    clickedProblems: [], // Track unique URLs clicked
    subtopics: {} // Store completed subtopic IDs
};

export const useProgress = () => {
    const [progressData, setProgressData] = useState(() => {
        const key = getUserKey();
        const saved = localStorage.getItem(key);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                return { ...DEFAULT_DATA, ...parsed };
            } catch (e) {
                console.error("Error parsing progress data", e);
            }
        }
        return DEFAULT_DATA;
    });

    const updateProgress = useCallback((newData) => {
        setProgressData(prev => {
            const key = getUserKey();
            const updated = { ...prev, ...newData };
            localStorage.setItem(key, JSON.stringify(updated));
            window.dispatchEvent(new Event('storage'));
            return updated;
        });
    }, []);

    const trackProblemClick = useCallback((problemUrl) => {
        setProgressData(prev => {
            const key = getUserKey();
            const today = new Date().toDateString();
            const lastDate = prev.lastActivityDate;

            let newStreak = prev.streak;
            let newLastActivityDate = prev.lastActivityDate;

            // 1. Handle Streak Logic
            if (!lastDate) {
                newStreak = 1;
                newLastActivityDate = today;
            } else if (lastDate !== today) {
                const last = new Date(lastDate);
                const current = new Date(today);
                const diffTime = Math.abs(current - last);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                if (diffDays === 1) {
                    newStreak += 1;
                } else if (diffDays > 1) {
                    newStreak = 1;
                }
                newLastActivityDate = today;
            }

            // 2. Handle Problem Completion Logic
            const alreadyClicked = prev.clickedProblems.includes(problemUrl);
            const newClickedProblems = alreadyClicked
                ? prev.clickedProblems
                : [...prev.clickedProblems, problemUrl];

            const newCompleted = newClickedProblems.length;

            const updated = {
                ...prev,
                streak: newStreak,
                lastActivityDate: newLastActivityDate,
                clickedProblems: newClickedProblems,
                completed: newCompleted
            };

            localStorage.setItem(key, JSON.stringify(updated));
            window.dispatchEvent(new Event('storage'));
            return updated;
        });
    }, []);

    // Sync across tabs/components AND handle user changes
    useEffect(() => {
        const handleSync = () => {
            const key = getUserKey();
            const saved = localStorage.getItem(key);
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    setProgressData({ ...DEFAULT_DATA, ...parsed });
                } catch (e) {
                    console.error("Error syncing progress data", e);
                }
            } else {
                // If no data for this user, reset to default
                setProgressData(DEFAULT_DATA);
            }
        };

        window.addEventListener('storage', handleSync);

        // Initial sync check in case user changed in this tab
        handleSync();

        return () => window.removeEventListener('storage', handleSync);
    }, []);

    return {
        ...progressData,
        trackProblemClick,
        updateProgress
    };
};

export default useProgress;
