import type { TeamMember } from "@/lib/content-types";

/**
 * Names and photos from the live marketixstudio.com/team page; roles updated by the user on 2026-11-02.
 * Bios describe each person's remit only - no years of experience, past
 * employers or credentials, because inventing those would be fabrication.
 * Replace each `bio` with the person's own wording before launch.
 */
export const team: TeamMember[] = [
  {
    slug: "abhishek-ghadge",
    name: "Abhishek Ghadge",
    role: "Founder & CEO",
    bio: "Founded Marketix Studio and leads strategy across the agency's paid media, SEO and creative work. Sits on the first call for every new engagement.",
    image: "/team/abhishek-ghadge.webp",
    expertise: ["Performance marketing", "Growth strategy", "Media planning"],
  },
  {
    slug: "shalini-dhumal",
    name: "Shalini Dhumal",
    role: "Business Development Manager",
    bio: "Leads new business: first conversations with prospective clients, understanding what they need and putting together the proposal for each engagement.",
    image: "/team/shalini-dhumal.webp",
    expertise: ["Business development", "Client relationships", "Proposals"],
  },
  {
    slug: "sakshi-kshirsagar",
    name: "Sakshi Kshirsagar",
    role: "Finance Manager",
    bio: "Manages the studio's finances: billing, payments, budgets and the financial side of every client engagement.",
    image: "/team/sakshi-kshirsagar.webp",
    expertise: ["Finance", "Billing and payments", "Budgeting"],
  },
  {
    slug: "aditya-deshmukh",
    name: "Aditya Deshmukh",
    role: "Finance Executive",
    // TODO: photo still to come - shown as an initials card until then.
    bio: "Works with the Finance Manager on invoicing, payments and keeping client accounts and budgets up to date.",
    linkedin: "https://www.linkedin.com/in/aditya1563/",
    expertise: ["Invoicing", "Payments", "Accounts"],
  },
  {
    slug: "chinmay-lohokare",
    name: "Chinmay Lohokare",
    role: "Creative Director & Finance",
    bio: "Leads brand identity, campaign creative and web design, and also supports the studio's finance work alongside the Finance Manager.",
    image: "/team/chinmay-lohokare.webp",
    expertise: ["Brand identity", "Campaign creative", "Finance"],
  },
  {
    slug: "gururaj-dangare",
    name: "Gururaj Dangare",
    role: "Mentor",
    bio: "Mentors the Marketix Studio team, guiding how the studio works with clients and how the team grows.",
    image: "/team/gururaj-dangare.webp",
    expertise: ["Mentorship", "Team guidance", "Client strategy"],
  },
  {
    slug: "prakash-sharma",
    name: "Prakash Sharma",
    role: "Digital Marketing Head",
    // TODO: photo still to come - shown as an initials card until then.
    bio: "Heads digital marketing across client accounts, from planning paid ads and social to checking that each campaign brings in enquiries.",
    linkedin: "https://www.linkedin.com/in/prakash-sharma-9621a2229/",
    expertise: ["Digital marketing strategy", "Paid ads", "Social media"],
  },
  {
    slug: "darshan-duddu-jain",
    name: "Darshan Duddu Jain",
    role: "Head of Influencer Marketing",
    // TODO: photo still to come - shown as an initials card until then.
    bio: "Heads influencer marketing: finding creators who suit a brand, briefing them and checking that each collaboration supports the campaign it belongs to.",
    linkedin: "https://www.linkedin.com/in/darshan-duddu-jain/",
    expertise: ["Influencer marketing", "Creator partnerships", "Campaigns"],
  },
  {
    slug: "pranav-nair",
    name: "Pranav Nair",
    role: "SEO Specialist",
    // TODO: photo still to come - shown as an initials card until then.
    bio: "Handles SEO across client accounts: on-page fixes, content and the local search work that gets businesses found on Google and Google Maps.",
    linkedin: "https://www.linkedin.com/in/pranav-nair-8709992a2/",
    expertise: ["SEO", "Local SEO", "Content"],
  },
];

export const teamBySlug = Object.fromEntries(team.map((m) => [m.slug, m]));
