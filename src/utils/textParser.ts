export interface TextSegment {
  text: string;
  isFunctional: boolean;
}

export interface WordToken {
  raw: string;
  isWord: boolean;
  isFunctional: boolean;
  index: number;
}

export interface AlignedSentence {
  index: number;
  en: string;
  zh: string;
}

export interface DiffToken {
  word: string;
  status: 'correct' | 'close' | 'missing' | 'extra';
  expected?: string;
  isFunctional?: boolean;
}

export interface DictationResult {
  accuracy: number;
  functionalAccuracy: number;
  correctCount: number;
  totalExpected: number;
  tokens: DiffToken[];
}

/** Remove markdown bold markers `**` to get plain English prose */
export function stripBold(text: string): string {
  return text.replace(/\*\*/g, '');
}

/** Parse `**functional phrase**` segments from a paragraph or sentence */
export function parseBoldSegments(text: string): TextSegment[] {
  const segments: TextSegment[] = [];
  const regex = /\*\*([^*]+)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        text: text.slice(lastIndex, match.index),
        isFunctional: false,
      });
    }
    segments.push({
      text: match[1],
      isFunctional: true,
    });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    segments.push({
      text: text.slice(lastIndex),
      isFunctional: false,
    });
  }

  return segments.filter((s) => s.text.length > 0);
}

/** Extract all bolded functional phrases from a paragraph */
export function extractFunctionalPhrases(text: string): string[] {
  return parseBoldSegments(text)
    .filter((s) => s.isFunctional)
    .map((s) => s.text.trim())
    .filter(Boolean);
}

/** Tokenize text (preserving bold functional metadata) into words & punctuation */
export function tokenizeText(text: string): WordToken[] {
  const segments = parseBoldSegments(text);
  const tokens: WordToken[] = [];
  let idx = 0;

  for (const seg of segments) {
    const parts = seg.text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*|[^A-Za-z0-9]+/g) || [];
    for (const part of parts) {
      const isWord = /[A-Za-z]/.test(part);
      tokens.push({
        raw: part,
        isWord,
        isFunctional: seg.isFunctional,
        index: idx++,
      });
    }
  }

  return tokens;
}

/** Mask a word into first-letter cue, e.g. `illustrating` -> `i_____` */
export function toFirstLetterMask(word: string): string {
  if (word.length <= 1) return word;
  if (word.includes('-')) {
    return word
      .split('-')
      .map((part) => (part.length <= 1 ? part : part[0] + '_'.repeat(Math.min(part.length - 1, 4))))
      .join('-');
  }
  return word.slice(0, 1) + '_'.repeat(Math.min(word.length - 1, 5));
}

/** Split an English paragraph (with **bold**) into sentences while preserving balanced ** markers */
export function splitEnglishSentences(enWithBold: string): string[] {
  // Temporarily protect abbreviations & decimals
  const protectedStr = enWithBold
    .replace(/\b(Mr|Mrs|Ms|Dr|Prof|Jr|Sr|vs|etc|e\.g|i\.e|U\.S|U\.K|No)\./g, '$1<DOT>')
    .replace(/(\d)\.(\d)/g, '$1<DOT>$2');

  // Split after sentence-ending punctuation followed by whitespace (allowing closing ** or quotes)
  const rawParts = protectedStr
    .split(/(?<=[.!?]["”']?(?:\*\*)?)\s+(?=[A-Z*"“'])/)
    .map((s) => s.replace(/<DOT>/g, '.').trim())
    .filter(Boolean);

  // Ensure each sentence has balanced `**` markers if a bold span crossed a sentence boundary
  let inBold = false;
  return rawParts.map((part) => {
    let fixed = inBold ? '**' + part : part;
    const count = (fixed.match(/\*\*/g) || []).length;
    if (count % 2 === 1) {
      fixed += '**';
      inBold = true;
    } else {
      inBold = false;
    }
    // Clean empty `****`
    return fixed.replace(/\*\*\*\*/g, '');
  });
}

/** Split Chinese paragraph into sentences */
export function splitChineseSentences(zh: string): string[] {
  if (!zh) return [];
  return zh
    .split(/(?<=[。！？；]["”']?)/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Align English and Chinese sentences inside a paragraph gracefully */
export function alignParagraphSentences(en: string, zh: string): AlignedSentence[] {
  const enList = splitEnglishSentences(en);
  const zhList = splitChineseSentences(zh);

  if (enList.length === 0) return [];
  if (enList.length === zhList.length) {
    return enList.map((e, i) => ({ index: i, en: e, zh: zhList[i] }));
  }

  // Proportional mapping when translators merged or split a sentence
  return enList.map((e, i) => {
    const start = Math.floor((i * zhList.length) / enList.length);
    const end = Math.max(start + 1, Math.floor(((i + 1) * zhList.length) / enList.length));
    const mappedZh = zhList.slice(start, end).join('') || zh;
    return { index: i, en: e, zh: mappedZh };
  });
}

function normalizeWord(w: string): string {
  return w
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

/** Word-level LCS dictation grader with separate tracking for functional skeleton words */
export function gradeDictation(userInput: string, targetWithBold: string): DictationResult {
  const expectedTokens = tokenizeText(targetWithBold)
    .filter((t) => t.isWord)
    .map((t) => ({
      raw: t.raw,
      norm: normalizeWord(t.raw),
      isFunctional: t.isFunctional,
    }))
    .filter((t) => t.norm.length > 0);

  const userWords = (userInput.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || [])
    .map((raw) => ({ raw, norm: normalizeWord(raw) }))
    .filter((w) => w.norm.length > 0);

  const m = expectedTokens.length;
  const n = userWords.length;

  if (m === 0) {
    return { accuracy: 100, functionalAccuracy: 100, correctCount: 0, totalExpected: 0, tokens: [] };
  }

  // LCS matrix for clean alignment
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (expectedTokens[i].norm === userWords[j].norm) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const tokens: DiffToken[] = [];
  let i = 0;
  let j = 0;
  let correctCount = 0;
  let funcTotal = 0;
  let funcCorrect = 0;

  for (const t of expectedTokens) {
    if (t.isFunctional) funcTotal++;
  }

  while (i < m && j < n) {
    if (expectedTokens[i].norm === userWords[j].norm) {
      tokens.push({
        word: expectedTokens[i].raw,
        status: 'correct',
        isFunctional: expectedTokens[i].isFunctional,
      });
      correctCount++;
      if (expectedTokens[i].isFunctional) funcCorrect++;
      i++;
      j++;
    } else if (
      dp[i + 1][j] === dp[i][j + 1] &&
      levenshtein(expectedTokens[i].norm, userWords[j].norm) <=
        (expectedTokens[i].norm.length >= 6 ? 2 : 1)
    ) {
      tokens.push({
        word: userWords[j].raw,
        expected: expectedTokens[i].raw,
        status: 'close',
        isFunctional: expectedTokens[i].isFunctional,
      });
      correctCount += 0.5;
      if (expectedTokens[i].isFunctional) funcCorrect += 0.5;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      tokens.push({
        word: expectedTokens[i].raw,
        status: 'missing',
        isFunctional: expectedTokens[i].isFunctional,
      });
      i++;
    } else {
      tokens.push({
        word: userWords[j].raw,
        status: 'extra',
      });
      j++;
    }
  }

  while (i < m) {
    tokens.push({
      word: expectedTokens[i].raw,
      status: 'missing',
      isFunctional: expectedTokens[i].isFunctional,
    });
    i++;
  }
  while (j < n) {
    tokens.push({
      word: userWords[j].raw,
      status: 'extra',
    });
    j++;
  }

  const accuracy = Math.round((correctCount / m) * 100);
  const functionalAccuracy = funcTotal > 0 ? Math.round((funcCorrect / funcTotal) * 100) : accuracy;

  return {
    accuracy,
    functionalAccuracy,
    correctCount: Math.floor(correctCount),
    totalExpected: m,
    tokens,
  };
}
