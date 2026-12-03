import cors from "cors";
import express from "express";
import {
  errorHandler,
  notFoundHandler,
} from "./middleware/errorHandler.middleware";
import routes from "./routes";

const app = express();

// Necessário para o rate limit identificar o IP real do cliente atrás do proxy do Render.
app.set("trust proxy", 1);

// Por padrão só aceita o front do Papagaiando (produção + dev local).
// CORS_ORIGINS=http://localhost:5173,https://meusite.com substitui a lista padrão, se definida.
const ORIGENS_PADRAO = [
  "https://front-papagaiando.vercel.app",
  "http://localhost:5173",
];

const origensEnv = (process.env.CORS_ORIGINS ?? "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(cors({ origin: origensEnv.length > 0 ? origensEnv : ORIGENS_PADRAO }));
app.use(express.json());

// Usado por plataformas de deploy para saber se o servidor está no ar
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use(routes);

app.use(notFoundHandler);
app.use(errorHandler); // sempre por último

export default app;