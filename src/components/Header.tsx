import { useEffect, useRef, useState } from "react";
import { Brand } from "./Brand";

interface HeaderProps {
  name: string;
  wordmark: string;
  initials: string;
  hasProjects: boolean;
}

export function Header({ name, wordmark, initials, hasProjects }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navigation = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre" },
    { href: "#tecnologias", label: "Tecnologias" },
    ...(hasProjects ? [{ href: "#projetos", label: "Projetos" }] : []),
    { href: "#contato", label: "Contato" },
  ];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => setOpen(false);
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);

  function navigate(href: string) {
    setOpen(false);
    const target = document.getElementById(href.slice(1));
    target?.focus({ preventScroll: true });
  }

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner container">
        <Brand name={name} label={wordmark} initials={initials} />
        <button ref={toggleRef} type="button" className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
          <span>{open ? "Fechar" : "Menu"}</span>
          <span className="menu-icon" data-open={open} aria-hidden="true"><span /><span /></span>
        </button>
        <nav id="main-navigation" className="site-nav" data-open={open} aria-label="Navegação principal">
          {navigation.map(item => <a key={item.href} href={item.href} onClick={() => navigate(item.href)}>{item.label}</a>)}
        </nav>
      </div>
    </header>
  );
}
