import { AzureOpenAI } from 'openai';
import { agentConfig } from '../agent.config';

// const client = new AzureOpenAI({
//   apiKey: process.env.AZURE_OPENAI_API_KEY,
//   endpoint: process.env.AZURE_OPENAI_ENDPOINT, // https://<resource>.openai.azure.com
//   apiVersion: '2024-08-01-preview',
//   deployment: process.env.AZURE_OPENAI_DEPLOYMENT, // your model deployment name
// });

const SYSTEM_PROMPT =
  'You are a senior Playwright + TypeScript test reviewer. ' +
  'Find issues the static linter cannot: flaky patterns, weak/missing assertions, ' +
  'poor test isolation, race conditions, and unclear test intent. Ignore formatting/style. ' +
  'Return ONLY JSON: { "findings": [{ "line": number, "severity": "error"|"warning"|"info", "rule": string, "message": string }] }.';

const MAX_RETRIES = 3;
const BASE_DELAY_MS = 1000;

const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

function isRetryable(status?: number): boolean {
  return status === 429 || status === 500 || status === 502 || status === 503 || status === 504;
}

export async function reviewFileWithLlm(filePath: string, content: string): Promise<string> {
//   for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
//     try {
//       const res = await client.chat.completions.create({
//         model: agentConfig.ai.model, // Azure routes via deployment; kept for clarity
//         temperature: 0,
//         response_format: { type: 'json_object' },
//         messages: [
//           { role: 'system', content: SYSTEM_PROMPT },
//           { role: 'user', content: `File: ${filePath}\n\n${content}` },
//         ],
//       });
//       return res.choices[0]?.message?.content ?? '{"findings":[]}';
//     } catch (err: unknown) {
//       const status = (err as { status?: number })?.status;

//       // Non-retryable (e.g. 400 auth/config) → fail fast, return empty
//       if (!isRetryable(status) || attempt === MAX_RETRIES) {
//         console.warn(
//           `LLM request failed for ${filePath} (status: ${status ?? 'unknown'}). ` +
//             `Returning no AI findings.`,
//         );
//         return '{"findings":[]}';
//       }

//       // Honor Retry-After if present, else exponential backoff
//       const retryAfter = Number(
//         (err as { headers?: Record<string, string> })?.headers?.['retry-after'],
//       );
//       const delay = Number.isFinite(retryAfter)
//         ? retryAfter * 1000
//         : BASE_DELAY_MS * 2 ** attempt;

//       console.warn(
//         `LLM rate-limited/transient error for ${filePath} ` +
//           `(status: ${status}). Retry ${attempt + 1}/${MAX_RETRIES} in ${delay}ms.`,
//       );
//       await sleep(delay);
//     }
//   }
  return '{"findings":[]}';
}