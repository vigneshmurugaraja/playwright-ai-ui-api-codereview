import { APIRequestContext, APIResponse, expect } from '@playwright/test';

export interface ApiOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
}

export async function apiGet<T = unknown>(
  request: APIRequestContext,
  url: string,
  options: ApiOptions = {}
): Promise<T> {
  const response = await request.get(url, {
    headers: options.headers,
    params: options.params,
  });
  expect(response.ok(), `GET ${url} failed: ${response.status()}`).toBeTruthy();
  return response.json() as Promise<T>;
}

export async function apiPost<T = unknown>(
  request: APIRequestContext,
  url: string,
  body: unknown,
  options: ApiOptions = {}
): Promise<T> {
  const response = await request.post(url, {
    data: body,
    headers: options.headers,
    params: options.params,
  });
  expect(response.ok(), `POST ${url} failed: ${response.status()}`).toBeTruthy();
  return response.json() as Promise<T>;
}

export async function apiPut<T = unknown>(
  request: APIRequestContext,
  url: string,
  body: unknown,
  options: ApiOptions = {}
): Promise<T> {
  const response = await request.put(url, {
    data: body,
    headers: options.headers,
    params: options.params,
  });
  expect(response.ok(), `PUT ${url} failed: ${response.status()}`).toBeTruthy();
  return response.json() as Promise<T>;
}

export async function apiPatch<T = unknown>(
  request: APIRequestContext,
  url: string,
  body: unknown,
  options: ApiOptions = {}
): Promise<T> {
  const response = await request.patch(url, {
    data: body,
    headers: options.headers,
    params: options.params,
  });
  expect(response.ok(), `PATCH ${url} failed: ${response.status()}`).toBeTruthy();
  return response.json() as Promise<T>;
}

export async function apiDelete(
  request: APIRequestContext,
  url: string,
  options: ApiOptions = {}
): Promise<void> {
  const response = await request.delete(url, {
    headers: options.headers,
    params: options.params,
  });
  expect(response.ok(), `DELETE ${url} failed: ${response.status()}`).toBeTruthy();
}

/**
 * Returns the raw APIResponse without asserting success.
 * Use for negative tests or when you need status/headers.
 */
export async function apiRequestRaw(
  request: APIRequestContext,
  method: 'get' | 'post' | 'put' | 'patch' | 'delete',
  url: string,
  body?: unknown,
  options: ApiOptions = {}
): Promise<APIResponse> {
  return request[method](url, {
    data: body,
    headers: options.headers,
    params: options.params,
  });
}

/**
 * Asserts a response has the expected status code.
 */
export function assertStatus(response: APIResponse, expected: number): void {
  expect(
    response.status(),
    `Expected status ${expected} but got ${response.status()} for ${response.url()}`
  ).toBe(expected);
}

/**
 * Builds a bearer-token auth header.
 */
export function bearerToken(token: string): Record<string, string> {
  return { Authorization: `Bearer ${token}` };
}