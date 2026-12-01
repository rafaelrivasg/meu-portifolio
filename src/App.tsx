import { useEffect } from "react";
import { portfolio, emailLink, webLink, type Portfolio } from "./data/portfolio";
import { Header } from "./components/Header";
import { ExternalLink } from "./components/ExternalLink";
import { Projects } from "./components/Projects";
import { Brand } from "./components/Brand";
import { Portrait } from "./components/Portrait";
import { SkillHighlights, Technologies } from "./components/Technologies";
import { ResumeLink } from "./components/ResumeLink";

export function App({ data = portfolio }: { data?: Portfolio }) {
  useEffect(() => {
    const title = data.name + " | Software e Dados/BI";
    document.title = title;
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      document.querySelector(selector)?.setAttribute("content", title);
    }
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector(selector)?.setAttribute("content", data.introduction);
    }
  }, [data]);
  const github = webLink(data.links.github);
  const linkedin = webLink(data.links.linkedin);
  const email = emailLink(data.links.email);
  const hasProjects = data.projects.length > 0;
  const contactLinks = [
    ...(linkedin ? [{ label: "LinkedIn", text: "Vamos nos conectar", href: linkedin }] : []),
    ...(github ? [{ label: "GitHub", text: "Código e contribuições", href: github }] : []),
    ...(email ? [{ label: "E-mail", text: data.links.email, href: email }] : []),
  ];

  return (
    <>
      <a className="skip-link" href="#inicio">Ir para o conteúdo</a>
      <Header name={data.name} wordmark={data.wordmark} initials={data.brandInitials} hasProjects={hasProjects} />
      <main>
        <section className="hero container" id="inicio" tabIndex={-1} aria-labelledby="page-heading">
          <div className="hero-copy">
            <p className="hero-greeting">Olá, eu sou</p>
            <h1 className="hero-name" id="page-heading">{data.displayName[0]}<span className="surname">{data.displayName[1]}<span className="orange">.</span></span></h1>
            <h2 className="hero-title">{data.title}</h2>
            <p className="hero-intro">{data.introduction}</p>
            <div className="actions"><ResumeLink resume={data.resume} className="button button-primary">Baixar currículo</ResumeLink><a className="button button-outline" href="#contato">Entrar em contato</a>{github && <ExternalLink href={github} className="button button-outline">Acessar GitHub</ExternalLink>}</div>
            <p className="availability">{data.availability}</p>
          </div>
          <Portrait src={data.portrait.src} alt={data.portrait.alt} />
        </section>
        <SkillHighlights technologies={data.technologies} />

        <section className="about-section section-space" id="sobre" tabIndex={-1} aria-labelledby="about-heading">
          <div className="container">
            <div className="about-intro"><p className="eyebrow">Sobre mim</p><h2 id="about-heading">Aprender.<br /><span>Construir.</span><br /><span>Evoluir.</span></h2></div>
            <div className="about-grid"><div className="about-copy">{data.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div><div className="education"><span className="education-label">Minha formação</span><strong>{data.education}</strong><span>{data.university} ({data.universityShort})</span><span className="education-status">Graduação em andamento</span></div></div>
          </div>
        </section>
        <Technologies technologies={data.technologies} />

        <Projects projects={data.projects} />

        <section className="contact-section section-space" id="contato" tabIndex={-1} aria-labelledby="contact-heading">
          <div className="container contact-grid"><div><p className="eyebrow">Contato</p><h2 id="contact-heading">Vamos<br />conversar<span className="orange">?</span></h2><p className="contact-description">Busco uma oportunidade para aprender com a equipe e contribuir em tecnologia. Se meu perfil combina com a sua empresa, entre em contato.</p></div><div className="contact-list">{contactLinks.map(link => <ExternalLink key={link.label} href={link.href} className="contact-link"><span>{link.label}</span><span className="contact-detail">{link.text}</span></ExternalLink>)}</div></div>
        </section>
      </main>
      <footer className="site-footer container"><Brand name={data.name} label={data.wordmark} initials={data.brandInitials} /><p>{data.name} · {new Date().getFullYear()}</p><a className="back-top" href="#inicio">Voltar ao início</a></footer>
    </>
  );
}
