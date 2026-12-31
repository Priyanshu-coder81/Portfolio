import priceDrop from "./assets/images/price-drop.png";
import chess from "./assets/images/chessboard-background.png";
import youtube from "./assets/images/youtube-background.png";

export const links = {
  email: "vpriyanshu864@gmail.com",
  github: "https://github.com/Priyanshu-coder81",
  linkedin: "https://www.linkedin.com/in/priyanshu-verma-a12ba829a/",
  leetcode: "https://leetcode.priyanshu.blog",
  codeforces: "https://codeforces.priyanshu.blog",
  x: "https://x.com/PriyanshuV82847",
};

export const stats = [
  { value: "1912", label: "Peak LeetCode rating (Knight)" },
  { value: "800+", label: "LeetCode problems solved" },
  { value: "55–60%", label: "Domain capture success, up from ~9%" },
  { value: "8.52", label: "CGPA, B.Tech CSE" },
];

export const experience = [
  {
    role: "Software Engineer Intern",
    company: "Namekart Pvt. Ltd.",
    period: "Jun 2026 – Dec 2026",
    points: [
      "Built a backorder capture engine in Java 21 and Spring Boot that routes requests across 6 registrar platforms through 21 REST endpoints.",
      "Raised domain capture success from about 9% to 55–60% with concurrent execution, reconciliation and retries.",
      "Added circuit breakers, retries and rate limiting to a valuation service handling about 28K upstream calls a day across 7 providers.",
    ],
    tags: ["Java 21", "Spring Boot", "Resilience4j", "PostgreSQL", "Redis"],
  },
  {
    role: "Software Engineer Intern",
    company: "Hobit Pvt. Ltd.",
    period: "May 2025 – Jul 2025",
    points: [
      "Developed employee and leave management modules for a client HR portal with 12 REST endpoints.",
      "Implemented a 4-state leave workflow with manager authorization, overlap detection and balance checks.",
    ],
    tags: ["REST APIs", "Authorization", "Postman"],
  },
];

export const filters = ["All", "Backend", "AI", "Full-stack"];

export const projects = [
  {
    title: "JustBuy",
    kind: "Shopping app for home products",
    categories: ["Full-stack", "Backend"],
    desc: "React Native app with customer and admin screens on an Express and MongoDB API: phone OTP and Google sign-in, orders and stock, push notifications, tests and CI.",
    stack: ["React Native", "Expo", "Express 5", "MongoDB", "Firebase", "Docker"],
    flow: ["OTP login", "Cart", "Checkout", "Stock", "Push"],
    featured: true,
  },
  {
    title: "DevTrail",
    kind: "AI agent for developer progress posts",
    categories: ["AI", "Backend"],
    desc: "A LangGraph pipeline that gathers GitHub, LeetCode and Codeforces activity, drafts a weekly post with Gemini and waits for human approval before going further.",
    stack: ["Python", "FastAPI", "LangGraph", "Gemini", "PostgreSQL", "GCP"],
    flow: ["Stats", "Draft", "Human review", "Publish"],
    code: "https://github.com/Priyanshu-coder81/DevTrail",
    featured: true,
  },
  {
    title: "Multiplayer Chess",
    kind: "Real-time game platform",
    categories: ["Backend", "Full-stack"],
    desc: "Server-authoritative chess with Redis game state, 30-second disconnect recovery and batched move persistence. p95 move latency under 200ms in load tests.",
    stack: ["Node.js", "Socket.IO", "Redis", "MongoDB", "React"],
    image: chess,
    code: "https://github.com/Priyanshu-coder81/Chess-Game",
    live: "https://chess-game-gamma-umber.vercel.app/",
  },
  {
    title: "PriceDrop",
    kind: "Product price tracker",
    categories: ["Full-stack"],
    desc: "Tracks product prices with a scraping pipeline, price history charts and email alerts when a price falls.",
    stack: ["Next.js", "Supabase", "Firecrawl", "PostgreSQL"],
    image: priceDrop,
    code: "https://github.com/Priyanshu-coder81/PriceDrop",
    live: "https://price-dropp.vercel.app",
  },
  {
    title: "TimeNavigator",
    kind: "Ask a YouTube video a question",
    categories: ["AI"],
    desc: "Chrome extension that embeds a video's transcript and jumps to the moment that best answers your question.",
    stack: ["FastAPI", "sentence-transformers", "Redis vector search", "React"],
    flow: ["Transcript", "Chunks", "Embeddings", "KNN", "Seek"],
    code: "https://github.com/Priyanshu-coder81/TimeNavigator",
  },
  {
    title: "Video & Tweet API",
    kind: "Backend learning project",
    categories: ["Backend"],
    desc: "REST API for videos, tweets, comments, likes, playlists and subscriptions with JWT auth and MongoDB aggregation.",
    stack: ["Node.js", "Express", "MongoDB", "Cloudinary"],
    image: youtube,
    code: "https://github.com/Priyanshu-coder81/Backend_learning",
  },
];

export const skills = {
  Languages: ["Java", "Python", "TypeScript", "JavaScript", "SQL"],
  Backend: ["Spring Boot", "FastAPI", "Node.js", "Express", "REST APIs", "Socket.IO", "JWT"],
  "AI agents": ["LangGraph", "Gemini API", "RAG", "Vector search"],
  Data: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"],
  "Web & mobile": ["React", "Next.js", "React Native", "Tailwind CSS"],
  "Cloud & tools": ["Docker", "GCP", "GitHub Actions", "Firebase", "Git", "Postman"],
};
