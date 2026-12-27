export type TokenType =
  | "plain"
  | "comment"
  | "string"
  | "preprocessor"
  | "number"
  | "keyword"
  | "macro"
  | "type"
  | "function";

export interface Token {
  type: TokenType;
  value: string;
}

interface TokenRule {
  type: TokenType;
  pattern: RegExp;
}

const CPP_KEYWORDS = [
  "void", "int", "float", "double", "bool", "char", "auto", "const", "static",
  "virtual", "override", "class", "struct", "enum", "namespace", "public",
  "private", "protected", "return", "if", "else", "for", "while", "do",
  "switch", "case", "break", "continue", "new", "delete", "nullptr", "true",
  "false", "this", "template", "typename", "typedef", "using", "inline",
  "explicit", "operator", "sizeof", "default", "volatile", "mutable",
  "constexpr", "noexcept", "final", "uint8", "uint16", "uint32", "uint64",
  "int8", "int16", "int32", "int64",
];

const GML_KEYWORDS = [
  "function", "var", "globalvar", "if", "else", "for", "while", "repeat",
  "do", "until", "switch", "case", "break", "continue", "return", "exit",
  "with", "new", "constructor", "static", "enum", "true", "false", "self",
  "other", "noone", "global", "undefined", "and", "or", "not", "div", "mod",
];

const CSHARP_KEYWORDS = [
  "using", "public", "private", "protected", "internal", "class", "struct",
  "interface", "enum", "namespace", "static", "readonly", "const", "void",
  "int", "float", "double", "bool", "string", "var", "new", "return", "if",
  "else", "for", "foreach", "in", "while", "switch", "case", "break",
  "continue", "override", "virtual", "abstract", "base", "this", "null",
  "true", "false", "async", "await", "get", "set",
];

const COMMENT_RULE: TokenRule = { type: "comment", pattern: /\/\/[^\n]*|\/\*[\s\S]*?\*\//y };
const STRING_RULE: TokenRule = { type: "string", pattern: /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/y };
const NUMBER_RULE: TokenRule = { type: "number", pattern: /\b(?:0x[\da-fA-F]+|\d+(?:\.\d*)?f?)\b/y };
const FUNCTION_RULE: TokenRule = { type: "function", pattern: /\b[A-Za-z_]\w*(?=\s*\()/y };
const WORD_RULE: TokenRule = { type: "plain", pattern: /\w+|\s+/y };

function createKeywordRule(keywords: string[]): TokenRule {
  return { type: "keyword", pattern: new RegExp(`\\b(?:${keywords.join("|")})\\b`, "y") };
}

const CPP_RULES: TokenRule[] = [
  COMMENT_RULE,
  STRING_RULE,
  { type: "preprocessor", pattern: /#\s*\w+/y },
  NUMBER_RULE,
  createKeywordRule(CPP_KEYWORDS),
  { type: "macro", pattern: /\b(?:U(?:PROPERTY|FUNCTION|CLASS|STRUCT|ENUM|INTERFACE|META|PARAM)|GENERATED_(?:\w+_)?BODY|[A-Z][A-Z\d]*_[A-Z\d_]+)\b/y },
  { type: "type", pattern: /\b[TUAFESI][A-Z][a-z]\w*\b/y },
  FUNCTION_RULE,
  WORD_RULE,
];

const GML_RULES: TokenRule[] = [
  COMMENT_RULE,
  STRING_RULE,
  { type: "preprocessor", pattern: /#\w+/y },
  NUMBER_RULE,
  createKeywordRule(GML_KEYWORDS),
  FUNCTION_RULE,
  WORD_RULE,
];

const CSHARP_RULES: TokenRule[] = [
  COMMENT_RULE,
  STRING_RULE,
  NUMBER_RULE,
  createKeywordRule(CSHARP_KEYWORDS),
  FUNCTION_RULE,
  { type: "type", pattern: /\b[A-Z][a-z]\w*\b/y },
  WORD_RULE,
];

const RULES_BY_LANGUAGE: Record<string, TokenRule[]> = {
  cpp: CPP_RULES,
  "c++": CPP_RULES,
  h: CPP_RULES,
  hpp: CPP_RULES,
  gml: GML_RULES,
  cs: CSHARP_RULES,
  csharp: CSHARP_RULES,
  "c#": CSHARP_RULES,
};

export function tokenize(code: string, language: string): Token[] {
  const rules = RULES_BY_LANGUAGE[language.toLowerCase()];
  if (!rules) return [{ type: "plain", value: code }];

  const tokens: Token[] = [];
  let position = 0;

  const push = (type: TokenType, value: string) => {
    const last = tokens[tokens.length - 1];
    if (last?.type === type) last.value += value;
    else tokens.push({ type, value });
    position += value.length;
  };

  while (position < code.length) {
    let isMatched = false;

    for (const { type, pattern } of rules) {
      pattern.lastIndex = position;
      const match = pattern.exec(code);
      if (match) {
        push(type, match[0]);
        isMatched = true;
        break;
      }
    }

    if (!isMatched) push("plain", code[position]);
  }

  return tokens;
}
