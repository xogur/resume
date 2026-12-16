import type { ProjectItem } from "@/data/resume";
import { Emphasis } from "@/components/Emphasis";
import { Section } from "./Section";

type ProjectsProps = {
  projects: ProjectItem[];
};

export function Projects({ projects }: ProjectsProps) {
  return (
    <Section title="주요 프로젝트">
      <div className="project-list">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-heading">
              <h3>{project.title}</h3>
              <p>{project.subtitle}</p>
            </div>
            <div className="project-summary">
              {/* 성과를 설명보다 먼저 두어 경력기술서(개요→결과→문제)와 순서를 맞춘다. */}
              {project.impact ? (
                <p className="project-impact">
                  <strong>성과</strong> <Emphasis text={project.impact} />
                </p>
              ) : null}
              <p>
                {project.contribution} {project.technicalPoint}
              </p>
              {project.press ? (
                <p className="project-press">
                  보도:{" "}
                  {project.press.map((item, index) => (
                    <span key={item.href}>
                      {index > 0 ? ", " : null}
                      <a href={item.href} target="_blank" rel="noopener noreferrer" title={item.title}>
                        {item.outlet}({item.date})
                      </a>
                    </span>
                  ))}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
