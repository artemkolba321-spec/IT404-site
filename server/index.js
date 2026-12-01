import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "IT404 API", databaseConfigured: Boolean(supabase) });
});

// Example endpoint for future dynamic project/social links.
// Keep privileged Supabase service-role keys on the server only.


if (process.env.NODE_ENV === "production") {
  const distPath = path.resolve(process.cwd(), "dist");

  app.use(express.static(distPath));

  app.get("*", (_req, res) => {
    res.sendFile("index.html", { root: distPath });
  });
}
app.listen(PORT, () => {
  console.log(`IT404 server is running on http://localhost:${PORT}`);
});