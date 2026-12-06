import { createServer } from "node:http";
import sirv from "sirv";
import resumePdf from "../api/resume.mjs";

const staticSite = sirv("public", { dev: true });
const port = Number(process.env.PORT || 4181);
createServer((request, response) => {
  const path = new URL(request.url, "http://localhost").pathname;
  const download = /^\/downloads\/vinicius-neves-costa-(pt|en)\.pdf$/.exec(path);
  if (download) request.url = `/api/resume?lang=${download[1]}`;
  if (download || path === "/api/resume") return resumePdf(request, response);
  staticSite(request, response);
}).listen(port, "127.0.0.1", () => console.log(`CV preview: http://127.0.0.1:${port}/`));
