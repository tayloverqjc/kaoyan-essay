export interface TextSegment {
  text: string;
  isFunctional: boolean;
}

export interface WordToken {
  raw: string;
  isWord: boolean;
  isFunctional: boolean;
  isTrap?: boolean;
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

export interface TrapWordInfo {
  word: string;
  syllables: string;
  meaning?: string;
}

/** Curated high-frequency 考研英语二写作易拼错词 + 音节记忆切分 */
const SPELLING_TRAP_SYLLABLES: Record<string, string> = {
  approximately: 'ap·prox·i·mate·ly',
  characterized: 'char·ac·ter·ized',
  characterize: 'char·ac·ter·ize',
  noteworthy: 'note·wor·thy',
  illustrating: 'il·lus·trat·ing',
  illustrates: 'il·lus·trates',
  illustrate: 'il·lus·trate',
  phenomenon: 'phe·nom·e·non',
  phenomena: 'phe·nom·e·na',
  associated: 'as·so·ci·at·ed',
  associate: 'as·so·ci·ate',
  maintenance: 'main·te·nance',
  manufacturer: 'man·u·fac·tur·er',
  manufacturers: 'man·u·fac·tur·ers',
  comprehensive: 'com·pre·hen·sive',
  convenience: 'con·ve·nience',
  convenient: 'con·ve·nient',
  environment: 'en·vi·ron·ment',
  environmental: 'en·vi·ron·men·tal',
  opportunity: 'op·por·tu·ni·ty',
  opportunities: 'op·por·tu·ni·ties',
  participation: 'par·tic·i·pa·tion',
  participate: 'par·tic·i·pate',
  advisable: 'ad·vis·a·ble',
  scheduled: 'sched·uled',
  schedule: 'sched·ule',
  efficiency: 'ef·fi·cien·cy',
  efficient: 'ef·fi·cient',
  surpassed: 'sur·passed',
  fluctuated: 'fluc·tu·at·ed',
  fluctuate: 'fluc·tu·ate',
  prosperity: 'pros·per·i·ty',
  government: 'gov·ern·ment',
  governments: 'gov·ern·ments',
  development: 'de·vel·op·ment',
  responsibility: 're·spon·si·bil·i·ty',
  accessible: 'ac·ces·si·ble',
  proportion: 'pro·por·tion',
  remarkably: 're·mark·a·bly',
  remarkable: 're·mark·a·ble',
  independently: 'in·de·pen·dent·ly',
  atmosphere: 'at·mos·phere',
  civilized: 'civ·i·lized',
  enthusiasm: 'en·thu·si·asm',
  beneficial: 'ben·e·fi·cial',
  immediately: 'im·me·di·ate·ly',
  necessary: 'nec·es·sar·y',
  significant: 'sig·nif·i·cant',
  significantly: 'sig·nif·i·cant·ly',
  undoubtedly: 'un·doubt·ed·ly',
  consequently: 'con·se·quent·ly',
  nevertheless: 'nev·er·the·less',
  meanwhile: 'mean·while',
  obviously: 'ob·vi·ous·ly',
  apparently: 'ap·par·ent·ly',
  particularly: 'par·tic·u·lar·ly',
  especially: 'es·pe·cial·ly',
  statistics: 'sta·tis·tics',
  competition: 'com·pe·ti·tion',
  traditional: 'tra·di·tion·al',
  alternative: 'al·ter·na·tive',
  sustainable: 'sus·tain·a·ble',
  technology: 'tech·nol·o·gy',
  technological: 'tech·no·log·i·cal',
  awareness: 'a·ware·ness',
  knowledge: 'knowl·edge',
  emergency: 'e·mer·gen·cy',
  emergencies: 'e·mer·gen·cies',
  psychological: 'psy·cho·log·i·cal',
  encouragement: 'en·cour·age·ment',
  motivation: 'mo·ti·va·tion',
  achievement: 'a·chieve·ment',
  achievements: 'a·chieve·ments',
  experience: 'ex·pe·ri·ence',
  experiences: 'ex·pe·ri·ences',
  requirement: 're·quire·ment',
  requirements: 're·quire·ments',
  apologize: 'a·pol·o·gize',
  appreciate: 'ap·pre·ci·ate',
  sincerely: 'sin·cere·ly',
  recommendation: 'rec·om·men·da·tion',
  recommendations: 'rec·om·men·da·tions',
  suggestion: 'sug·ges·tion',
  suggestions: 'sug·ges·tions',
  disappointed: 'dis·ap·point·ed',
  announcement: 'an·nounce·ment',
  international: 'in·ter·na·tion·al',
  communication: 'com·mu·ni·ca·tion',
  introduction: 'in·tro·duc·tion',
  competitions: 'com·pe·ti·tions',
  additional: 'ad·di·tion·al',
  increasingly: 'in·creas·ing·ly',
  strengthen: 'strength·en',
  colleagues: 'col·leagues',
  percentage: 'per·cent·age',
  comparison: 'com·par·i·son',
  questionnaire: 'ques·tion·naire',
  reluctant: 're·luc·tant',
  overwhelming: 'o·ver·whelm·ing',
  entertainment: 'en·ter·tain·ment',
  professional: 'pro·fes·sion·al',
  qualifications: 'qual·i·fi·ca·tions',
  qualification: 'qual·i·fi·ca·tion',
  accommodation: 'ac·com·mo·da·tion',
  perspective: 'per·spec·tive',
  circumstances: 'cir·cum·stan·ces',
  consequence: 'con·se·quence',
  consequences: 'con·se·quences',
  essential: 'es·sen·tial',
  definitely: 'def·i·nite·ly',
  guarantee: 'guar·an·tee',
  continuous: 'con·tin·u·ous',
  continuously: 'con·tin·u·ous·ly',
  enthusiastic: 'en·thu·si·as·tic',
  fundamental: 'fun·da·men·tal',
  productivity: 'pro·duc·tiv·i·ty',
  availability: 'a·vail·a·bil·i·ty',
  accessibility: 'ac·ces·si·bil·i·ty',
  individual: 'in·di·vid·u·al',
  individuals: 'in·di·vid·u·als',
  authorities: 'au·thor·i·ties',
  preferable: 'pref·er·a·ble',
  ultimately: 'ul·ti·mate·ly',
  extraordinary: 'ex·traor·di·nar·y',
  convinced: 'con·vinced',
  distinguished: 'dis·tin·guished',
  appreciated: 'ap·pre·ci·at·ed',
  inconvenience: 'in·con·ve·nience',
  representatives: 'rep·re·sen·ta·tives',
  representative: 'rep·re·sen·ta·tive',
  contemporary: 'con·tem·po·rar·y',
  conscientious: 'con·sci·en·tious',
  intellectual: 'in·tel·lec·tu·al',
  educational: 'ed·u·ca·tion·al',
  benefiting: 'ben·e·fit·ing',
  occurred: 'oc·curred',
  preferred: 'pre·ferred',
  referred: 're·ferred',
};

/** Heuristic syllable splitter fallback for essay vocab words >= 9 letters */
function roughSyllabify(word: string): string {
  const lower = word.toLowerCase();
  if (SPELLING_TRAP_SYLLABLES[lower]) return SPELLING_TRAP_SYLLABLES[lower];
  if (word.includes('-')) return word;
  // Insert gentle rhythm dots around common academic affixes
  return word
    .replace(/(tion|sion|ment|ness|able|ible|ical|ious|eous|ally|ence|ance)$/i, '·$1')
    .replace(/^(inter|under|over|super|trans|compre|approx|envir|devel|respon|partic|charac)/i, '$1·')
    .replace(/··+/g, '·')
    .replace(/^·|·$/g, '');
}

export function isSpellingTrapWord(word: string, extraVocabSet?: Set<string>): boolean {
  const norm = word.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
  if (norm.length < 7) return false;
  if (SPELLING_TRAP_SYLLABLES[norm]) return true;
  if (extraVocabSet && norm.length >= 8 && extraVocabSet.has(norm)) return true;
  return false;
}

/** Extract unique spelling-trap words present in an essay for pre-exam spelling drill */
export function extractEssayTrapWords(
  paragraphs: { en: string }[],
  vocab: { term: string; meaning: string }[]
): TrapWordInfo[] {
  const vocabMeaningMap = new Map<string, string>();
  const vocabWordSet = new Set<string>();

  for (const v of vocab) {
    const words = v.term.toLowerCase().match(/[a-z]+/g) || [];
    for (const w of words) {
      vocabWordSet.add(w);
      if (w.length >= 6 && !vocabMeaningMap.has(w)) {
        vocabMeaningMap.set(w, v.meaning);
      }
    }
  }

  const seen = new Set<string>();
  const result: TrapWordInfo[] = [];

  for (const p of paragraphs) {
    const tokens = tokenizeText(p.en);
    for (const tok of tokens) {
      if (!tok.isWord) continue;
      const norm = tok.raw.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
      if (seen.has(norm)) continue;
      if (isSpellingTrapWord(norm, vocabWordSet)) {
        seen.add(norm);
        result.push({
          word: tok.raw.toLowerCase(),
          syllables: roughSyllabify(tok.raw.toLowerCase()),
          meaning: vocabMeaningMap.get(norm),
        });
      }
    }
  }

  return result;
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

/**
 * Insert visual rhythm chunk markers (` / `) into an English sentence while
 * keeping `**bold**` spans balanced and never breaking short phrases awkwardly.
 */
export function addChunkMarkers(sentenceWithBold: string): string {
  // Split at major clause punctuation (comma/semicolon followed by space, outside numbers)
  let out = sentenceWithBold.replace(/([,;])(\*\*)?(\s+)/g, '$1$2 / ');

  // Also add rhythm cues before major subordinating/relative connectors when preceded by 3+ words
  const connectors =
    /\s+(?=(?:\*\*)?(?:which|who|where|while|whereas|although|though|because|since|unless|until|when|that\s+(?:the|a|an|more|many|people|students|our|we|it|they)|so\s+that|in\s+order\s+to|compared\s+with|rather\s+than|instead\s+of|such\s+as|due\s+to|as\s+a\s+result)\b)/gi;

  out = out.replace(connectors, (match, offset, full) => {
    const before = full.slice(0, offset);
    const lastSlash = before.lastIndexOf(' / ');
    const recent = stripBold(before.slice(lastSlash >= 0 ? lastSlash + 3 : 0)).trim();
    const recentWords = recent ? recent.split(/\s+/).length : 0;
    return recentWords >= 4 ? ' / ' : match;
  });

  // Clean duplicate slashes or leading/trailing slashes
  return out
    .replace(/\s*\/\s*\/\s*/g, ' / ')
    .replace(/^\s*\/\s*|\s*\/\s*$/g, '');
}

/** Extract all bolded functional phrases from a paragraph */
export function extractFunctionalPhrases(text: string): string[] {
  return parseBoldSegments(text)
    .filter((s) => s.isFunctional)
    .map((s) => s.text.trim())
    .filter(Boolean);
}

/** Tokenize text (preserving bold functional metadata) into words & punctuation */
export function tokenizeText(text: string, vocabSet?: Set<string>): WordToken[] {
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
        isTrap: isWord ? isSpellingTrapWord(part, vocabSet) : false,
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
  const protectedStr = enWithBold
    .replace(/\b(Mr|Mrs|Ms|Dr|Prof|Jr|Sr|vs|etc|e\.g|i\.e|U\.S|U\.K|No)\./g, '$1<DOT>')
    .replace(/(\d)\.(\d)/g, '$1<DOT>$2');

  const rawParts = protectedStr
    .split(/(?<=[.!?]["”']?(?:\*\*)?)\s+(?=[A-Z*"“'])/)
    .map((s) => s.replace(/<DOT>/g, '.').trim())
    .filter(Boolean);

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
