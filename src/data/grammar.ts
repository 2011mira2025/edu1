/** Simple client-side grammar checker for elementary-level English */

export interface GrammarIssue {
  original: string;
  suggestion: string;
  rule: string;
  ruleKo: string;
}

const RULES: {
  pattern: RegExp;
  fix: (match: RegExpMatchArray) => { suggestion: string; rule: string; ruleKo: string } | null;
}[] = [
  // Capitalize first letter of sentences
  {
    pattern: /(^|[.!?]\s+)([a-z])/g,
    fix: (m) => ({
      suggestion: m[0].slice(0, -1) + m[2].toUpperCase(),
      rule: "Capitalize the first letter of a sentence.",
      ruleKo: "문장의 첫 글자는 대문자로 써요.",
    }),
  },
  // "i" should be "I"
  {
    pattern: /\b(i)\b(?!')/g,
    fix: (m) => {
      if (m.index !== undefined) {
        return {
          suggestion: "I",
          rule: "The word \"I\" is always capitalized.",
          ruleKo: "\"I\"는 항상 대문자로 써요.",
        };
      }
      return null;
    },
  },
  // Double spaces
  {
    pattern: /  +/g,
    fix: () => ({
      suggestion: " ",
      rule: "Use only one space between words.",
      ruleKo: "단어 사이에는 띄어쓰기 한 번만 해요.",
    }),
  },
  // "a" before vowel sounds → "an"
  {
    pattern: /\ba\s+([aeiouAEIOU]\w*)/g,
    fix: (m) => ({
      suggestion: `an ${m[1]}`,
      rule: `Use "an" before words that start with a vowel sound.`,
      ruleKo: "모음(a,e,i,o,u)으로 시작하는 단어 앞에는 \"an\"을 써요.",
    }),
  },
  // "an" before consonant sounds
  {
    pattern: /\ban\s+([bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]\w*)/g,
    fix: (m) => ({
      suggestion: `a ${m[1]}`,
      rule: `Use "a" before words that start with a consonant sound.`,
      ruleKo: "자음으로 시작하는 단어 앞에는 \"a\"를 써요.",
    }),
  },
  // Common misspellings
  ...([
    ["becuz", "because", "올바른 철자: because", "Correct spelling: because"],
    ["becuase", "because", "올바른 철자: because", "Correct spelling: because"],
    ["beacuse", "because", "올바른 철자: because", "Correct spelling: because"],
    ["thier", "their", "올바른 철자: their", "Correct spelling: their"],
    ["freind", "friend", "올바른 철자: friend", "Correct spelling: friend"],
    ["frend", "friend", "올바른 철자: friend", "Correct spelling: friend"],
    ["realy", "really", "올바른 철자: really", "Correct spelling: really"],
    ["alot", "a lot", "\"a lot\"은 두 단어예요.", "\"A lot\" is two words."],
    ["alright", "all right", "올바른 표현: all right", "Correct form: all right"],
    ["dont", "don't", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["doesnt", "doesn't", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["cant", "can't", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["wont", "won't", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["didnt", "didn't", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["isnt", "isn't", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["wasnt", "wasn't", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["wouldnt", "wouldn't", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["couldnt", "couldn't", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["shouldnt", "shouldn't", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["im", "I'm", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["ive", "I've", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["theyre", "they're", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["youre", "you're", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["were", "we're", "줄임말에는 어포스트로피(')가 필요해요.", "Contractions need an apostrophe."],
    ["happppy", "happy", "올바른 철자: happy", "Correct spelling: happy"],
    ["beautifull", "beautiful", "올바른 철자: beautiful", "Correct spelling: beautiful"],
    ["beautful", "beautiful", "올바른 철자: beautiful", "Correct spelling: beautiful"],
    ["diffrent", "different", "올바른 철자: different", "Correct spelling: different"],
    ["intresting", "interesting", "올바른 철자: interesting", "Correct spelling: interesting"],
    ["favorit", "favorite", "올바른 철자: favorite", "Correct spelling: favorite"],
    ["togather", "together", "올바른 철자: together", "Correct spelling: together"],
    ["importent", "important", "올바른 철자: important", "Correct spelling: important"],
    ["exited", "excited", "올바른 철자: excited", "Correct spelling: excited"],
    ["enviroment", "environment", "올바른 철자: environment", "Correct spelling: environment"],
  ] as [string, string, string, string][]).map(([wrong, right, ko, en]) => ({
    pattern: new RegExp(`\\b${wrong}\\b`, "gi"),
    fix: () => ({
      suggestion: right,
      rule: en,
      ruleKo: ko,
    }),
  })),
  // Missing period at end
  {
    pattern: /[a-zA-Z]$/,
    fix: (m) => ({
      suggestion: m[0] + ".",
      rule: "End your sentence with a period.",
      ruleKo: "문장 끝에 마침표(.)를 찍어요.",
    }),
  },
];

export function checkGrammar(text: string): GrammarIssue[] {
  const issues: GrammarIssue[] = [];
  const seen = new Set<string>();

  for (const rule of RULES) {
    const matches = text.matchAll(rule.pattern);
    for (const match of matches) {
      const result = rule.fix(match);
      if (result) {
        const key = `${match[0]}→${result.suggestion}`;
        if (!seen.has(key) && match[0] !== result.suggestion) {
          seen.add(key);
          issues.push({
            original: match[0],
            ...result,
          });
        }
      }
    }
  }

  return issues;
}

export function applyFixes(text: string, issues: GrammarIssue[]): string {
  let result = text;
  for (const issue of issues) {
    result = result.replace(issue.original, issue.suggestion);
  }
  return result;
}
