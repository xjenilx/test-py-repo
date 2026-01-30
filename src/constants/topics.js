export const TOPICS_DATA = {
    Beginner: [
        {
            id: 'b1',
            title: "Time and Space Complexity 🧠",
            description: "Learn how to analyze the performance of your code. Big O notation is the vibe here.",
            subtopics: ["Big O Notation", "Best, Average, Worst Case", "Space Complexity"]
        },
        {
            id: 'b2',
            title: "Arrays 🔢",
            subtopics: ["Reverse an array", "Find the max/min", "Kadane's Algorithm"],
            practiceLinks: [
                { name: "Two Sum", url: "https://leetcode.com/problems/two-sum/" },
                { name: "Best Time to Buy and Sell Stock", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
                { name: "Maximum Subarray (Kadane's)", url: "https://leetcode.com/problems/maximum-subarray/" },
                { name: "Move Zeroes", url: "https://leetcode.com/problems/move-zeroes/" },
                { name: "Merge Intervals", url: "https://leetcode.com/problems/merge-intervals/" }
            ]
        },
        {
            id: 'b3',
            title: "Strings ✂️",
            subtopics: ["Palindromes", "Substrings", "Anagrams", "String reversal"],
            practiceLinks: [
                { name: "Valid Palindrome", url: "https://leetcode.com/problems/valid-palindrome/" },
                { name: "Valid Anagram", url: "https://leetcode.com/problems/valid-anagram/" },
                { name: "Longest Substring", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
                { name: "Group Anagrams", url: "https://leetcode.com/problems/group-anagrams/" }
            ]
        },
        {
            id: 'b4',
            title: "Hashing (HashMap/Set) ⚡",
            subtopics: ["Frequency count", "Finding duplicates", "Two Sum problem"],
            practiceLinks: [
                { name: "Two Sum (HashMap)", url: "https://leetcode.com/problems/two-sum/" },
                { name: "Contains Duplicate", url: "https://leetcode.com/problems/contains-duplicate/" },
                { name: "Top K Frequent", url: "https://leetcode.com/problems/top-k-frequent-elements/" }
            ]
        },
        {
            id: 'b5',
            title: "Recursion & Backtracking 🔁",
            subtopics: ["Factorial", "Fibonacci", "Tower of Hanoi"],
            practiceLinks: [
                { name: "Climbing Stairs", url: "https://leetcode.com/problems/climbing-stairs/" }
            ]
        }
    ],
    Advance: [
        {
            id: 'a1',
            title: "Searching Algorithms 🔍",
            subtopics: ["Binary Search", "Ternary Search", "Interpolation Search"],
            practiceLinks: [
                { name: "Binary Search", url: "https://leetcode.com/problems/binary-search/" },
                { name: "Search in Rotated Array", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/" }
            ]
        },
        {
            id: 'a2',
            title: "Sorting Algorithms 📊",
            subtopics: ["Merge Sort", "Quick Sort", "Heap Sort", "Counting Sort"],
            practiceLinks: [
                { name: "Sort an Array", url: "https://leetcode.com/problems/sort-an-array/" },
                { name: "Merge Sorted Array", url: "https://leetcode.com/problems/merge-sorted-array/" }
            ]
        },
        {
            id: 'a3',
            title: "Trees & Graphs 🌳",
            subtopics: ["Binary Trees", "BST", "DFS & BFS", "Dijkstra's Algorithm"],
            practiceLinks: [
                { name: "Invert Binary Tree", url: "https://leetcode.com/problems/invert-binary-tree/" },
                { name: "Maximum Depth", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
                { name: "Number of Islands", url: "https://leetcode.com/problems/number-of-islands/" }
            ]
        },
        {
            id: 'a4',
            title: "Dynamic Programming 💡",
            subtopics: ["Memoization", "Tabulation", "Knapsack Problem", "LCS"],
            practiceLinks: [
                { name: "Climbing Stairs", url: "https://leetcode.com/problems/climbing-stairs/" },
                { name: "House Robber", url: "https://leetcode.com/problems/house-robber/" },
                { name: "Longest Increasing Subsequence", url: "https://leetcode.com/problems/longest-increasing-subsequence/" },
                { name: "Coin Change", url: "https://leetcode.com/problems/coin-change/" }
            ]
        },
        {
            id: 'a5',
            title: "System Design 🏗️",
            subtopics: ["Load Balancing", "Caching", "Database Sharding", "CAP Theorem"]
        }
    ],
    "All-in-one": [
        {
            id: 'aio1',
            title: "Core Essentials 🧱",
            subtopics: ["Arrays", "Strings", "Complexity Analysis"],
            practiceLinks: [
                { name: "Two Sum", url: "https://leetcode.com/problems/two-sum/" },
                { name: "Valid Palindrome", url: "https://leetcode.com/problems/valid-palindrome/" }
            ]
        },
        {
            id: 'aio2',
            title: "Must-Know Algos 🚀",
            subtopics: ["Binary Search", "Merge Sort", "Two Sum"],
            practiceLinks: [
                { name: "Binary Search", url: "https://leetcode.com/problems/binary-search/" },
                { name: "Search in Rotated Array", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/" }
            ]
        },
        {
            id: 'aio3',
            title: "Advanced Mastery 🏆",
            subtopics: ["Trees", "Graphs", "Dynamic Programming"],
            practiceLinks: [
                { name: "Invert Binary Tree", url: "https://leetcode.com/problems/invert-binary-tree/" },
                { name: "Number of Islands", url: "https://leetcode.com/problems/number-of-islands/" },
                { name: "Climbing Stairs", url: "https://leetcode.com/problems/climbing-stairs/" }
            ]
        }
    ]
};
