const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 4200;
const MIME_TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const server = http.createServer((req, res) => {
  req.on("error", (err) => console.error("Req error:", err));
  res.on("error", (err) => console.error("Res error:", err));

  let requestedPath;
  try {
    requestedPath = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname,
    );
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end("400 Bad Request");
    return;
  }
  const rootPath = path.resolve(__dirname);
  let relativePath =
    requestedPath === "/" ? "index.html" : requestedPath.replace(/^[/\\]+/, "");
  const filePath = path.resolve(rootPath, relativePath);
  if (filePath !== rootPath && !filePath.startsWith(rootPath + path.sep)) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    res.end("403 Forbidden");
    return;
  }
  if (requestedPath !== "/" && requestedPath.endsWith("/")) {
    relativePath = path.join(relativePath, "index.html");
  }
  const resolvedFilePath = path.resolve(rootPath, relativePath);
  const ext = path.extname(resolvedFilePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  fs.readFile(resolvedFilePath, (err, content) => {
    if (err) {
      if (err.code === "ENOENT") {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Not Found");
      } else {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("500 Server Error");
      }
    } else {
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content);
    }
  });
});

server.on("error", (err) => {
  console.error("Server error:", err);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
});
