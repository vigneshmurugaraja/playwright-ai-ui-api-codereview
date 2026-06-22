import chalk from 'chalk';

export const logger = {
  info: (msg: string): void => console.log(chalk.blue(`[INFO] ${msg}`)),
  success: (msg: string): void => console.log(chalk.green(`[PASS] ${msg}`)),
  warn: (msg: string): void => console.log(chalk.yellow(`[WARN] ${msg}`)),
  error: (msg: string): void => console.log(chalk.red(`[FAIL] ${msg}`)),
  step: (msg: string): void => console.log(chalk.cyan(`[STEP] ${msg}`)),
};