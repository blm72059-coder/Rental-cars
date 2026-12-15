import { business } from "@/data/business";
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


/** Fill business tokens ({businessName}, {licenceNumber}, ...) then rule tokens. */
export function fillAll(text: string, lang: Locale): string {
  const b: Record<string, string | null> = {
    businessName: business.name,
    licenceNumber: business.licenceNumber,
    operator: business.legalOperator ?? business.name,
    address: business.address,
    email: business.email,
    ice: business.ice,
    rc: business.rc,
  };
  const withBusiness = text.replace(/\{(businessName|licenceNumber|operator|address|email|ice|rc)\}/g, (_, k: string) => b[k] ?? `[TO ADD: ${k}]`);
  return fillRules(withBusiness, lang);
}
