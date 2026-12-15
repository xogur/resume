import type { ExperienceItem } from "@/data/resume";
import { Emphasis } from "@/components/Emphasis";
import { Section } from "./Section";

type ExperienceProps = {
  items: ExperienceItem[];
};

export function Experience({ items }: ExperienceProps) {
  return (
    <Section title="경력">
      <div className="timeline">
        {items.map((item) => (
          <article className="experience-item" key={`${item.company}-${item.period}`}>
            <div className="item-heading">
              <div>
                <h3>{item.company}</h3>
                <p>{item.role}</p>
              </div>
              <span>{item.period}</span>
            </div>
            {item.summary ? <p className="experience-summary">{item.summary}</p> : null}
            <ul>
              {item.bullets.map((bullet) => (
                <li key={bullet}>
                  <Emphasis text={bullet} />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
