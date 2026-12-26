// Generates the static, per-language pages from tools/strings.js and docs/tutorial-steps.json.
// Usage: node tools/build.mjs   (run from the site folder). Output (all plain HTML, no script needed to read them):
//   index.html, tutorial.html            English (default)
//   zh-TW/  zh-CN/  ja/  ko/             index.html + tutorial.html each
// Edit tools/strings.js (page texts) or docs/tutorial-steps.json (tutorial), then rebuild.
import fs from "node:fs";
import vm from "node:vm";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync("tools/strings.js", "utf8"), ctx);
const STR = ctx.window.SITE_STRINGS;
const DATA = JSON.parse(fs.readFileSync("docs/tutorial-steps.json", "utf8"));
const R = require("./tutorial-render.cjs");
const BASE = "https://guodong1111.github.io/agent-deck-mac/";
// code = key in strings.js / tutorial-steps.json; dir = output folder; tag = html lang and hreflang; label = shown in the switcher
const LANGS = [
  { code: "en", dir: "", tag: "en", label: "English" },
  { code: "zh-Hant", dir: "zh-TW/", tag: "zh-TW", label: "繁體中文" },
  { code: "zh-Hans", dir: "zh-CN/", tag: "zh-CN", label: "简体中文" },
  { code: "ja", dir: "ja/", tag: "ja", label: "日本語" },
  { code: "ko", dir: "ko/", tag: "ko", label: "한국어" },
];
const PAGES = [{ file: "index.html", tpl: "tools/index.template.html", key: "index" }, { file: "tutorial.html", tpl: "tools/tutorial.template.html", key: "tutorial" }];
const RAW = new Set(["hero.h1", "dl.phone"]); // trusted markup in the string table
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const url = (l, page) => BASE + l.dir + (page.file === "index.html" ? "" : page.file);
const rel = (from, to, page) => (from.dir === "" ? "" : "../") + to.dir + page.file;

const redirect = (page) => `<script>(function(){var P={"zh-TW":"zh-TW/","zh-CN":"zh-CN/","ja":"ja/","ko":"ko/"},l=null;try{l=localStorage.getItem("ad-lang")}catch(e){}if(!l){var n=(navigator.language||"").toLowerCase();if(/^zh/.test(n)){l=/hans|cn|sg/.test(n)?"zh-CN":"zh-TW"}else if(/^ja/.test(n)){l="ja"}else if(/^ko/.test(n)){l="ko"}}if(l&&P[l]&&location.search.indexOf("nolang")<0){location.replace(P[l]+${JSON.stringify(page.file === "index.html" ? "" : page.file)}+location.hash)}})();</script>\n`;

for (const l of LANGS) {
  const S = STR[l.code];
  const fb = STR["en"];
  const get = (k) => (k in S ? S[k] : fb[k]);
  if (l.dir) fs.mkdirSync(l.dir, { recursive: true });
  for (const page of PAGES) {
    const tpl = fs.readFileSync(page.tpl, "utf8");
    const alternates = LANGS.map((a) => `<link rel="alternate" hreflang="${a.tag}" href="${url(a, page)}">`).join("\n") +
      `\n<link rel="alternate" hreflang="x-default" href="${url(LANGS[0], page)}">`;
    const langnav = LANGS.map((a) => {
      const cur = a.code === l.code;
      return `<a href="${rel(l, a, page)}" hreflang="${a.tag}" lang="${a.tag}" data-lang="${a.tag === "en" ? "en" : a.tag}"${cur ? ' class="cur" aria-current="page"' : ""}>${a.label}</a>`;
    }).join("");
    const tut = R.html(DATA, l.code);
    const extra = {
      LANG: l.tag, ROOT: l.dir ? "../" : "", TITLE: esc(get("title." + page.key)), DESC: esc(get("desc." + page.key)),
      CANON: url(l, page), ALTERNATES: alternates, LANGNAV: langnav, REDIRECT: l.dir ? "" : redirect(page),
      HOME_FEATURES: "index.html#showcase", FXDIR: l.dir ? l.dir.slice(0, -1) : "en", HOME_DOWNLOAD: "index.html#download", HOME_PRIVACY: "index.html#privacy",
      T_HEAD: tut.head, T_TOC: tut.toc, T_BODY: tut.body, T_BACK: esc(tut.back),
    };
    const out = tpl.replace(/@@([A-Za-z0-9_.]+)@@/g, (m, k) => {
      if (k in extra) return extra[k];
      const v = get(k);
      if (v == null) throw new Error("missing string key " + k + " for " + l.code);
      return RAW.has(k) ? v : esc(v);
    });
    fs.writeFileSync(l.dir + page.file, out);
  }
}
console.log("built " + LANGS.length * PAGES.length + " pages");
