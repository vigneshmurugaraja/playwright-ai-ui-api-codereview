import {
  test as base,
  APIRequestContext,
  request as playwrightRequest,
} from '@playwright/test';
import { env } from '../utils/env';
import { bearerToken, apiPost } from '../utils/apiClient';
import { logger } from '../utils/logger';

export type ApiFixtures = {
  /** Authenticated API request context (bearer token applied). */
  apiContext: APIRequestContext;
  /** The bearer token acquired during setup (reusable for custom calls). */
  authToken: string;
};

/**
 * Acquires an auth token from the backend.
 * Adapt the endpoint/body/field to your real auth API.
 */
async function fetchAuthToken(): Promise<string> {
  const preset = process.env.API_TOKEN;
  if (preset) return preset;

  const ctx = await playwrightRequest.newContext({ baseURL: env.baseUrl });
  try {
    const data = await apiPost<{ token: string }>(ctx, '/auth/login', {
      username: env.user,
      password: env.pass,
    });
    return data.token;
  } finally {
    await ctx.dispose();
  }
}

export const apiTest = base.extend<ApiFixtures>({
  authToken: async ({}, use) => {
    logger.step('Acquiring auth token');
    const token = await fetchAuthToken();
    await use(token);
  },

  apiContext: async ({ authToken }, use) => {
    const context = await playwrightRequest.newContext({
      baseURL: env.baseUrl,
      extraHTTPHeaders: {
        Accept: 'application/json',
        ...bearerToken(authToken),
      },
    });
    logger.info('Authenticated apiContext ready');
    await use(context);
    await context.dispose();
  },
});