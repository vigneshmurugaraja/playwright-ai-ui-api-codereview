import { Rule } from '../types';
import { waitRules } from './waitRules';
import { locatorRules } from './locatorRules';
import { assertionRules } from './assertionRules';

export const allRules: Rule[] = [...waitRules, ...locatorRules, ...assertionRules];