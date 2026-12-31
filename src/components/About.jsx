import profilePhoto from "../assets/images/profile_photo.jpg";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { links, skills } from "../data";

const About = () => (
  <section id="about" className="w-full px-5 sm:px-[8%] py-16 scroll-mt-20">
    <SectionTitle eyebrow="Introduction" title="About Me" />

    <Reveal className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 max-w-5xl mx-auto">
      <img src={profilePhoto} alt="Priyanshu Verma" className="w-56 sm:w-72 rounded-3xl" />
      <div className="font-Ovo space-y-4">
        <p>
          I&apos;m a B.Tech Computer Science student at Sharda University (2027), specialising in AI and Machine
          Learning. As a software engineer intern at Namekart I built backend services in Java and Spring Boot.
        </p>
        <p>
          Outside work I build LangGraph agents and full-stack apps, and I lead DSA and Web Development at GDG on
          Campus, running workshops and hackathons.
        </p>
        <p>
          Competitive programming keeps me sharp:{" "}
          <a href={links.leetcode} target="_blank" rel="noopener noreferrer" className="underline decoration-lime-400 underline-offset-4">LeetCode</a>
          {" · "}
          <a href={links.codeforces} target="_blank" rel="noopener noreferrer" className="underline decoration-lime-400 underline-offset-4">Codeforces</a>
        </p>
      </div>
    </Reveal>

    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14 max-w-6xl mx-auto">
      {Object.entries(skills).map(([group, items], i) => (
        <li key={group}>
          <Reveal delay={i * 80} className="h-full">
            <div className="h-full border border-gray-400/60 rounded-xl p-6 hover:-translate-y-1 hover:shadow-black dark:hover:shadow-white dark:border-white/30 transition duration-300">
              <h3 className="mb-3 font-semibold">{group}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="text-sm leading-6 px-3 py-1 rounded-full bg-lightHover border border-fuchsia-200 dark:bg-darkHover/60 dark:border-white/10">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  </section>
);

export default About;
