// Prints public/resume.pdf from the /resume page of a running normal build (never a review build).
// Usage: npm run build && npm start, then in another terminal:
//   CHROME="/path/to/chrome" BASE=http://localhost:3000 npm run resume-pdf
import { execFileSync } from "node:child_process";
const chrome = process.env.CHROME || "google-chrome";
const base = process.env.BASE || "http://localhost:3000";
execFileSync(chrome, ["--headless=new", "--no-sandbox", "--no-pdf-header-footer", "--print-to-pdf=public/resume.pdf", `${base}/resume`], { stdio: "inherit" });
console.log("Wrote public/resume.pdf");
