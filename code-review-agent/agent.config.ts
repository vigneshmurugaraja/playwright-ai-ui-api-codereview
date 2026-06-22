export interface AgentConfig {
  scanGlobs: string[];
  ignoreGlobs: string[];
  failOnError: boolean;
}

export const agentConfig: AgentConfig = {
  scanGlobs: ['tests/**/*.ts', 'pages/**/*.ts', 'fixtures/**/*.ts'],
  ignoreGlobs: ['**/node_modules/**', '**/playwright-report/**', '**/test-results/**'],
  failOnError: false,
};