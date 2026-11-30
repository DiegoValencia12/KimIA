import { getAgentConfig } from "../config/agent.js";

const stripThinking = (text) =>
  String(text ?? "")
    .replace(/<think>[\s\S]*?<\/think>/g, "")
    .trim();

// Envía el mensaje al agente de n8n y devuelve su respuesta.
// La memoria de la conversación la gestiona n8n con `sessionId`.
export const generateN8nResponse = async ({ chatId, message, attachment }) => {
  const { webhookUrl, model, timeoutMs } = getAgentConfig();

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message,
      sessionId: String(chatId),
      model,
      attachment,
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    const details = await response.text();
    const hint =
      response.status === 404
        ? " Comprueba que el workflow KimIA esté activo y que la URL sea correcta."
        : "";

    throw new Error(
      `n8n respondió con HTTP ${response.status}.${hint} ${details}`,
    );
  }

  const data = await response.json();
  const content = stripThinking(data.response);

  if (!content) {
    throw new Error(
      'n8n no devolvió una respuesta válida en la propiedad "response"',
    );
  }

  return { content, model };
};
