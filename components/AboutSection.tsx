import { findExperience, resume } from "@/data/resume";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

const currentJob = findExperience("Pure Health");
const walmart = findExperience("Walmart");
const nineleaps = findExperience("Nineleaps");
const [masters] = resume.education;

interface InlineLinkProps {
  href?: string;
  children: React.ReactNode;
}

function InlineLink({ href, children }: InlineLinkProps) {
  if (!href) return <b className="text-slate-lightest">{children}</b>;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-bold text-mint transition-colors hover:text-slate-lightest"
    >
      {children}
    </a>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="section">
      <FadeIn>
        <SectionHeader title="about me" />
        <div className="flex flex-col gap-10 md:flex-row md:gap-14">
          <div className="max-w-[600px] space-y-4 text-lg leading-snug text-slate md:text-[22px]">
            <p>
              I&apos;m a <b className="text-slate-lightest">full-stack engineer</b> focused on systems where the
              interface, the services, and the data must stay consistent: real-time notifications across browser
              tabs, chat synchronized across devices, and AI answers verified against the data they retrieve.
            </p>
            <p>
              I spent more than two years building supply chain and inventory platforms at
              <InlineLink href={walmart.url}> {walmart.company}</InlineLink>, and before that led a five-engineer team
              at <InlineLink href={nineleaps.url}>{nineleaps.tabLabel}</InlineLink>. I hold an M.S. in Software
              Engineering from <InlineLink href={masters.url}>{masters.school}</InlineLink> and currently work as a{" "}
              {currentJob.role.toLowerCase()} at {currentJob.company}. Outside work, I build F1 AI, an agentic
              assistant for Formula 1 analysis.
            </p>
            <p>Here are some technologies I have been working with:</p>
            <ul className="arrow-list grid grid-cols-1 gap-x-6 gap-y-1 text-lg min-[480px]:grid-cols-2">
              {resume.aboutTech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <p>{resume.basics.openTo}</p>
          </div>

          <ul aria-label="Career highlights" className="grid grid-cols-2 gap-3 self-start md:w-[320px] md:shrink-0">
            {resume.highlights.map(({ metric, label }) => (
              <li
                key={label}
                className="rounded-2xl bg-navy-light p-5 transition-all duration-200 ease-smooth hover:-translate-y-1 hover:bg-navy-lightest"
              >
                <div className="text-[40px] font-bold leading-none text-mint">{metric}</div>
                <p className="mt-2 text-base leading-snug text-slate">{label}</p>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
    </section>
  );
}
