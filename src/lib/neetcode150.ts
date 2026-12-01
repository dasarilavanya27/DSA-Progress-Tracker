import type { Category, Problem } from "./types";

/**
 * Canonical NeetCode category order. Used everywhere we render
 * problems / category progress so they appear in the standard order.
 */
export const CATEGORIES_ORDER: Category[] = [
  "Arrays & Hashing",
  "Two Pointers",
  "Sliding Window",
  "Stack",
  "Binary Search",
  "Linked List",
  "Trees",
  "Heap",
  "Backtracking",
  "Graphs",
  "Dynamic Programming",
];

type Seed = Omit<Problem, "id" | "status" | "solvedAt">;

const seed: Seed[] = [
  // Arrays & Hashing
  { name: "Contains Duplicate", category: "Arrays & Hashing", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/contains-duplicate/" },
  { name: "Valid Anagram", category: "Arrays & Hashing", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/valid-anagram/" },
  { name: "Two Sum", category: "Arrays & Hashing", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/two-sum/" },
  { name: "Group Anagrams", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/group-anagrams/" },
  { name: "Top K Frequent Elements", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/top-k-frequent-elements/" },
  { name: "Encode and Decode Strings", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/encode-and-decode-strings/" },
  { name: "Product of Array Except Self", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/product-of-array-except-self/" },
  { name: "Valid Sudoku", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/valid-sudoku/" },
  { name: "Longest Consecutive Sequence", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-consecutive-sequence/" },

  // Two Pointers
  { name: "Valid Palindrome", category: "Two Pointers", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/valid-palindrome/" },
  { name: "Two Sum II - Input Array Is Sorted", category: "Two Pointers", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/" },
  { name: "3Sum", category: "Two Pointers", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/3sum/" },
  { name: "Container With Most Water", category: "Two Pointers", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/container-with-most-water/" },
  { name: "Trapping Rain Water", category: "Two Pointers", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/trapping-rain-water/" },

  // Sliding Window
  { name: "Best Time to Buy and Sell Stock", category: "Sliding Window", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
  { name: "Longest Substring Without Repeating Characters", category: "Sliding Window", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
  { name: "Longest Repeating Character Replacement", category: "Sliding Window", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-repeating-character-replacement/" },
  { name: "Permutation in String", category: "Sliding Window", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/permutation-in-string/" },
  { name: "Minimum Window Substring", category: "Sliding Window", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/minimum-window-substring/" },
  { name: "Sliding Window Maximum", category: "Sliding Window", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/sliding-window-maximum/" },

  // Stack
  { name: "Valid Parentheses", category: "Stack", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/valid-parentheses/" },
  { name: "Min Stack", category: "Stack", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/min-stack/" },
  { name: "Evaluate Reverse Polish Notation", category: "Stack", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/evaluate-reverse-polish-notation/" },
  { name: "Generate Parentheses", category: "Stack", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/generate-parentheses/" },
  { name: "Daily Temperatures", category: "Stack", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/daily-temperatures/" },
  { name: "Car Fleet", category: "Stack", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/car-fleet/" },
  { name: "Largest Rectangle in Histogram", category: "Stack", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/largest-rectangle-in-histogram/" },

  // Binary Search
  { name: "Binary Search", category: "Binary Search", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/binary-search/" },
  { name: "Search a 2D Matrix", category: "Binary Search", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/search-a-2d-matrix/" },
  { name: "Koko Eating Bananas", category: "Binary Search", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/koko-eating-bananas/" },
  { name: "Find Minimum in Rotated Sorted Array", category: "Binary Search", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
  { name: "Search in Rotated Sorted Array", category: "Binary Search", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
  { name: "Time Based Key-Value Store", category: "Binary Search", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/time-based-key-value-store/" },
  { name: "Median of Two Sorted Arrays", category: "Binary Search", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/median-of-two-sorted-arrays/" },

  // Linked List
  { name: "Reverse Linked List", category: "Linked List", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/reverse-linked-list/" },
  { name: "Merge Two Sorted Lists", category: "Linked List", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/merge-two-sorted-lists/" },
  { name: "Reorder List", category: "Linked List", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/reorder-list/" },
  { name: "Remove Nth Node From End of List", category: "Linked List", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
  { name: "Copy List with Random Pointer", category: "Linked List", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/copy-list-with-random-pointer/" },
  { name: "Add Two Numbers", category: "Linked List", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/add-two-numbers/" },
  { name: "Linked List Cycle", category: "Linked List", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/linked-list-cycle/" },
  { name: "Find the Duplicate Number", category: "Linked List", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/find-the-duplicate-number/" },
  { name: "LRU Cache", category: "Linked List", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/lru-cache/" },
  { name: "Merge K Sorted Lists", category: "Linked List", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/merge-k-sorted-lists/" },
  { name: "Reverse Nodes in K-Group", category: "Linked List", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/reverse-nodes-in-k-group/" },

  // Trees
  { name: "Invert Binary Tree", category: "Trees", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/invert-binary-tree/" },
  { name: "Maximum Depth of Binary Tree", category: "Trees", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
  { name: "Diameter of Binary Tree", category: "Trees", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/diameter-of-binary-tree/" },
  { name: "Balanced Binary Tree", category: "Trees", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/balanced-binary-tree/" },
  { name: "Same Tree", category: "Trees", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/same-tree/" },
  { name: "Subtree of Another Tree", category: "Trees", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/subtree-of-another-tree/" },
  { name: "Lowest Common Ancestor of a BST", category: "Trees", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
  { name: "Binary Tree Level Order Traversal", category: "Trees", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
  { name: "Binary Tree Right Side View", category: "Trees", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/binary-tree-right-side-view/" },
  { name: "Count Good Nodes in Binary Tree", category: "Trees", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/count-good-nodes-in-binary-tree/" },
  { name: "Validate Binary Search Tree", category: "Trees", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/validate-binary-search-tree/" },
  { name: "Kth Smallest Element in a BST", category: "Trees", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
  { name: "Construct Binary Tree from Preorder and Inorder Traversal", category: "Trees", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/" },
  { name: "Binary Tree Maximum Path Sum", category: "Trees", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },
  { name: "Serialize and Deserialize Binary Tree", category: "Trees", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" },

  // Heap
  { name: "Kth Largest Element in a Stream", category: "Heap", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/kth-largest-element-in-a-stream/" },
  { name: "Last Stone Weight", category: "Heap", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/last-stone-weight/" },
  { name: "K Closest Points to Origin", category: "Heap", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/k-closest-points-to-origin/" },
  { name: "Kth Largest Element in an Array", category: "Heap", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
  { name: "Task Scheduler", category: "Heap", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/task-scheduler/" },
  { name: "Design Twitter", category: "Heap", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/design-twitter/" },
  { name: "Find Median from Data Stream", category: "Heap", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/find-median-from-data-stream/" },

  // Backtracking
  { name: "Subsets", category: "Backtracking", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/subsets/" },
  { name: "Combination Sum", category: "Backtracking", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/combination-sum/" },
  { name: "Permutations", category: "Backtracking", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/permutations/" },
  { name: "Subsets II", category: "Backtracking", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/subsets-ii/" },
  { name: "Combination Sum II", category: "Backtracking", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/combination-sum-ii/" },
  { name: "Word Search", category: "Backtracking", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/word-search/" },
  { name: "Palindrome Partitioning", category: "Backtracking", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/palindrome-partitioning/" },
  { name: "Letter Combinations of a Phone Number", category: "Backtracking", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/" },
  { name: "N-Queens", category: "Backtracking", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/n-queens/" },

  // Graphs
  { name: "Number of Islands", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/number-of-islands/" },
  { name: "Clone Graph", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/clone-graph/" },
  { name: "Max Area of Island", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/max-area-of-island/" },
  { name: "Pacific Atlantic Water Flow", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/pacific-atlantic-water-flow/" },
  { name: "Surrounded Regions", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/surrounded-regions/" },
  { name: "Rotting Oranges", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/rotting-oranges/" },
  { name: "Walls and Gates", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/walls-and-gates/" },
  { name: "Course Schedule", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/course-schedule/" },
  { name: "Course Schedule II", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/course-schedule-ii/" },
  { name: "Redundant Connection", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/redundant-connection/" },
  { name: "Number of Connected Components in an Undirected Graph", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/" },
  { name: "Graph Valid Tree", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/graph-valid-tree/" },
  { name: "Word Ladder", category: "Graphs", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/word-ladder/" },

  // Dynamic Programming
  { name: "Climbing Stairs", category: "Dynamic Programming", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/climbing-stairs/" },
  { name: "Min Cost Climbing Stairs", category: "Dynamic Programming", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/min-cost-climbing-stairs/" },
  { name: "House Robber", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/house-robber/" },
  { name: "House Robber II", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/house-robber-ii/" },
  { name: "Longest Palindromic Substring", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-palindromic-substring/" },
  { name: "Palindromic Substrings", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/palindromic-substrings/" },
  { name: "Decode Ways", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/decode-ways/" },
  { name: "Coin Change", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/coin-change/" },
  { name: "Maximum Product Subarray", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/maximum-product-subarray/" },
  { name: "Word Break", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/word-break/" },
  { name: "Longest Increasing Subsequence", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-increasing-subsequence/" },
  { name: "Partition Equal Subset Sum", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/partition-equal-subset-sum/" },
  { name: "Unique Paths", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/unique-paths/" },
  { name: "Longest Common Subsequence", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-common-subsequence/" },
  { name: "Best Time to Buy and Sell Stock with Cooldown", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/" },
  { name: "Coin Change II", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/coin-change-ii/" },
  { name: "Target Sum", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/target-sum/" },
  { name: "Interleaving String", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/interleaving-string/" },
  { name: "Edit Distance", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/edit-distance/" },
  { name: "Distinct Subsequences", category: "Dynamic Programming", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/distinct-subsequences/" },
  { name: "Burst Balloons", category: "Dynamic Programming", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/burst-balloons/" },
  { name: "Regular Expression Matching", category: "Dynamic Programming", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/regular-expression-matching/" },
  { name: "Best Time to Buy and Sell Stock with Transaction Fee", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/" },
  { name: "Maximum Subarray", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/maximum-subarray/" },
  { name: "Jump Game", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/jump-game/" },
  { name: "Jump Game II", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/jump-game-ii/" },
  { name: "Gas Station", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/gas-station/" },
  { name: "Hand of Straights", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/hand-of-straights/" },
  { name: "Merge Triplets to Form Target Triplet", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/merge-triplets-to-form-target-triplet/" },
  { name: "Partition Labels", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/partition-labels/" },
  { name: "Valid Parenthesis String", category: "Dynamic Programming", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/valid-parenthesis-string/" },

  // Tries (folded under Trees)
  { name: "Implement Trie (Prefix Tree)", category: "Trees", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/implement-trie-prefix-tree/" },
  { name: "Design Add and Search Words Data Structure", category: "Trees", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/design-add-and-search-words-data-structure/" },
  { name: "Word Search II", category: "Trees", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/word-search-ii/" },

  // Advanced Graphs (folded under Graphs)
  { name: "Reconstruct Itinerary", category: "Graphs", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/reconstruct-itinerary/" },
  { name: "Min Cost to Connect All Points", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/min-cost-to-connect-all-points/" },
  { name: "Network Delay Time", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/network-delay-time/" },
  { name: "Swim in Rising Water", category: "Graphs", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/swim-in-rising-water/" },
  { name: "Alien Dictionary", category: "Graphs", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/alien-dictionary/" },
  { name: "Cheapest Flights Within K Stops", category: "Graphs", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/cheapest-flights-within-k-stops/" },

  // Intervals (folded under Arrays & Hashing)
  { name: "Insert Interval", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/insert-interval/" },
  { name: "Merge Intervals", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/merge-intervals/" },
  { name: "Non-overlapping Intervals", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/non-overlapping-intervals/" },
  { name: "Meeting Rooms", category: "Arrays & Hashing", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/meeting-rooms/" },
  { name: "Meeting Rooms II", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/meeting-rooms-ii/" },
  { name: "Minimum Interval to Include Each Query", category: "Arrays & Hashing", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/minimum-interval-to-include-each-query/" },

  // Math & Geometry (folded under Arrays & Hashing)
  { name: "Rotate Image", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/rotate-image/" },
  { name: "Spiral Matrix", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/spiral-matrix/" },
  { name: "Set Matrix Zeroes", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/set-matrix-zeroes/" },
  { name: "Happy Number", category: "Arrays & Hashing", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/happy-number/" },
  { name: "Plus One", category: "Arrays & Hashing", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/plus-one/" },
  { name: "Pow(x, n)", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/powx-n/" },
  { name: "Multiply Strings", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/multiply-strings/" },
  { name: "Detect Squares", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/detect-squares/" },

  // Bit Manipulation (folded under Arrays & Hashing)
  { name: "Single Number", category: "Arrays & Hashing", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/single-number/" },
  { name: "Number of 1 Bits", category: "Arrays & Hashing", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/number-of-1-bits/" },
  { name: "Counting Bits", category: "Arrays & Hashing", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/counting-bits/" },
  { name: "Reverse Bits", category: "Arrays & Hashing", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/reverse-bits/" },
  { name: "Missing Number", category: "Arrays & Hashing", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/missing-number/" },
  { name: "Sum of Two Integers", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/sum-of-two-integers/" },
  { name: "Reverse Integer", category: "Arrays & Hashing", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/reverse-integer/" },
];

export const NEETCODE_150: Problem[] = seed.map((s, i) => ({
  ...s,
  id: i + 1,
  status: "Not Started",
}));

export const CATEGORIES: Category[] = CATEGORIES_ORDER;
