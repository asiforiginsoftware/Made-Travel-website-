import { spawn } from "node:child_process";
import { resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const apiRoot = resolve(projectRoot, "travel-api");
const apiHealthUrl = "http://localhost:8000/up";
const vitePort = process.env.VITE_PORT || "5173";
const children = [];
let stopping = false;

function stopAll(exitCode = 0) {
  if (stopping) return;
  stopping = true;
  process.exitCode = exitCode;

  for (const child of children) {
    if (child.exitCode === null && child.signalCode === null) {
      child.kill();
    }
  }
}

function startProcess(name, command, args, options) {
  const child = spawn(command, args, { stdio: "inherit", ...options });
  children.push(child);
  child.on("error", (error) => {
    if (stopping) return;
    console.error(`Could not start ${name}: ${error.message}`);
    stopAll(1);
  });
  child.on("exit", (code, signal) => {
    if (stopping) return;
    console.error(
      `${name} exited${signal ? ` after ${signal}` : ` with code ${code}`}.`
    );
    stopAll(code || 1);
  });
  return child;
}

async function isApiReady() {
  try {
    const response = await fetch(apiHealthUrl, {
      signal: AbortSignal.timeout(1000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

async function waitForApi(child) {
  const deadline = Date.now() + 30000;

  while (Date.now() < deadline && !stopping) {
    if (child.exitCode !== null) return false;
    if (await isApiReady()) return true;
    await new Promise((resolvePromise) => setTimeout(resolvePromise, 500));
  }

  return false;
}

async function startDevelopmentServers() {
  if (!(await isApiReady())) {
    const api = startProcess(
      "Laravel API",
      "php",
      ["artisan", "serve", "--host=localhost", "--port=8000"],
      { cwd: apiRoot }
    );

    if (!(await waitForApi(api))) {
      console.error(
        "Laravel did not become ready at localhost:8000. Check PHP, the database configuration, and pending migrations."
      );
      stopAll(1);
      return;
    }
  } else {
    console.log("Using the Laravel API already running at localhost:8000.");
  }

  if (stopping) return;
  startProcess(
    "Vite",
    process.execPath,
    [
      resolve(projectRoot, "node_modules", "vite", "bin", "vite.js"),
      "--host=localhost",
      `--port=${vitePort}`,
      "--strictPort",
    ],
    { cwd: projectRoot }
  );
}

process.on("SIGINT", () => stopAll());
process.on("SIGTERM", () => stopAll());

startDevelopmentServers().catch((error) => {
  console.error(`Could not start development servers: ${error.message}`);
  stopAll(1);
});
