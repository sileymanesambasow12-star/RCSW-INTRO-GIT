import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  createTask,
  getTaskById,
  listTasks,
  toggleTask
} from "./src/task-service.mjs";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const publicDir = join(__dirname, "public");
const port = process.env.PORT || 3000;

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8"
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

async function readJsonBody(request) {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  const rawBody = Buffer.concat(chunks).toString("utf8");
  return rawBody ? JSON.parse(rawBody) : {};
}

async function serveStaticFile(response, pathname) {
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const filePath = join(publicDir, requestedPath);
  const fileExtension = extname(filePath);
  const contentType = contentTypes[fileExtension] || "application/octet-stream";

  try {
    const fileContent = await readFile(filePath);
    response.writeHead(200, { "Content-Type": contentType });
    response.end(fileContent);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Page introuvable");
  }
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const pathname = url.pathname;

  try {
    if (request.method === "GET" && pathname === "/api/tasks") {
      sendJson(response, 200, { tasks: listTasks() });
      return;
    }

    if (request.method === "GET" && pathname.startsWith("/api/tasks/")) {
      const id = pathname.split("/").at(-1);
      const task = getTaskById(id);

      if (!task) {
        sendJson(response, 404, { error: "Tache introuvable" });
        return;
      }

      sendJson(response, 200, { task });
      return;
    }

    if (request.method === "POST" && pathname === "/api/tasks") {
      const body = await readJsonBody(request);
      const task = createTask(body);
      sendJson(response, 201, { task });
      return;
    }

    if (request.method === "PATCH" && pathname.startsWith("/api/tasks/")) {
      const id = pathname.split("/").at(-1);
      const task = toggleTask(id);

      if (!task) {
        sendJson(response, 404, { error: "Tache introuvable" });
        return;
      }

      sendJson(response, 200, { task });
      return;
    }

    if (pathname.startsWith("/api/")) {
      sendJson(response, 404, { error: "Route API introuvable" });
      return;
    }

    await serveStaticFile(response, pathname);
  } catch (error) {
    sendJson(response, 500, { error: error.message || "Erreur serveur" });
  }
});

server.listen(port, () => {
  console.log(`Todo Campus demarre sur http://localhost:${port}`);
});
