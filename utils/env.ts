import dotenv from 'dotenv';

dotenv.config();

/**
 * Returns a required environment variable or throws if missing.
 */
export function requireEnv(key: string): string {
  const value = process.env[key];
  if (value === undefined || value === '') {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

/**
 * Returns an optional environment variable with a fallback default.
 */
export function getEnv(key: string, fallback = ''): string {
  return process.env[key] ?? fallback;
}

export function getEnvNumber(key: string, fallback = 0): number {
  const value = process.env[key];
  return value !== undefined ? Number(value) : fallback;
}

export function getEnvBoolean(key: string, fallback = false): boolean {
  const value = process.env[key];
  if (value === undefined) return fallback;
  return ['true', '1', 'yes'].includes(value.toLowerCase());
}

export const env = {
  baseUrl: getEnv('BASE_URL', 'https://tradingtest.stanwell.com/#/'),
  user: getEnv('TRADE_USER'),
  pass: getEnv('TRADE_PASS'),
  isCI: getEnvBoolean('CI'),
};