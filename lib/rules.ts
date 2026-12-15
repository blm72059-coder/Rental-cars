import { rules } from "@/data/rules";
import type { Locale } from "./i18n";

type RuleKey = keyof typeof rules;

export function ruleText(key: RuleKey, lang: Locale): string | null {
  return rules[key]?.[lang] ?? null;
}

/** Fill {insurance}, {excess}, ... tokens with the rule text, or [TO ADD]. */
export function fillRules(text: string, lang: Locale): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => {
    if (key in rules) return ruleText(key as RuleKey, lang) ?? `[TO ADD: ${key}]`;
    return match;
  });
}
