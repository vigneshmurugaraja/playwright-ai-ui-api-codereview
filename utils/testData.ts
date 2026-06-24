import { randomString } from './strings';

export interface GeneratedUser {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

const FIRST_NAMES = ['Alex', 'Sam', 'Jordan', 'Casey', 'Riley', 'Taylor'];
const LAST_NAMES = ['Smith', 'Nguyen', 'Brown', 'Wilson', 'Lee', 'Patel'];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateUser(domain = 'example.com'): GeneratedUser {
  const firstName = pick(FIRST_NAMES);
  const lastName = pick(LAST_NAMES);
  const suffix = randomString(5);
  return {
    firstName,
    lastName,
    username: `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${suffix}`,
    email: `${firstName.toLowerCase()}.${suffix}@${domain}`,
    password: `Pw!${randomString(10)}`,
  };
}

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomPrice(min = 1, max = 1000, decimals = 2): number {
  const value = Math.random() * (max - min) + min;
  return Number(value.toFixed(decimals));
}

export function randomFromList<T>(items: T[]): T {
  return pick(items);
}