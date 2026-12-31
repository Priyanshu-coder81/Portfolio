import handIcon from "../assets/images/hand-icon.png";
import rightArrow from "../assets/images/right-arrow-white.png";
import downloadIcon from "../assets/images/download-icon.png";
import resume from "../assets/Priyanshu_Verma_Resume.pdf";
import profilePhoto from "../assets/images/profile_photo.jpg";
import TextType from "./TextType.jsx";
import { stats } from "../data";

const trace = [
  ["POST /backorders", "text-white"],
  ["→ route: 6 registrars", "text-sky-300"],
  ["→ retry + rate limit", "text-amber-300"],
  ["→ reconcile ownership", "text-fuchsia-300"],
  ["✓ domain captured", "text-lime-300"],
];

const MainHeader = () => (
  <header id="top" className="w-11/12 max-w-6xl mx-auto min-h-screen flex flex-col justify-center gap-12 pt-28 pb-10">
    <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center">
      <div className="min-w-0 text-center lg:text-left flex flex-col items-center lg:items-start gap-5">
        <div className="flex items-center gap-4">
          <img src={profilePhoto} alt="Priyanshu Verma" className="w-20 h-20 object-cover rounded-full ring-2 ring-fuchsia-500/60" />
          <img src={handIcon} alt="" className="w-7" />
        </div>
        <h3 className="min-h-8 text-xl md:text-2xl font-Ovo">
          <TextType
            text={["Hi! I'm Priyanshu Verma", "I build backend systems", "I build AI agents"]}
            typingSpeed={70}
            pauseDuration={1500}
            showCursor={true}
            cursorCharacter="|"
          />
        </h3>
        <h1 className="text-4xl sm:text-6xl font-Ovo leading-tight">
          Backend &amp;{" "}
          <span className="bg-gradient-to-r from-[#b820e6] to-[#da7d20] bg-clip-text text-transparent">AI Agent</span>{" "}
          Engineer
        </h1>
        <p className="max-w-xl font-Ovo">
          Final-year CSE student from Greater Noida who ships Java and Spring Boot services, LangGraph agents and
          full-stack apps. Open to SDE, backend and AI agent roles.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <a href="#work" className="px-10 py-3 rounded-full bg-gradient-to-r from-[#b820e6] to-[#da7d20] text-white flex items-center gap-2 hover:-translate-y-0.5 transition">
            See my work <img src={rightArrow} alt="" className="w-4" />
          </a>
          <a href={resume} download="Priyanshu_Verma_Resume.pdf" className="px-10 py-3 border border-gray-500 rounded-full flex items-center gap-2 bg-white text-black hover:-translate-y-0.5 transition">
            My resume <img src={downloadIcon} alt="" className="w-4" />
          </a>
        </div>
      </div>

      <div aria-hidden="true" className="min-w-0 w-full max-w-md mx-auto rounded-2xl bg-[#1a0b2e] border border-white/10 shadow-2xl shadow-fuchsia-900/30 lg:rotate-2 hover:rotate-0 transition duration-500">
        <div className="flex gap-2 px-4 py-3 border-b border-white/10">
          <span className="w-3 h-3 rounded-full bg-red-400" />
          <span className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="w-3 h-3 rounded-full bg-lime-400" />
        </div>
        <div className="p-5 font-mono text-sm leading-8">
          {trace.map(([line, color], i) => (
            <p key={line} className={`${color} animate-line`} style={{ animationDelay: `${i * 0.5}s` }}>
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>

    <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((s) => (
        <li key={s.label} className="border border-gray-400/60 rounded-xl p-4 text-center bg-white/50 dark:bg-white/5 dark:border-white/20">
          <p className="text-2xl sm:text-3xl font-Ovo">{s.value}</p>
          <p className="text-xs sm:text-sm leading-5 text-gray-600 dark:text-white/70">{s.label}</p>
        </li>
      ))}
    </ul>
  </header>
);

export default MainHeader;
