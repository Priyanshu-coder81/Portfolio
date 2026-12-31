import apiIcon from "../assets/images/api-icon.png";
import dbIcon from "../assets/images/db-icon.png";
import authIcon from "../assets/images/auth-icon.png";
import deployIcon from "../assets/images/deploy-icon.png";
import bugIcon from "../assets/images/bug-icon.png";
import webIcon from "../assets/images/web-icon.webp";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";

const services = [
  { icon: apiIcon, title: "Backend & APIs", desc: "REST services in Spring Boot, FastAPI and Express, with idempotency, retries and rate limiting." },
  { icon: bugIcon, title: "AI Agents", desc: "LangGraph workflows with Gemini, human approval steps, checkpoints and retrieval." },
  { icon: dbIcon, title: "Data & Caching", desc: "Schema design and query tuning on PostgreSQL, MySQL and MongoDB, with Redis for live state." },
  { icon: webIcon, title: "Web & Mobile Apps", desc: "Responsive React and Next.js front ends, and React Native apps with Expo." },
  { icon: authIcon, title: "Authentication", desc: "JWT, OAuth, Firebase sign-in and role-based access." },
  { icon: deployIcon, title: "Deployment", desc: "Dockerised services on GCP, front ends on Vercel, and CI with GitHub Actions." },
];

const Services = () => (
  <section id="services" className="w-full px-5 sm:px-[8%] py-16 scroll-mt-20">
    <SectionTitle eyebrow="What I Offer" title="What I do" />
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {services.map((service, i) => (
        <Reveal key={service.title} delay={i * 80}>
          <div className="h-full border border-gray-400 rounded-lg p-8 hover:shadow-black hover:bg-lightHover hover:-translate-y-1 transition duration-300 dark:hover:shadow-white dark:hover:bg-darkHover">
            <img src={service.icon} alt="" className="w-10 dark:invert" />
            <h3 className="text-lg my-3">{service.title}</h3>
            <p className="text-sm leading-6 text-gray-600 dark:text-white/80">{service.desc}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Services;
