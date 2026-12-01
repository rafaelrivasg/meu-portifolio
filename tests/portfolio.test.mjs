import test, { after } from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { mkdir, readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
import React, { act } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createRoot } from "react-dom/client";

await mkdir(".test-build", { recursive: true });
await build({ entryPoints: ["src/App.tsx"], outfile: ".test-build/App.mjs", bundle: true, platform: "node", format: "esm", packages: "external", jsx: "automatic" });
await build({ entryPoints: ["src/data/portfolio.ts"], outfile: ".test-build/data.mjs", bundle: true, platform: "node", format: "esm" });
const { App } = await import("../.test-build/App.mjs");
const { portfolio, webLink, emailLink } = await import("../.test-build/data.mjs");
const render = data => new JSDOM(renderToStaticMarkup(React.createElement(App, { data }))).window.document;

test("contatos sem destino e projetos vazios ficam ocultos", () => {
  const doc = render({ ...portfolio, links: { ...portfolio.links, github: "", email: "" }, resume: { ...portfolio.resume, src: "" } });
  assert.equal(doc.querySelectorAll("h1").length, 1);
  assert.equal(doc.querySelectorAll("#projetos, a[href='#projetos']").length, 0);
  assert.equal(doc.querySelectorAll("a[href^='mailto:'], a[href*='github.com']").length, 0);
  assert.equal(doc.querySelectorAll("a[download]").length, 0);
  assert.equal(doc.querySelectorAll("a[href='https://www.linkedin.com/in/rafaelrivas-link']").length, 1);
  assert.match(doc.querySelector("footer").textContent, new RegExp(String(new Date().getFullYear())));
  for (const link of doc.querySelectorAll("a")) {
    const destination = link.getAttribute("href");
    assert.ok(destination);
    if (destination.startsWith("#")) assert.ok(doc.getElementById(destination.slice(1)), destination);
    if (link.target === "_blank") assert.match(link.rel, /noopener/);
  }
});

test("contatos de Rafael e download apontam para os destinos configurados", async () => {
  const doc = render(portfolio);
  assert.equal(doc.querySelector("#contato a[href='mailto:rafaelrivasgarciarrg@gmail.com']").target, "");
  assert.equal(doc.querySelector("#contato a[href='https://github.com/rafaelrivasg']").target, "_blank");
  const downloads = [...doc.querySelectorAll("a[download]")];
  assert.equal(downloads.length, 1);
  assert.ok(doc.querySelector("#inicio a[download]"));
  assert.equal(doc.querySelectorAll("#contato a[download]").length, 0);
  for (const link of downloads) {
    assert.equal(link.getAttribute("href"), portfolio.resume.src);
    assert.equal(link.getAttribute("download"), portfolio.resume.filename);
  }
  const pdf = await readFile("public" + portfolio.resume.src);
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
});

test("destinos válidos exibem ações e destinos inseguros ficam ocultos", () => {
  const doc = render({ ...portfolio, links: { ...portfolio.links, github: "https://github.com/example", email: "dev@example.com" } });
  assert.equal(doc.querySelectorAll("a[href='https://github.com/example']").length, 2);
  assert.equal(doc.querySelectorAll("a[href='mailto:dev@example.com']").length, 1);
  assert.equal(webLink("javascript:alert(1)"), undefined);
  assert.equal(webLink(""), undefined);
  assert.equal(emailLink("email-invalido"), undefined);
  assert.equal(emailLink(""), undefined);
});

test("projetos reais configurados aparecem junto com o item de navegação", () => {
  const doc = render({ ...portfolio, projects: [{ id: "teste", title: "Projeto de teste automatizado", description: "Dado sintético usado somente neste teste.", technologies: ["TypeScript"], url: "https://example.com" }] });
  assert.ok(doc.querySelector("#projetos"));
  assert.ok(doc.querySelector("nav a[href='#projetos']"));
  assert.ok(doc.querySelector("#projetos a[href='https://example.com/']"));
});

test("nome e formação são derivados dos dados centralizados", () => {
  const doc = render({ ...portfolio, name: "Pessoa de teste", displayName: ["Pessoa", "De teste"], wordmark: "Teste" });
  assert.match(doc.querySelector("h1").textContent, /PessoaDe teste/);
  assert.match(doc.querySelector(".wordmark").textContent, /Teste/);
});

test("todas as tecnologias têm ícones locais válidos e nomes únicos", async () => {
  const names = portfolio.technologies.map(technology => technology.name);
  assert.equal(new Set(names).size, names.length);
  for (const name of ["Lua", "React", "TypeScript", "Git", "Jupyter Notebook", "Qbox"]) assert.ok(names.includes(name), name);
  for (const technology of portfolio.technologies) {
    assert.match(technology.icon, /^\/icons\/[a-z0-9-]+\.svg$/);
    const svg = await readFile("public" + technology.icon, "utf8");
    assert.match(svg, /<svg\b/);
    assert.doesNotMatch(svg, /<script\b|onload\s*=|<foreignObject\b/i);
  }
});

function luminance(hex) {
  const channels = hex.match(/[\da-f]{2}/gi).map(channel => parseInt(channel, 16) / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
  return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
}
function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((x,y) => y-x);
  return (values[0]+.05)/(values[1]+.05);
}

test("texto e foco têm contraste adequado nas combinações usadas", () => {
  assert.ok(contrast("000000","FFFFFF") >= 4.5);
  assert.ok(contrast("000000","FF5E01") >= 4.5);
  assert.ok(contrast("B8B8B8","000000") >= 4.5);
  assert.ok(contrast("595959","FFFFFF") >= 4.5);
  assert.ok(contrast("FF5E01","000000") >= 3);
  console.log("Contraste preto/laranja:", contrast("000000","FF5E01").toFixed(2));
  console.log("Contraste laranja/branco:", contrast("FF5E01","FFFFFF").toFixed(2));
});

const dom = new JSDOM("<!doctype html><html><head><title></title></head><body><div id='root'></div></body></html>", { url: "https://portfolio.test", pretendToBeVisual: true });
Object.assign(globalThis, { window: dom.window, document: dom.window.document, HTMLElement: dom.window.HTMLElement, Node: dom.window.Node, IS_REACT_ACT_ENVIRONMENT: true });
window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
const root = createRoot(document.getElementById("root"));

test("menu abre, fecha por Escape e devolve o foco ao controle", async () => {
  await act(async () => root.render(React.createElement(App)));
  const toggle = document.querySelector(".menu-toggle");
  await act(async () => toggle.click());
  assert.equal(toggle.getAttribute("aria-expanded"), "true");
  assert.equal(document.querySelector("nav").dataset.open, "true");
  await act(async () => document.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true })));
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
  assert.equal(document.activeElement, toggle);
});

test("selecionar seção fecha o menu e move o foco ao destino", async () => {
  const toggle = document.querySelector(".menu-toggle");
  await act(async () => toggle.click());
  await act(async () => document.querySelector("nav a[href='#sobre']").click());
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
  assert.equal(document.activeElement.id, "sobre");
});

test("clique externo fecha o menu", async () => {
  const toggle = document.querySelector(".menu-toggle");
  await act(async () => toggle.click());
  await act(async () => document.querySelector("main").dispatchEvent(new window.Event("pointerdown", { bubbles: true })));
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
});

test("CSS contém adaptação móvel, tablet, desktop e movimento reduzido", async () => {
  const css = await readFile("src/styles.css", "utf8");
  assert.match(css, /min-width: 48rem/);
  assert.match(css, /min-width: 64rem/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /min-height: 44px/);
  assert.match(css, /focus-visible/);
  assert.doesNotMatch(css, /overflow-x:\s*hidden/);
});

after(async () => {
  await act(async () => root.unmount());
  dom.window.close();
});
