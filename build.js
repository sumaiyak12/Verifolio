import fs from "fs";
import { execSync } from "child_process";

console.log("Verifolio Vercel Build starting...");
console.log("Working directory:", process.cwd());

if (fs.existsSync("frontend")) {
  console.log("Detected root project directory with 'frontend' folder.");
  console.log("Installing frontend dependencies...");
  execSync("npm --prefix frontend install", { stdio: "inherit" });

  console.log("Building frontend bundle with Vite...");
  execSync("npm --prefix frontend run build", { stdio: "inherit" });

  if (fs.existsSync("frontend/dist")) {
    fs.cpSync("frontend/dist", "dist", { recursive: true });
    console.log("Synchronized output: created root 'dist' from 'frontend/dist'.");
  }
} else if (fs.existsSync("vite.config.js") || fs.existsSync("index.html")) {
  console.log("Detected execution inside 'frontend' directory.");
  execSync("npx vite build", { stdio: "inherit" });
} else {
  console.log("Running default vite build...");
  execSync("npx vite build", { stdio: "inherit" });
}

console.log("Verifolio build completed successfully!");
