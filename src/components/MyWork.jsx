import { useState } from "react";
import rightArrowBold from "../assets/images/right-arrow-bold.png";
import rightArrowBoldDark from "../assets/images/right-arrow-bold-dark.png";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { filters, links, projects } from "../data";

// Projects without a screenshot show their data flow as the cover.
const Cover = ({ project }) =>
  project.image ? (
    <img src={project.image} alt={`${project.title} preview`} loading="lazy" className="w-full h-48 object-cover group-hover:scale-105 transition duration-500" />
  ) : (
    <div className="w-full h-48 flex flex-wrap items-center justify-center content-center gap-2 px-4 bg-gradient-to-br from-fuchsia-100 via-purple-50 to-orange-100 text-gray-800 dark:from-[#2a004a] dark:via-[#4b0f6b] dark:to-[#8a3d12] dark:text-white">
      {project.flow.map((step, i) => (
        <span key={step} className="flex items-center gap-2 text-sm">
          <span className="px-3 py-1 leading-6 rounded-lg bg-white border border-fuchsia-300 shadow-sm dark:bg-white/10 dark:border-white/25 dark:shadow-none">{step}</span>
          {i < project.flow.length - 1 && <span aria-hidden="true" className="text-fuchsia-600 dark:text-lime-300">→</span>}
        </span>
      ))}
    </div>
  );

const MyWork = () => {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter((p) => filter === "All" || p.categories.includes(filter));

  return (
    <section id="work" className="w-full px-5 sm:px-[8%] py-16 scroll-mt-20">
      <SectionTitle eyebrow="My Portfolio" title="Things I've built">
        Backend services, AI agents and full-stack apps. Filter by what you care about.
      </SectionTitle>

      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`px-5 py-1.5 rounded-full border transition ${
              filter === f
                ? "bg-gradient-to-r from-[#b820e6] to-[#da7d20] border-transparent text-white"
                : "border-gray-400 hover:bg-lightHover dark:border-white/40 dark:hover:bg-darkHover"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
        {visible.map((project) => (
          <Reveal key={project.title} className={project.featured ? "lg:col-span-3" : "lg:col-span-2"}>
            <article className="group h-full flex flex-col overflow-hidden rounded-2xl border border-gray-400/60 bg-white hover:shadow-black dark:bg-white/5 dark:border-white/20 dark:hover:shadow-white transition duration-300">
              <div className="overflow-hidden">
                <Cover project={project} />
              </div>
              <div className="flex-1 flex flex-col p-5 gap-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-fuchsia-600 dark:text-fuchsia-300">{project.kind}</p>
                  <h3 className="text-xl font-Ovo">{project.title}</h3>
                </div>
                <p className="text-sm leading-6 text-gray-600 dark:text-white/75">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <span key={t} className="text-xs leading-6 px-2.5 rounded-full border border-gray-300 dark:border-white/20">{t}</span>
                  ))}
                </div>
                <div className="mt-auto flex gap-5 pt-2 text-sm font-semibold">
                  {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="hover:underline decoration-lime-400 underline-offset-4">Live ↗</a>}
                  {project.code && <a href={project.code} target="_blank" rel="noopener noreferrer" className="hover:underline decoration-lime-400 underline-offset-4">Code ↗</a>}
                  {!project.live && !project.code && <span className="font-normal text-gray-500 dark:text-white/50">Code not public</span>}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <a href={`${links.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="w-max flex items-center gap-2 border border-gray-700 rounded-full py-3 px-10 mx-auto mt-12 hover:bg-lightHover duration-500 dark:border-white dark:hover:bg-darkHover">
        Show more
        <img src={rightArrowBold} alt="" className="w-4 dark:hidden" />
        <img src={rightArrowBoldDark} alt="" className="w-4 hidden dark:block" />
      </a>
    </section>
  );
};

export default MyWork;
