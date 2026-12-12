import type { Review } from "@/types";

/**
 * REAL reviews only, copied from the TripAdvisor listing (checked December 2026).
 * Never edit the wording or add invented reviews. To show more of a review,
 * ask the reviewer first, then paste their exact words into `excerpt`.
 */
export const reviews: Review[] = [
  {
    author: "Zhang H",
    date: "December 2026",
    title: "An Unforgettable Elephant Safari Experience in Sri Lanka!",
    excerpt: "beautiful natural surroundings … memorable adventure",
    rating: 5,
  },
  {
    author: "Dilan B",
    date: "October 2026",
    title: "An Unforgettable Wildlife Safari in Sri Lanka",
    rating: 5,
  },
];
