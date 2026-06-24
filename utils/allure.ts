import {
  feature,
  story,
  severity as setSeverity,
  owner as setOwner,
  description as setDescription,
  tag,
  link as addLink,
  step as allureStep,
  attachment,
  Severity as AllureSeverity,
} from 'allure-js-commons';
import { Page } from '@playwright/test';

export type Severity = `${AllureSeverity}`;

/** Attaches standard metadata (feature, story, severity, owner, tags). */
export async function describeTest(meta: {
  feature?: string;
  story?: string;
  severity?: Severity;
  owner?: string;
  tags?: string[];
  description?: string;
}): Promise<void> {
  if (meta.feature) await feature(meta.feature);
  if (meta.story) await story(meta.story);
  if (meta.severity) await setSeverity(meta.severity);
  if (meta.owner) await setOwner(meta.owner);
  if (meta.description) await setDescription(meta.description);
  if (meta.tags) {
    for (const t of meta.tags) {
      await tag(t);
    }
  }
}

/** Wraps a block of actions as a named Allure step. */
export async function step<T>(name: string, body: () => Promise<T>): Promise<T> {
  return allureStep(name, body);
}

/** Links to an external system (e.g. test case, defect). */
export async function link(
  url: string,
  name?: string,
  type?: string
): Promise<void> {
  await addLink(url, name, type);
}

/** Attaches a full-page screenshot to the current test/step. */
export async function attachScreenshot(
  page: Page,
  name = 'screenshot'
): Promise<void> {
  const buffer = await page.screenshot({ fullPage: true });
  await attachment(name, buffer, 'image/png');
}

/** Attaches arbitrary text (e.g. API response, SQL result). */
export async function attachText(name: string, content: string): Promise<void> {
  await attachment(name, content, 'text/plain');
}

/** Attaches JSON (pretty-printed). */
export async function attachJson(name: string, data: unknown): Promise<void> {
  await attachment(name, JSON.stringify(data, null, 2), 'application/json');
}