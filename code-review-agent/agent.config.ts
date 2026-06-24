export interface AgentConfig {
  scanGlobs: string[];
  ignoreGlobs: string[];
  failOnError: boolean;
  ai: {
    enabled: boolean;
    model: string;
    maxFiles: number; // cost guard
  };
}

export const agentConfig: AgentConfig = {
  scanGlobs: ['tests/**/*.ts', 'pages/**/*.ts', 'fixtures/**/*.ts'],
  ignoreGlobs: ['**/node_modules/**', '**/playwright-report/**', '**/test-results/**'],
  failOnError: false,
  ai: {
    enabled: false,
    model: 'gpt-4o-mini',
    maxFiles: 20,
  },
};