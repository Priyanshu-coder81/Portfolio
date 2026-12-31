import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { experience } from "../data";

const Experience = () => (
  <section id="experience" className="w-full px-5 sm:px-[8%] py-16 scroll-mt-20">
    <SectionTitle eyebrow="Where I've worked" title="Experience" />
    <ol className="relative max-w-3xl mx-auto border-l-2 border-fuchsia-500/40 space-y-10">
      {experience.map((job) => (
        <li key={job.company} className="relative pl-6 sm:pl-10">
          <span className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-gradient-to-r from-[#b820e6] to-[#da7d20]" />
          <Reveal>
            <p className="text-sm text-gray-500 dark:text-white/60">{job.period}</p>
            <h3 className="text-xl font-Ovo">{job.role} · {job.company}</h3>
            <ul className="list-disc pl-5 mt-3 space-y-2 text-gray-700 leading-6 dark:text-white/80">
              {job.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className="flex flex-wrap gap-2 mt-4">
              {job.tags.map((t) => (
                <span key={t} className="text-xs leading-6 px-3 rounded-full border border-gray-400/60 dark:border-white/30">{t}</span>
              ))}
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  </section>
);

export default Experience;
