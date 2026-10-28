// The latest CREB numbers shown on the homepage. Update this file when each
// month's Market Signal post goes up, so the site and the post always agree.

export const marketSnapshot = {
  month: "September 2026",
  postHref: "/blog/september-2026-calgary-market-signal",
  sourceHref:
    "https://www.creb.com/News/Media_Releases/2026/October/September_2026_Stats/",
  // Bar widths are drawn relative to the most expensive type.
  benchmarks: [
    { type: "Detached", price: 739400, change: "−1%", supply: "3+ months" },
    { type: "Semi-detached", price: 685200, change: "0%", supply: null },
    { type: "Row / townhouse", price: 412400, change: "−6%", supply: "4+ months" },
    { type: "Apartment condo", price: 291400, change: "−8%", supply: "5+ months" },
  ],
  all: { price: 566700, change: "−1%" },
  stats: [
    { value: "1,650", label: "Homes sold, down 4%" },
    { value: "3,354", label: "New listings, down 11%" },
    { value: "3.9", label: "Months of supply" },
    { value: "44", label: "Average days to sell" },
  ],
};
