// Client reviews, quoted word for word (shortened, never reworded) from the
// platform each one was left on.

export type ClientReview = {
  quote: string;
  name: string;
  context?: string;
  source: "Google" | "RankMyAgent" | "Testimonial Tree";
  date: string;
};

export const featuredReview: ClientReview = {
  quote:
    "Working with Jonathan was the best decision I made when selling my condo. The result speaks for themselves. He sold it for a record price - more than any of the other 100+ units in the condo complex.",
  name: "Brooks Boulton-Mills",
  context: "Sold a condo",
  source: "Google",
  date: "March 2026",
};

export const reviews: ClientReview[] = [
  {
    quote:
      "Jonathan is super knowledgeable, thorough, and hardworking, but also genuinely kind and easy to work with. He made the whole process smooth and enjoyable.",
    name: "Renee Lemieux",
    context: "Investor",
    source: "Google",
    date: "March 2026",
  },
  {
    quote:
      "He's knowledgeable, strategic, and communicates clearly throughout the entire process. I always felt informed and confident in the decisions we made.",
    name: "Allan Sinclair",
    context: "Investor",
    source: "Google",
    date: "March 2026",
  },
  {
    quote:
      "I've been stressed out due to processing times outside my control and Jonathan has been so reassuring as well. He knows his stuff, he's proactive, and just a lovely human.",
    name: "Leanne",
    source: "Testimonial Tree",
    date: "October 2026",
  },
  {
    quote:
      "He was professional and clear about who he was representing in the transaction. He responded to enquiries promptly. I would recommend.",
    name: "Eva Huntley",
    source: "RankMyAgent",
    date: "March 2026",
  },
];

export const ratings = [
  { value: "5.0", platform: "Google" },
  { value: "100%", platform: "RankMyAgent" },
  { value: "100%", platform: "Testimonial Tree" },
];
