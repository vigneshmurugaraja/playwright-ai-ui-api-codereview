import sql from 'mssql';
import { getEnv, getEnvNumber } from './env';
import { logger } from './logger';

export interface DbConfig {
  server: string;
  database: string;
  user: string;
  password: string;
  port?: number;
  encrypt?: boolean;
  trustServerCertificate?: boolean;
}

/**
 * Builds a config from environment variables by default.
 * Set DB_SERVER, DB_NAME, DB_USER, DB_PASS, DB_PORT in your .env file.
 */
export function getDbConfigFromEnv(): DbConfig {
  return {
    server: getEnv('DB_SERVER', 'localhost'),
    database: getEnv('DB_NAME'),
    user: getEnv('DB_USER'),
    password: getEnv('DB_PASS'),
    port: getEnvNumber('DB_PORT', 1433),
    encrypt: true,
    trustServerCertificate: true,
  };
}

let pool: sql.ConnectionPool | undefined;

/**
 * Opens (or reuses) a pooled connection.
 */
export async function connectDb(
  config: DbConfig = getDbConfigFromEnv()
): Promise<sql.ConnectionPool> {
  if (pool?.connected) return pool;

  pool = await new sql.ConnectionPool({
    server: config.server,
    database: config.database,
    user: config.user,
    password: config.password,
    port: config.port,
    options: {
      encrypt: config.encrypt ?? true,
      trustServerCertificate: config.trustServerCertificate ?? true,
    },
  }).connect();

  logger.info(`Connected to DB: ${config.database}@${config.server}`);
  return pool;
}

/**
 * Closes the pooled connection. Call in global teardown.
 */
export async function disconnectDb(): Promise<void> {
  if (pool?.connected) {
    await pool.close();
    pool = undefined;
    logger.info('DB connection closed');
  }
}

/**
 * Runs a parameterized SELECT and returns typed rows.
 * Use @param placeholders to avoid SQL injection.
 *
 * Example:
 *   await query('SELECT * FROM Trades WHERE Market = @market', { market: 'NSW' });
 */
export async function query<T = Record<string, unknown>>(
  sqlText: string,
  params: Record<string, unknown> = {}
): Promise<T[]> {
  const connection = await connectDb();
  const request = connection.request();
  for (const [key, value] of Object.entries(params)) {
    request.input(key, value);
  }
  const result = await request.query<T>(sqlText);
  return result.recordset;
}

/**
 * Runs a query expected to return exactly one row; returns it or null.
 */
export async function querySingle<T = Record<string, unknown>>(
  sqlText: string,
  params: Record<string, unknown> = {}
): Promise<T | null> {
  const rows = await query<T>(sqlText, params);
  return rows[0] ?? null;
}

/**
 * Runs a scalar query and returns the first column of the first row.
 */
export async function queryScalar<T = unknown>(
  sqlText: string,
  params: Record<string, unknown> = {}
): Promise<T | null> {
  const row = await querySingle<Record<string, T>>(sqlText, params);
  if (!row) return null;
  const firstKey = Object.keys(row)[0];
  return row[firstKey] ?? null;
}

/**
 * Executes INSERT/UPDATE/DELETE and returns affected row count.
 */
export async function execute(
  sqlText: string,
  params: Record<string, unknown> = {}
): Promise<number> {
  const connection = await connectDb();
  const request = connection.request();
  for (const [key, value] of Object.entries(params)) {
    request.input(key, value);
  }
  const result = await request.query(sqlText);
  return result.rowsAffected[0] ?? 0;
}

/**
 * Convenience: returns the row count for a query.
 */
export async function getDbRowCount(
  sqlText: string,
  params: Record<string, unknown> = {}
): Promise<number> {
  const rows = await query(sqlText, params);
  return rows.length;
}