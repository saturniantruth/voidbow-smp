
export const siteSettings = {
  siteName: "voidbow smp",
  siteSubtitle: "an smp only for friends — made 2026",
  welcomeMessage:
    "Welcome to the voidbow smp community forums! Please read the rules before posting, be kind to fellow players, and have fun. Enjoy your stay!",
};

export const navigationLinks: { label: string; page: string }[] = [
  { label: "Forum Index", page: "home" },
  { label: "Player List", page: "players" },
  { label: "Rules", page: "rules" },
];

export const userLinks = {
  loginLabel: "Login",
  registerLabel: "Register",
};

export const announcements: { title: string; date: string }[] = [];

// Add players here.
// username = exact Minecraft username (loads their skin)
// nickname = name displayed on the website (optional)

export const players: { username: string; nickname?: string }[] = [
  { username: "HonkerGo0se", nickname: "kyu" },
  { username: "yuri59207", nickname: "yuri" },
  { username: "Yogurtful3480", nickname: "stella" },
];

// Add administrators here.

export const admins: { username: string; nickname?: string }[] = [
  { username: "HonkerGo0se", nickname: "kyu" },
  { username: "yuri59207", nickname: "yuri" },
];

export interface Topic {
  id: string;
  title: string;
  description: string;
  author: string;
  replies: number;
  views: number;
  lastPostBy: string;
  lastPostDate: string;
  locked?: boolean;
}

export const forumSections = [
  {
    id: "announcements",
    name: "Server Announcements",
    description: "Official news and updates from the staff team.",
    topics: [],
  },
  {
    id: "general",
    name: "General Discussion",
    description: "Talk about anything related to the server.",
    topics: [],
  },
  {
    id: "help",
    name: "Help & Support",
    description: "Questions about the server, plugins and gameplay.",
    topics: [],
  },
];

export const infoPages: {
  id: string;
  title: string;
  blocks: { heading: string; text: string }[];
}[] = [
  {
    id: "rules",
    title: "Forum & Server Rules",
    blocks: [
      {
        heading: "1. Be respectful",
        text: "Please treat all community members with respect.",
      },
      {
        heading: "2. No griefing or stealing",
        text: "Respect other players and their builds.",
      },
      {
        heading: "3. Keep it family friendly",
        text: "Keep conversations appropriate for the community.",
      },
    ],
  },
];

export const footerMessage =
  "voidbow smp is a fan-run Minecraft community and is not affiliated with Mojang or Microsoft.";
