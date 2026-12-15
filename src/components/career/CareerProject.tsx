import { Emphasis } from "@/components/Emphasis";
import type { CareerProject as CareerProjectData } from "@/data/career";

type CareerProjectProps = {
  project: CareerProjectData;
};

export function CareerProject({ project }: CareerProjectProps) {
  return (
    <article className="career-project">
      <header className="career-project-head">
        <h3>{project.title}</h3>
        <p className="career-project-meta">
          <span>{project.client}</span>
          <span>{project.period}</span>
          <span>{project.role}</span>
        </p>
        <p className="career-project-stack">{project.stack.join(" · ")}</p>
      </header>

      <dl className="career-project-body">
        <div>
          <dt>개요</dt>
          <dd>{project.overview}</dd>
        </div>
        {/* 결과를 개요 바로 아래에 두어, 근거(문제·해결)보다 먼저 보이게 한다. */}
        <div>
          <dt>결과</dt>
          <dd>
            <ul className="career-results">
              {project.results.map((result) => (
                <li key={result}>
                  <Emphasis text={result} />
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt>문제</dt>
          <dd>{project.problem}</dd>
        </div>
        <div>
          <dt>해결</dt>
          <dd>
            <ul className="career-decisions">
              {project.decisions.map((decision) => (
                <li key={decision.label}>
                  <strong>{decision.label}</strong> <Emphasis text={decision.detail} />
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </article>
  );
}
