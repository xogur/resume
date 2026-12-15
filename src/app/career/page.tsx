import type { Metadata } from "next";
import { CareerProject } from "@/components/career/CareerProject";
import { Emphasis } from "@/components/Emphasis";
import { career } from "@/data/career";

export const metadata: Metadata = {
  title: "권태혁 | 경력기술서",
  description: "AI 백엔드와 클라우드 인프라 프로젝트의 문제·해결·결과를 정리한 권태혁의 경력기술서입니다.",
};

export default function CareerPage() {
  return (
    <main className="career-shell">
      <header className="career-header">
        <div>
          <p className="career-kicker">경력기술서</p>
          <h1>
            {career.name} <span>{career.role}</span>
          </h1>
        </div>
        <p className="career-contacts">
          {career.contacts.map((contact) => (
            <a key={contact.label} href={contact.href}>
              {contact.value}
            </a>
          ))}
          <a href={career.portfolio.href}>
            {career.portfolio.label} {career.portfolio.value}
          </a>
        </p>
      </header>

      <section className="career-section" aria-labelledby="career-company">
        <h2 id="career-company">경력</h2>
        <div className="career-company">
          <p className="career-company-line">
            <strong>{career.company.name}</strong>
            <span>{career.company.role}</span>
            <span>{career.company.period}</span>
          </p>
          <ul>
            <li>
              <strong>주요 성과</strong> <Emphasis text={career.company.highlight} />
            </li>
            {career.company.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="career-section" aria-labelledby="career-projects">
        <h2 id="career-projects">핵심 프로젝트</h2>
        <div className="career-project-list">
          {career.projects.map((project) => (
            <CareerProject key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section className="career-section" aria-labelledby="career-others">
        <h2 id="career-others">그 밖의 프로젝트</h2>
        <ul className="career-others">
          {career.others.map((other) => (
            <li key={other.title}>
              <strong>{other.title}</strong> <Emphasis text={other.summary} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
