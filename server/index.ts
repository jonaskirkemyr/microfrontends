import { fileURLToPath } from "node:url";
import express from "express";

// Resolve paths relative to the repo root (one level up from ./server).
const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const port = Number(process.env.PORT) || 3030;

const app = express();

// Map each public URL to the build output of the corresponding micro frontend.
app.use("/mfe/welcome", express.static(`${repoRoot}/welcome/dist`));
app.use("/mfe/music", express.static(`${repoRoot}/music/build/client`));

// Bootstrap (the orchestrator) is served from the root.
app.use("/", express.static(`${repoRoot}/bootstrap/dist`));

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
