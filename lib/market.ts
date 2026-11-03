// The latest CREB numbers shown on the homepage. Update this file when each
// month's Market Signal post goes up, so the site and the post always agree.

export const marketSnapshot = {
  month: "October 2026",
  postHref: "/blog/october-2026-calgary-market-signal",
  sourceHref:
    "https://www.creb.com/News/Media_Releases/2026/November/October_2026_Stats/",
  // Bar widths are drawn relative to the most expensive type.
  benchmarks: [
    { type: "Detached", price: 735100, change: "−1%", supply: "3+ months" },
    { type: "Semi-detached", price: 685200, change: "+1%", supply: "3+ months" },
    { type: "Row / townhouse", price: 407500, change: "−5%", supply: "4+ months" },
    { type: "Apartment condo", price: 288800, change: "−8%", supply: "5+ months" },
  ],
  all: { price: 564200, change: "0%" },
  stats: [
    { value: "1,592", label: "Homes sold, down 15%" },
    { value: "2,928", label: "New listings, down 9%" },
    { value: "3.9", label: "Months of supply" },
    { value: "43", label: "Average days to sell" },
  ],
};
