/* ==========================================================================
   Static Blog & Technical Notes (English-Only Posts, lang="en")
   - Starter entries are explicitly marked `isSample: true` for owner review.
   - Structured paragraphs only (zero HTML strings; rendered via textContent).
   ========================================================================== */

export const BLOG_POSTS = [
  {
    id: "icpc-complexity-patterns",
    category: "note",
    isSample: true,
    date: "2026-12-06",
    readTime: "3 min read",
    title: "Reading Constraint Bounds Before Writing Code in ICPC",
    tags: ["ICPC", "Algorithms", "C++"],
    excerpt:
      "A short checklist on using input limits (N <= 20, 2000, 10^5) to eliminate infeasible time complexities during regional contests.",
    sections: [
      {
        heading: "Why Constraints Come First",
        paragraphs: [
          "During a five-hour ICPC contest, the fastest way to avoid wasting twenty minutes on a dead-end idea is to translate the input constraints into an operation budget before writing a single line of C++.",
          "With a rough ceiling of around 10^8 simple operations per second, the upper bound on N immediately separates exponential bitmasks, quadratic dynamic programming, and O(N log N) graph or data-structure approaches.",
        ],
      },
      {
        heading: "Common Bound Thresholds",
        paragraphs: [
          "When N <= 20, exponential state compression (O(2^N * N) bitmask DP or meet-in-the-middle) is a primary candidate. When N <= 2000 to 5000, quadratic DP, all-pairs shortest paths, or simple two-dimensional sweeps become viable.",
          "Once N reaches 10^5 or 2 * 10^5, the solution almost always demands O(N log N) or O(N): sorting with two pointers, prefix sums, Fenwick or segment trees, binary search on the answer, or linear graph traversals.",
        ],
      },
      {
        heading: "Sample Note Disclaimer",
        paragraphs: [
          "This entry is a starter Sample Note created during initial portfolio setup for review and customization with personal contest reflections.",
        ],
      },
    ],
  },
  {
    id: "ml-churn-evaluation-notes",
    category: "note",
    isSample: true,
    date: "2026-12-06",
    readTime: "4 min read",
    title: "Evaluating Customer Churn Models Beyond Raw Accuracy",
    tags: ["Machine Learning", "Python", "Evaluation"],
    excerpt:
      "Notes from Intro to Machine Learning on why class imbalance makes raw accuracy deceptive and how precision, recall, and ROC-AUC help.",
    sections: [
      {
        heading: "The Class Imbalance Trap",
        paragraphs: [
          "In telecommunications customer churn datasets, retained customers typically outnumber churned customers by a wide margin. A trivial baseline that predicts 'no churn' for every subscriber can look deceptively strong under plain accuracy while catching zero actual churn cases.",
          "Because missing an outgoing subscriber (false negative) is usually far costlier than sending a retention offer to a loyal user (false positive), evaluation needs metrics aligned with the decision cost.",
        ],
      },
      {
        heading: "Practical Metric Checklist",
        paragraphs: [
          "Inspecting the confusion matrix alongside Recall (how many actual churners were flagged) and Precision (how many flagged users truly churned) gives a grounded view of model behavior across thresholds.",
          "Tracking ROC-AUC and Precision-Recall AUC across cross-validation folds helps compare logistic regression baselines against tree-based ensembles without committing prematurely to a single 0.50 probability cutoff.",
        ],
      },
      {
        heading: "Sample Note Disclaimer",
        paragraphs: [
          "This entry is a starter Sample Note created during initial portfolio setup for review and customization with course experiments.",
        ],
      },
    ],
  },
];
