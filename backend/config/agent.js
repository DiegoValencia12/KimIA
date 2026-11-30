import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

// Configuración del agente de n8n (único agente de KimIA).
export const getAgentConfig = () => ({
  webhookUrl:
    process.env.N8N_WEBHOOK_URL || "http://n8n:5678/webhook/KimIA/chat",
  // El modelo se envía a n8n en cada petición (ver nodo "Ollama Chat Model").
  model: process.env.OLLAMA_MODEL || "qwen3:0.6b",
  timeoutMs: Number(process.env.N8N_TIMEOUT_MS) || 600000,
});

// Configuración del scraper que n8n invoca como herramienta
// (POST /api/tools/scrape desde el workflow "Tools").
export const CONFIG = {
  pythonBin: process.env.PYTHON_BIN || "/opt/trafilatura/bin/python",
  trafilaturaScript: resolve(
    SCRIPT_DIR,
    "../services/trafilatura-extractor.py",
  ),
  scrapeTimeout: 25000,
  pythonTimeout: 30000,
  maxResponseBytes: 2000000,
  maxExtractedCharsPerDocument: 30000,
  maxRedirects: 5,
};
