import type { Portfolio } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

type Technology = Portfolio["technologies"][number];

function TechnologyIcon({ technology }: { technology: Technology }) {
  return <img className="technology-icon" src={technology.icon} alt="" aria-hidden="true" width="32" height="32" loading="lazy" />;
}

export function SkillHighlights({ technologies }: { technologies: Technology[] }) {
  const featured = ["Java", "Python", "React"].flatMap(name => technologies.filter(technology => technology.name === name));
  return (
    <div className="skill-highlights container">
      <div className="highlight-intro"><p className="eyebrow">Em aprendizado</p><h2>Entre código<br />e dados.</h2><a href="#tecnologias">Conheça minhas tecnologias</a></div>
      <ul className="highlight-list">{featured.map(technology => <li key={technology.name}><TechnologyIcon technology={technology} /><span>{technology.name}</span></li>)}</ul>
    </div>
  );
}

export function Technologies({ technologies }: { technologies: Technology[] }) {
  const categories = [...new Set(technologies.map(technology => technology.category))];
  return (
    <section className="technology-section section-space container" id="tecnologias" tabIndex={-1} aria-labelledby="technology-heading">
      <div className="technology-header"><SectionHeading label="Tecnologias e ferramentas" id="technology-heading">O que tenho<br />usado e estudado.</SectionHeading><p>Linguagens, bibliotecas e ferramentas que fazem parte do meu aprendizado. Cada uma tem seu lugar no que estou construindo.</p></div>
      <div className="technology-groups">{categories.map(category => <div className="technology-group" key={category}><h3>{category}</h3><ul className="technology-list">{technologies.filter(technology => technology.category === category).map(technology => <li key={technology.name}><TechnologyIcon technology={technology} /><span>{technology.name}</span></li>)}</ul></div>)}</div>
    </section>
  );
}
