import type { ReviewClient } from "@/lib/content-types";

/**
 * Each entry publishes a live review page at /r/[slug].
 * Onboarding a client is a config change - no new route, no new component.
 */
export const reviewClients: Record<string, ReviewClient> = {
  jayganesh: {
    slug: "jayganesh",
    businessName: "Jay Ganesh Car Accessories",
    logo: "/clients/jayganesh-logo.png",
    googleReviewUrl: "https://g.page/r/CWgw7ZdNJSlhEBM/review",
    // Full place URL, not the maps.app.goo.gl short link: that host hangs on some Indian
    // mobile networks' DNS (seen on Jio), so the scan never reached Maps.
    mapsUrl: "https://www.google.com/maps/place/Jay+Ganesh+Car+Accessories/data=!4m2!3m1!1s0x3bc2e828675ccdf3:0x6129254d97ed3068",
    headline: "Tell Us About Your",
    highlight: "Car Experience",
    subheadline: "We'll help you write your review in seconds",
    // Short labels: they sit two to a row on a phone.
    services: [
      "Seat covers",
      "Floor mats",
      "LED lights",
      "Music system",
      "Sun film",
      "Dash cam",
      "Coating",
      "Interior styling",
      "Detailing",
      "Accessories",
      "Something else",
    ],
    placeholder: "e.g. Got seat covers installed, very clean work, staff was helpful...",
    carPicker: true,
    detailFields: [{ label: "What you got", placeholder: "e.g. 3M sun film, JBL speakers" }],
    accent: "#FFD400",
    accentInk: "#0A0A0C",
    // Taken from what real customers praise in this listing's Google reviews (2026-09-27).
    highlights: [
      "Fast fitting",
      "Neat work",
      "Good quality",
      "Fair rates",
      "Good discount",
      "Helpful staff",
      "Good advice",
      "Many options",
    ],
    tone: "Like this shop's real customers: short and plain, everyday Indian English (grammar need not be perfect), product or brand names when the customer gave them. Never exaggerated.",
    // Public number from the Google listing, used in replies to low ratings.
    replyContact: "099813 97676",
    active: true,
  },
  marketix: {
    slug: "marketix",
    businessName: "Marketix Studio",
    logo: "/brand/marketix-mark.png",
    googleReviewUrl: "https://g.page/r/CYRBbwwKmFc3EBM/review",
    headline: "How Was Working With",
    highlight: "Marketix Studio?",
    subheadline: "We'll help you write your review in seconds",
    services: [
      "Google Ads",
      "Meta Ads",
      "SEO",
      "Google Maps (Business Profile)",
      "Website Design",
      "Social Media",
      "Branding & Creative",
      "Something else",
    ],
    placeholder: "e.g. They set up our Google Ads, enquiries went up, reporting was clear...",
    accent: "#C82AEF",
    accentInk: "#FFFFFF",
    highlights: ["More enquiries", "Clear reporting", "Quick replies", "Good ideas", "Honest advice", "On-time delivery"],
    tone: "Plain, professional Indian English from a business owner or marketing manager. Specific, never exaggerated.",
    replyContact: "+91 90217 53876",
    active: true,
  },
};

export const reviewClientList = Object.values(reviewClients).filter((c) => c.active);
export const reviewClientSlugs = Object.keys(reviewClients);
