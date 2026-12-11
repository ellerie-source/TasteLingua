import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client with telemetry header
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

/**
 * Fallback questions if AI key is missing or service temporarily unavailable
 */
const fallbackQuestions = [
  {
    id: 'q-fb-crispy',
    scenario: 'A snack shop serves freshly fried potato chips.',
    targetWord: 'crispy',
    question: 'Fresh potato chips make a loud crunch when you bite them. They are very ______.',
    options: [
      { text: 'crispy', isCorrect: true, explanation: '【正確】crispy 表示外皮酥脆、咬下去會發出清脆的「喀嚓」聲響。' },
      { text: 'soft', isCorrect: false, explanation: '【錯誤】soft 是「柔軟的」，不符合清脆的口感。' },
      { text: 'sweet', isCorrect: false, explanation: '【錯誤】sweet 是「甜的」，形容糖分味道而非酥脆口感。' },
      { text: 'cold', isCorrect: false, explanation: '【錯誤】cold 是「冰冷的」，形容溫度而非口感。' }
    ],
    hint: '聯想咬下洋芋片時發出的清脆喀嚓聲（酥脆感）。',
    culturalNote: 'Crispy 食物因具有令人愉悅的清脆咀嚼聲，在全球深受喜愛。'
  },
  {
    id: 'q-fb-juicy',
    scenario: 'A student enjoys a fresh slice of watermelon on a hot day.',
    targetWord: 'juicy',
    question: 'This fresh watermelon is full of water and sweet liquid. It is very ______.',
    options: [
      { text: 'juicy', isCorrect: true, explanation: '【正確】juicy 表示鮮嫩多汁，富含豐富的水分或肉汁。' },
      { text: 'dry', isCorrect: false, explanation: '【錯誤】dry 是「乾燥乾癟的」，與多汁相反。' },
      { text: 'hard', isCorrect: false, explanation: '【錯誤】hard 是「堅硬的」，不易咬嚼。' },
      { text: 'salty', isCorrect: false, explanation: '【錯誤】salty 是「鹹的」，來自食用鹽的味道。' }
    ],
    hint: '想想充滿水分或肉汁的美味西瓜或牛排（多汁的）。',
    culturalNote: 'Juicy 的水果在炎炎夏日中既消暑又解渴。'
  },
  {
    id: 'q-fb-oily',
    scenario: 'The chef checks the fried french fries in the kitchen.',
    targetWord: 'oily',
    question: 'These french fries were cooked in too much grease and fat. They feel ______.',
    options: [
      { text: 'oily', isCorrect: true, explanation: '【正確】oily 表示油膩的，含有或吸附了過多油脂。' },
      { text: 'fresh', isCorrect: false, explanation: '【錯誤】fresh 是「新鮮清爽的」。' },
      { text: 'sweet', isCorrect: false, explanation: '【錯誤】sweet 是「甜的」，形容糖果甜味。' },
      { text: 'crispy', isCorrect: false, explanation: '【錯誤】吸附過多油脂的薯條會變軟爛，而非香脆（crispy）。' }
    ],
    hint: '與烹飪時過多的油或脂肪有關（油膩的）。',
    culturalNote: '掌握精準的油炸油溫，能防止食物吸收過多油分而變得 oily。'
  },
  {
    id: 'q-fb-sour',
    scenario: 'A diner drinks fresh green lime water.',
    targetWord: 'sour',
    question: 'Biting into a fresh yellow lemon tastes sharp and ______.',
    options: [
      { text: 'sour', isCorrect: true, explanation: '【正確】sour 表示酸味，如檸檬、萊姆或醋的酸爽滋味。' },
      { text: 'sweet', isCorrect: false, explanation: '【錯誤】sweet 是「甜的」，與酸味相反。' },
      { text: 'salty', isCorrect: false, explanation: '【錯誤】salty 是「鹹的」。' },
      { text: 'oily', isCorrect: false, explanation: '【錯誤】oily 是「油膩的」。' }
    ],
    hint: '聯想大口咬下一片新鮮黃檸檬時的酸爽滋味。',
    culturalNote: '帶有酸味（sour）的檸檬汁常用於飲品與海鮮，能瞬間提神解膩。'
  }
];

/**
 * POST /api/ai/quiz-generate
 * Dynamically generates situational formative assessment questions based on selected vocabulary and dishes
 */
app.post('/api/ai/quiz-generate', async (req: Request, res: Response) => {
  try {
    const { targetWords, count = 3 } = req.body;
    const requestedWords = Array.isArray(targetWords) && targetWords.length > 0 ? targetWords : ['oily', 'crispy', 'juicy', 'sweet', 'sour', 'salty', 'bitter', 'spicy'];

    if (!ai) {
      const filtered = fallbackQuestions.slice(0, Math.min(count, fallbackQuestions.length));
      return res.json({ questions: filtered, source: 'curated' });
    }

    const prompt = `Generate ${count} very simple, short English multiple-choice questions for Grade 10 students.
Target vocabulary: ${requestedWords.join(', ')}.
STRICT RULES:
1. The scenario and question must each be ONE short and simple English sentence (under 12 words, easy to understand).
2. The options must be simple English words.
3. ALL EXPLANATIONS MUST BE IN TRADITIONAL CHINESE (繁體中文解釋) so students easily understand the reason for each option.
   - Format: "【正確】crispy 表示酥脆、咬下有喀嚓聲" or "【錯誤】soft 表示柔軟，並非酥脆"
4. Test words: ${requestedWords.join(', ')}.
5. Each question has 4 simple options (1 correct, 3 distractors).
6. Provide hint in Traditional Chinese (繁體中文提示).
7. Provide culturalNote in Traditional Chinese (繁體中文美食小知識).`;

    const generatePromise = ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  scenario: { type: Type.STRING },
                  targetWord: { type: Type.STRING },
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        text: { type: Type.STRING },
                        isCorrect: { type: Type.BOOLEAN },
                        explanation: { type: Type.STRING }
                      },
                      required: ['text', 'isCorrect', 'explanation']
                    }
                  },
                  hint: { type: Type.STRING },
                  culturalNote: { type: Type.STRING }
                },
                required: ['scenario', 'targetWord', 'question', 'options', 'hint', 'culturalNote']
              }
            }
          },
          required: ['questions']
        }
      }
    });

    // Enforce 3.5 second timeout so user never waits
    const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 3500));
    const response: any = await Promise.race([generatePromise, timeoutPromise]);

    const parsed = JSON.parse(response.text || '{}');
    if (parsed.questions && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
      return res.json({ questions: parsed.questions, source: 'ai' });
    }

    return res.json({ questions: fallbackQuestions.slice(0, count), source: 'fallback' });
  } catch (error: any) {
    return res.json({
      questions: fallbackQuestions.slice(0, 3),
      source: 'fallback'
    });
  }
});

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

const COMMON_TYPO_MAP: Record<string, string> = {
  // Lesson sensory words typos
  crisy: 'crispy',
  crispi: 'crispy',
  crispey: 'crispy',
  crisp: 'crispy',
  cripsy: 'crispy',
  jucy: 'juicy',
  juciy: 'juicy',
  jusy: 'juicy',
  juiccy: 'juicy',
  oiley: 'oily',
  oliy: 'oily',
  oilly: 'oily',
  swet: 'sweet',
  sweat: 'sweet',
  sweeet: 'sweet',
  saour: 'sour',
  soor: 'sour',
  suor: 'sour',
  slaty: 'salty',
  saltty: 'salty',
  satly: 'salty',
  biter: 'bitter',
  bittr: 'bitter',
  bittre: 'bitter',
  spicey: 'spicy',
  spcy: 'spicy',
  spisy: 'spicy',
  // Common ESL food review typos
  delicous: 'delicious',
  delisious: 'delicious',
  delecious: 'delicious',
  deliciuos: 'delicious',
  tasy: 'tasty',
  tastey: 'tasty',
  chiken: 'chicken',
  chikn: 'chicken',
  piza: 'pizza',
  pizzza: 'pizza',
  buger: 'burger',
  burgur: 'burger',
  burgr: 'burger',
  chocalate: 'chocolate',
  choclate: 'chocolate',
  ramn: 'ramen',
  lemmon: 'lemon',
  lemonad: 'lemonade',
  lemonde: 'lemonade',
  croisant: 'croissant',
  crosant: 'croissant',
  verry: 'very',
  relly: 'really',
  realy: 'really',
  gud: 'good',
  goood: 'good',
  grate: 'great',
  graet: 'great',
  fesh: 'fresh',
  fresch: 'fresh',
  tendre: 'tender',
  tendar: 'tender',
  flaver: 'flavor',
  flavr: 'flavor',
  textur: 'texture',
  becuase: 'because',
  becaus: 'because',
  litle: 'little',
  litlle: 'little',
  slighly: 'slightly',
  tast: 'taste',
  tasts: 'tastes',
  smels: 'smells',
  lokks: 'looks',
  felts: 'feels',
  thiss: 'this',
  theese: 'these',
  taht: 'that',
  teh: 'the',
};

const KNOWN_ENGLISH_WORDS = [
  'crispy', 'juicy', 'oily', 'sweet', 'sour', 'salty', 'bitter', 'spicy',
  'delicious', 'tasty', 'taste', 'tastes', 'tasting', 'flavor', 'flavors', 'texture', 'fresh', 'tender',
  'chicken', 'pork', 'knuckle', 'beef', 'fish', 'shrimp', 'duck', 'lamb', 'tofu', 'egg', 'eggs',
  'burger', 'pizza', 'sushi', 'ramen', 'lemonade', 'lemon', 'chocolate', 'cake', 'croissant',
  'tacos', 'taco', 'noodles', 'rice', 'soup', 'broth', 'sauce', 'cheese', 'bread', 'toast', 'fries',
  'fried', 'korean', 'german', 'thai', 'japanese', 'italian', 'mexican', 'taiwanese', 'roasted',
  'grilled', 'baked', 'steamed', 'braised', 'boiled', 'smoked', 'stuffed',
  'really', 'very', 'quite', 'pretty', 'super', 'extra', 'truly', 'always', 'never', 'actually',
  'good', 'great', 'nice', 'yummy', 'amazing', 'awesome', 'wonderful', 'fantastic', 'exquisite',
  'bad', 'awful', 'terrible', 'plain', 'heavy', 'light', 'thick', 'thin', 'smooth', 'crunchy',
  'creamy', 'savory', 'tangy', 'chewy', 'flaky', 'greasy', 'hot', 'warm', 'cold', 'cool', 'soft',
  'hard', 'rich', 'mild', 'bold', 'strong', 'full', 'less', 'more', 'most', 'many', 'much', 'lots',
  'some', 'little', 'too', 'not', 'only', 'just', 'even', 'still', 'also', 'well', 'best', 'better',
  'and', 'but', 'with', 'without', 'from', 'into', 'onto', 'over', 'under', 'for', 'than', 'then',
  'inside', 'outside', 'skin', 'meat', 'crust', 'coating', 'center', 'edge', 'edges', 'aftertaste',
  'water', 'juice', 'sugar', 'salt', 'fire', 'mouth', 'palate', 'bite', 'bites', 'first', 'every',
  'food', 'dish', 'meal', 'bowl', 'plate', 'cup', 'glass', 'time', 'part', 'side',
  'because', 'when', 'while', 'where', 'what', 'which', 'how', 'why',
  'smells', 'smell', 'looks', 'look', 'feels', 'feel', 'feeling', 'seems', 'seem',
  'makes', 'make', 'made', 'gives', 'give', 'gets', 'get', 'goes', 'comes', 'pairs', 'balances',
  'has', 'have', 'had', 'are', 'was', 'were', 'been', 'being', 'enjoy', 'love', 'like', 'hate',
  'eat', 'eating', 'drink', 'drinking', 'try', 'trying', 'this', 'that', 'these', 'those',
  'they', 'them', 'their', 'your', 'mine', 'ours', 'here', 'there', 'today', 'the',
];

const FUZZY_TARGET_CANDIDATES = [
  'crispy', 'juicy', 'oily', 'sweet', 'sour', 'salty', 'bitter', 'spicy',
  'delicious', 'tasty', 'flavor', 'texture', 'chicken', 'chocolate', 'lemonade', 'croissant',
];

function detectAndFixSpelling(sentence: string, targetWords: string[]) {
  const knownSet = new Set([...KNOWN_ENGLISH_WORDS, ...targetWords.map((w) => w.toLowerCase())]);
  const fuzzySet = new Set([...FUZZY_TARGET_CANDIDATES, ...targetWords.map((w) => w.toLowerCase())]);
  const corrections: Array<{ wrong: string; correct: string }> = [];

  const fixedText = sentence.replace(/\b([A-Za-z]+)\b/g, (token) => {
    const lower = token.toLowerCase();
    if (knownSet.has(lower) || lower.length <= 3) {
      return token;
    }

    let match = COMMON_TYPO_MAP[lower];
    if (!match && lower.length >= 4) {
      let bestDist = Infinity;
      for (const candidate of fuzzySet) {
        if (Math.abs(candidate.length - lower.length) > 2) continue;
        const dist = levenshtein(lower, candidate);
        const minLen = Math.min(candidate.length, lower.length);
        const maxAllowed = minLen >= 6 ? 2 : 1;
        if (dist <= maxAllowed && dist < bestDist) {
          bestDist = dist;
          match = candidate;
        }
      }
    }

    if (match && match !== lower) {
      if (!corrections.some((c) => c.wrong.toLowerCase() === lower)) {
        corrections.push({ wrong: token, correct: match });
      }
      // Preserve initial capitalization if original token was capitalized
      if (token.charAt(0) === token.charAt(0).toUpperCase()) {
        return match.charAt(0).toUpperCase() + match.slice(1);
      }
      return match;
    }

    return token;
  });

  return { fixedText, corrections };
}

function assessIdiomaticCefr(
  rawTrimmed: string,
  fixedText: string,
  corrections: { wrong: string; correct: string }[],
  detectedAfterFix: string[]
): { cefrLevel: 'A1' | 'A2' | 'B1' | 'B2'; cefrReasonZh: string; chinglishHints: string[] } {
  const lower = fixedText.toLowerCase();
  const wordCount = fixedText.split(/\s+/).filter(Boolean).length;

  // Detect literal translations / Chinglish / unnatural collocations
  const chinglishRules: { pattern: RegExp; hint: string }[] = [
    { pattern: /\b(very\s+)?good\s+to\s+eat\b|\beat\s+(very\s+)?good\b/, hint: '「good to eat」較像直譯，道地說法可用 delicious 或 tasty' },
    { pattern: /\b(lots\s+of|many|much|full\s+of)\s+water\b/, hint: '「lots of water」是直譯，形容多汁道地說法是 juicy' },
    { pattern: /\b(is|are)\s+taste\b|\btaste\s+is\b/, hint: '「is taste / taste is」語順不自然，直接用動詞 tastes（吃起來）更道地' },
    { pattern: /\bmore\s+(crispy|juicy|spicy|sweet|sour|salty|bitter|oily)\b/, hint: '「more + 單字」在部分短形容詞不自然，可用 crispier 或 so / really + 形容詞' },
    { pattern: /\b(crispy|juicy|oily)\s+taste\b/, hint: '「crispy/juicy taste」搭配不自然，外皮口感可用 crispy skin 或 tastes crispy' },
    { pattern: /\bfire\s+in\s+(my|the)\s+mouth\b|\blike\s+eating\s+sugar\b/, hint: '屬於中文直譯比喻，英文美食評論通常用 super spicy 或 overly sweet' },
    { pattern: /\bvery\s+very\b/, hint: '「very very」偏口語重複，想強調程度可用 really、super 或 quite' },
  ];

  const matchedChinglish = chinglishRules.filter((r) => r.pattern.test(lower));
  const chinglishHints = matchedChinglish.map((c) => c.hint);

  const hasVerb = /\b(is|are|was|were|tastes?|smells?|looks?|feels?|has|have|had|gives?|gets?|makes?|comes?|goes?)\b/.test(lower);

  // Detect natural sensory verbs & authentic culinary collocations (simple words used idiomatically!)
  const sensoryVerbMatches = lower.match(/\b(tastes?|smells?|looks?|feels?)\b/g) || [];
  const collocationPatterns: { pattern: RegExp; label: string }[] = [
    { pattern: /\b(crispy\s+(skin|crust|outside|coating|edge|edges)|golden\s+and\s+crispy|extra\s+crispy)\b/, label: 'crispy skin/outside' },
    { pattern: /\b(tender\s+and\s+juicy|soft\s+and\s+juicy|juicy\s+(inside|meat|center|bite))\b/, label: 'tender and juicy' },
    { pattern: /\b(not\s+too\s+oily|not\s+oily|without\s+(feeling|being)\s+oily|a\s+(little|bit)\s+oily)\b/, label: 'not too oily' },
    { pattern: /\b(a\s+(little|bit)\s+salty|lightly\s+salted|just\s+salty\s+enough)\b/, label: 'a little salty' },
    { pattern: /\b(slightly\s+bitter|a\s+(little|bit)\s+bitter|bitter\s+aftertaste)\b/, label: 'slightly bitter' },
    { pattern: /\b(sweet\s+and\s+sour|sweet\s+and\s+spicy|hot\s+and\s+spicy|fresh\s+and\s+sour|tangy\s+and\s+sour)\b/, label: '風味平衡搭配' },
    { pattern: /\b(on\s+the\s+outside|on\s+the\s+inside|in\s+every\s+bite|with\s+every\s+bite|first\s+bite)\b/, label: '層次與每一口描述' },
    { pattern: /\b(rich\s+flavor|full\s+of\s+flavor|well[- ]seasoned|pairs?\s+well\s+with|goes\s+well\s+with|just\s+right)\b/, label: '地道餐飲搭配' },
  ];

  const matchedCollocations = collocationPatterns
    .filter((c) => c.pattern.test(lower))
    .map((c) => c.label);

  const naturalSignals: string[] = [];
  if (sensoryVerbMatches.length > 0) {
    naturalSignals.push(`感官動詞 ${sensoryVerbMatches[0]}`);
  }
  for (const label of matchedCollocations) {
    if (!naturalSignals.includes(label)) naturalSignals.push(label);
  }

  // Case 1: Spelling errors, missing verb, fragment, or Chinglish literal phrasing -> A1
  if (corrections.length > 0) {
    return {
      cefrLevel: 'A1',
      cefrReasonZh: `句子中有拼字錯誤，影響整體表達流暢度與道地感；先將拼字改正確，就能更自然地傳達風味。`,
      chinglishHints,
    };
  }

  if (chinglishHints.length > 0) {
    return {
      cefrLevel: 'A1',
      cefrReasonZh: `雖然能看懂意思，但用字偏直譯或不道地（${chinglishHints[0]}）。CEFR 重視的是語感是否自然，不靠難字也能提升等級。`,
      chinglishHints,
    };
  }

  if (!hasVerb || wordCount < 4 || detectedAfterFix.length === 0) {
    return {
      cefrLevel: 'A1',
      cefrReasonZh: `目前句子結構偏簡短或不完整（缺少完整動詞或核心風味描述），還未形成自然的美食評論語句。`,
      chinglishHints,
    };
  }

  // Case 2: Multiple natural idiomatic cues (sensory verb + culinary collocation / texture balance) -> B2
  if (naturalSignals.length >= 2 && wordCount >= 7) {
    return {
      cefrLevel: 'B2',
      cefrReasonZh: `用字非常道地自然！你運用了「${naturalSignals.slice(0, 2).join('、')}」等母語者常用的美食表達，不用艱深單字就能寫出有畫面感的道地食評。`,
      chinglishHints,
    };
  }

  // Case 3: At least 1 natural sensory verb or authentic food collocation -> B1
  if (naturalSignals.length >= 1) {
    return {
      cefrLevel: 'B1',
      cefrReasonZh: `用字相當道地自然，懂得使用「${naturalSignals[0]}」來形容食物，雖然都是簡單單字，但搭配起來很符合英文食評的語感！`,
      chinglishHints,
    };
  }

  // Case 4: Grammatically fine textbook phrasing (e.g. "The chicken is crispy.") -> A2
  return {
    cefrLevel: 'A2',
    cefrReasonZh: `文法正確且意思清楚，但屬於較基礎的教科書直述句（如 is + 形容詞）；試著改用 tastes 等感官動詞或「crispy skin」「not too oily」這類道地搭配，等級就會明顯提升！`,
    chinglishHints,
  };
}

function getInstantCritiqueEvaluation(dishName: string, studentSentence: string, targetWords: string[] = []) {
  const rawTrimmed = studentSentence.trim();
  const { fixedText, corrections } = detectAndFixSpelling(rawTrimmed, targetWords);

  const rawLowerWords = new Set((rawTrimmed.toLowerCase().match(/\b[a-z]+\b/g) || []));
  const detectedExactWords = targetWords.filter((w) => rawLowerWords.has(w.toLowerCase()));
  const fixedLowerWords = new Set((fixedText.toLowerCase().match(/\b[a-z]+\b/g) || []));
  const detectedAfterFix = targetWords.filter((w) => fixedLowerWords.has(w.toLowerCase()));

  const wordCount = rawTrimmed.split(/\s+/).filter(Boolean).length;

  let cleaned = fixedText.trim();
  let hasPunctuationOrCaseFix = false;

  if (cleaned.length > 0) {
    if (cleaned.charAt(0) !== cleaned.charAt(0).toUpperCase()) {
      hasPunctuationOrCaseFix = true;
      cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    }
    if (!/[.!?]$/.test(cleaned)) {
      hasPunctuationOrCaseFix = true;
      cleaned += '.';
    }
  }

  const misspelledTargetWords = corrections.filter((c) =>
    targetWords.some((t) => t.toLowerCase() === c.correct.toLowerCase())
  );
  const passed = detectedExactWords.length >= 1;

  const { cefrLevel, cefrReasonZh, chinglishHints } = assessIdiomaticCefr(
    rawTrimmed,
    fixedText,
    corrections,
    detectedAfterFix
  );

  let grade: 'A' | 'B' | 'C' | 'D' = 'B';
  let gradeReasonZh = '';
  let errorAnalysisZh = '';

  if (detectedExactWords.length >= 1 && chinglishHints.length > 0 && corrections.length === 0) {
    grade = 'C';
    gradeReasonZh = `有使用本課單字「${detectedExactWords[0]}」，但部分用字偏直譯或不道地，因此給 C 等級。`;
    errorAnalysisZh = `偵測到不道地的直譯表達：${chinglishHints.join('；')}。`;
  } else if (detectedExactWords.length >= 2 && wordCount >= 7 && corrections.length === 0) {
    grade = 'A';
    gradeReasonZh = `精準運用「${detectedExactWords.join('、')}」等本課單字，拼字正確且用字道地流暢。`;
    errorAnalysisZh = hasPunctuationOrCaseFix
      ? `沒有拼字錯誤，僅提醒句首大寫或句尾標點符號。`
      : `拼字、文法與用字搭配皆自然無誤！`;
  } else if (detectedExactWords.length >= 1 && corrections.length === 0 && wordCount >= 5) {
    grade = 'B';
    gradeReasonZh = `正確使用本課單字「${detectedExactWords[0]}」，句意清楚自然。`;
    errorAnalysisZh = hasPunctuationOrCaseFix
      ? `單字拼寫正確，僅少許句首大寫或句尾標點已協助補齊。`
      : `拼字與基本文法皆無失誤！`;
  } else if (detectedExactWords.length >= 1 && corrections.length > 0) {
    grade = 'C';
    const typoList = corrections.map((c) => `${c.wrong} → ${c.correct}`).join('、');
    gradeReasonZh = `有正確使用本課單字「${detectedExactWords[0]}」，但句子中有其他單字拼錯，因此給 C 等級。`;
    errorAnalysisZh = `偵測到拼錯字：${typoList}。請參考下方正確拼字版本修正！`;
  } else if (misspelledTargetWords.length > 0) {
    grade = 'C';
    const typoList = corrections.map((c) => `${c.wrong} → ${c.correct}`).join('、');
    gradeReasonZh = `你嘗試寫出本課單字，但拼寫錯誤（${typoList}），需拼對才能過關。`;
    errorAnalysisZh = `拼字錯誤：${typoList}。正確版本已整理在下方，改對後再送出一次就能通過！`;
  } else if (detectedExactWords.length >= 1) {
    grade = 'C';
    gradeReasonZh = `有使用本課單字「${detectedExactWords[0]}」，但句子過短（少於 5 字），敘述不夠完整。`;
    errorAnalysisZh = hasPunctuationOrCaseFix
      ? `提醒補齊主詞、動詞與標點，讓句子成為完整的一句話。`
      : `基本拼字沒問題，建議加上食物名稱或形容細節讓句子更完整。`;
  } else {
    grade = 'D';
    gradeReasonZh = `尚未使用任何本課核心感官單字（如 crispy、juicy、sweet、spicy 等），無法通過本關。`;
    errorAnalysisZh = corrections.length > 0
      ? `句子中有拼字錯誤（${corrections.map((c) => `${c.wrong} → ${c.correct}`).join('、')}），且缺少本課必學感官單字。`
      : `請至少加入 1 個本課單字（crispy, juicy, oily, sweet, sour, salty, bitter, spicy）來描述料理。`;
  }
  const positiveWords = detectedAfterFix.filter(
    (w) => !(w === 'oily' && /\bnot\s+(too\s+)?oily\b/i.test(fixedText))
  );
  const primaryWord = positiveWords[0] || detectedAfterFix[0] || detectedExactWords[0] || 'delicious';
  const shortDishEn = (dishName.match(/\(([^)]+)\)/)?.[1] || dishName || 'dish').trim();

  const writingSuggestionZh =
    detectedAfterFix.length >= 2
      ? `已經很棒了！如果想更道地，可以把「is」換成感官動詞「tastes」（吃起來）或「feels」（口感摸起來），並說明是外皮還是內餡的口感。`
      : `建議可以多搭配一個不同維度的單字（例如口感＋味道：crispy and juicy 或 sweet and sour），並用「It tastes ... and ...」或「The ... has a ... texture」讓描述更生動！`;

  const betterSentenceEn =
    positiveWords.length >= 2
      ? /\bnot\s+(too\s+)?oily\b/i.test(fixedText)
        ? `The ${shortDishEn} tastes ${positiveWords[0]} and ${positiveWords[1]} without feeling oily!`
        : `The ${shortDishEn} tastes really ${positiveWords[0]} and ${positiveWords[1]}!`
      : `The ${shortDishEn} tastes really ${primaryWord} and delicious!`;

  const feedbackZh = `已完成【${dishName || '料理'}】品評分析。`;
  const chefPraise =
    grade === 'A' ? '表現優秀' : grade === 'B' ? '順利達標' : passed ? '達標（建議修訂）' : '請修正後再試';

  return {
    passed,
    grade,
    gradeReasonZh,
    errorAnalysisZh,
    cefrLevel,
    cefrReasonZh,
    detectedSensoryWords: detectedExactWords,
    spellingCorrections: corrections,
    feedbackZh,
    grammarCorrection: cleaned,
    writingSuggestionZh,
    betterSentenceEn,
    improvedSentence: betterSentenceEn,
    chefPraise,
  };
}

/**
 * POST /api/ai/critique-evaluate
 * Evaluates student's written food review sentence, catches misspellings, provides corrected version and writing tips
 */
app.post('/api/ai/critique-evaluate', async (req: Request, res: Response) => {
  try {
    const { dishName, studentSentence, targetWords = ['oily', 'crispy', 'juicy', 'sweet', 'sour', 'salty', 'bitter', 'spicy'] } = req.body;

    if (!studentSentence || typeof studentSentence !== 'string' || studentSentence.trim().length === 0) {
      return res.status(400).json({ error: 'Sentence is required' });
    }

    const fallbackEval = getInstantCritiqueEvaluation(dishName, studentSentence, targetWords);

    if (!ai) {
      return res.json(fallbackEval);
    }

    // Call Gemini with 5000ms timeout so real AI spellchecking & tailored writing advice complete cleanly
    const geminiCall = async () => {
      const prompt = `You are a supportive English teacher evaluating a 10th-grade ESL student's food review sentence for the dish "${dishName || 'food'}".
Student sentence: "${studentSentence}"
Required lesson target words (at least 1 must be spelled correctly to pass): ${(targetWords as string[]).join(', ')}.

CRITICAL EVALUATION RULES:
1. Check EVERY English word for spelling mistakes (including misspelled lesson words like "crisy" -> "crispy", "jusy" -> "juicy", "sweat" -> "sweet", and general words like "delicous" -> "delicious", "chiken" -> "chicken", "tasy" -> "tasty").
2. Put all misspelled words in "spellingCorrections" as { "wrong": "...", "correct": "..." }.
3. "passed" MUST be true ONLY if the student used at least 1 correctly spelled target word from [${(targetWords as string[]).join(', ')}]. If they misspelled the target word or used none, set "passed": false.
4. Assign a letter grade "A", "B", "C", or "D" (NO 0-100 score):
   - A: Great sentence, >= 1-2 target words used naturally, zero spelling/grammar mistakes.
   - B: Clear sentence with >= 1 target word, very minor or no mistakes.
   - C: Used a target word (or attempted with misspelling) or has noticeable spelling/grammar issues or is too short.
   - D: Missing target word or major errors making meaning unclear.
5. "gradeReasonZh": 1-2 clear Traditional Chinese sentences explaining WHY this grade was given.
6. "errorAnalysisZh": 1-2 clear Traditional Chinese sentences explaining EVERY spelling mistake, grammar error, or unnatural literal translation (and why it's wrong). If zero errors, clearly say 拼字與文法皆無失誤.
7. "grammarCorrection": The student's exact sentence corrected for ALL spelling errors, capitalization, and punctuation (keep their original structure, just fixed!).
8. "writingSuggestionZh": 1-2 practical Traditional Chinese tips on HOW to write this sentence better (e.g. pairing texture + flavor, using "tastes", adding specific details about the dish).
9. "betterSentenceEn": One natural, student-friendly A2-B1 upgraded English sentence for "${dishName || 'this dish'}" demonstrating how to write it better.
10. "cefrLevel": STRICTLY return one of "A1", "A2", "B1", "B2", or "C1". IMPORTANT: Judge CEFR based on HOW NATURAL AND IDIOMATIC (用字是否道地、搭配是否自然、語順是否像母語者) the student's phrasing is — NOT simply whether they used rare/advanced vocabulary or long sentences!
   - A1: Spelling mistakes, broken grammar, incomplete fragment, or awkward Chinglish / literal translation (e.g., "good to eat", "lots of water", "crispy taste", "is taste", "more crispy"), even if they insert an advanced word awkwardly.
   - A2: Grammatically correct textbook sentence using basic patterns (e.g., "The chicken is crispy.") — clear meaning, but stiff/literal without natural sensory verbs or culinary collocations.
   - B1: Natural, idiomatic food-review phrasing using sensory verbs ("tastes", "smells", "feels") or authentic everyday collocations ("crispy skin", "tender and juicy", "not too oily", "a little salty", "sweet and sour"). Simple everyday words used idiomatically MUST earn B1!
   - B2: Highly natural and expressive native-like phrasing with effortless texture/flavor contrast (e.g., "crispy on the outside and juicy inside", "balances sweet and sour without feeling oily").
   - C1: Effortlessly vivid, publication-grade culinary phrasing with impeccable natural nuance.
11. "cefrReasonZh": 1-2 clear Traditional Chinese sentences explaining WHY this CEFR level was assigned based on idiomaticity and natural collocations (explicitly noting which natural expressions or Chinglish/stiff phrasing determined the level, NOT word difficulty).
12. "detectedSensoryWords": array of correctly spelled lesson target words found.
13. "feedbackZh": short encouraging remark in Traditional Chinese.
14. "chefPraise": 2-4 Chinese character status title (e.g., 表現優秀, 順利達標, 拼字需修正, 請補上單字).`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          maxOutputTokens: 650,
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              passed: { type: Type.BOOLEAN },
              grade: { type: Type.STRING },
              gradeReasonZh: { type: Type.STRING },
              errorAnalysisZh: { type: Type.STRING },
              cefrLevel: { type: Type.STRING },
              cefrReasonZh: { type: Type.STRING },
              detectedSensoryWords: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              spellingCorrections: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    wrong: { type: Type.STRING },
                    correct: { type: Type.STRING }
                  },
                  required: ['wrong', 'correct']
                }
              },
              feedbackZh: { type: Type.STRING },
              grammarCorrection: { type: Type.STRING },
              writingSuggestionZh: { type: Type.STRING },
              betterSentenceEn: { type: Type.STRING },
              chefPraise: { type: Type.STRING }
            },
            required: [
              'passed',
              'grade',
              'gradeReasonZh',
              'errorAnalysisZh',
              'cefrLevel',
              'cefrReasonZh',
              'detectedSensoryWords',
              'spellingCorrections',
              'feedbackZh',
              'grammarCorrection',
              'writingSuggestionZh',
              'betterSentenceEn',
              'chefPraise'
            ]
          }
        }
      });

      const parsed = JSON.parse(response.text || '{}');
      if (parsed.grade && parsed.gradeReasonZh && parsed.errorAnalysisZh && parsed.grammarCorrection) {
        // Ensure local spelling catches aren't missed and passed strictly enforces exact target word usage
        const mergedCorrections = Array.isArray(parsed.spellingCorrections) ? [...parsed.spellingCorrections] : [];
        for (const localFix of fallbackEval.spellingCorrections) {
          if (!mergedCorrections.some((c: any) => c.wrong?.toLowerCase() === localFix.wrong.toLowerCase())) {
            mergedCorrections.push(localFix);
          }
        }
        const validCefr = ['A1', 'A2', 'B1', 'B2', 'C1'].includes(parsed.cefrLevel)
          ? parsed.cefrLevel
          : fallbackEval.cefrLevel;
        return {
          ...parsed,
          passed: fallbackEval.passed && parsed.passed !== false,
          cefrLevel: validCefr,
          cefrReasonZh: parsed.cefrReasonZh || fallbackEval.cefrReasonZh,
          detectedSensoryWords:
            Array.isArray(parsed.detectedSensoryWords) && parsed.detectedSensoryWords.length > 0
              ? parsed.detectedSensoryWords
              : fallbackEval.detectedSensoryWords,
          spellingCorrections: mergedCorrections,
          improvedSentence: parsed.betterSentenceEn || fallbackEval.betterSentenceEn,
        };
      }
      throw new Error('Incomplete JSON');
    };

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('AI generation timeout')), 5000)
    );

    try {
      const result = await Promise.race([geminiCall(), timeoutPromise]);
      return res.json(result);
    } catch {
      return res.json(fallbackEval);
    }
  } catch (error: any) {
    console.error('Critique evaluation error:', error?.message);
    return res.json(getInstantCritiqueEvaluation(req.body?.dishName, req.body?.studentSentence || '', req.body?.targetWords || []));
  }
});

/**
 * POST /api/ai/dish-deepdive
 * Deep-dive into culinary culture, table talk dialog, and pronunciation notes
 */
app.post('/api/ai/dish-deepdive', async (req: Request, res: Response) => {
  const { dishName, mainDescriptor } = req.body || {};
  try {
    if (!ai) {
      return res.json({
        origin: 'International Gastronomy Heritage',
        pairingTip: 'Pairs wonderfully with sparkling water or lightly infused herbal tea.',
        dialogue: {
          server: `Welcome! May I recommend our chef's special, which features a remarkably ${mainDescriptor || 'flavorful'} finish?`,
          guest: 'That sounds delightful! How is the texture prepared?',
          serverReply: 'It is slow-crafted to ensure every bite delivers depth of flavor and an exquisite mouthfeel.'
        },
        culturalFunFact: 'In classical culinary philosophy, texture (mouthfeel) accounts for nearly 40% of our perception of deliciousness.'
      });
    }

    const prompt = `Provide culinary enrichment notes for Grade 10 hospitality students about the dish "${dishName}" with focus descriptor "${mainDescriptor}".
Output JSON:
- origin: country/region background (Traditional Chinese)
- pairingTip: beverage/side pairing in bilingual English and Traditional Chinese
- dialogue: 3-turn restaurant conversation between Server and Guest demonstrating how to introduce this dish in English
- culturalFunFact: an intriguing food history fact in Traditional Chinese`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            origin: { type: Type.STRING },
            pairingTip: { type: Type.STRING },
            dialogue: {
              type: Type.OBJECT,
              properties: {
                server: { type: Type.STRING },
                guest: { type: Type.STRING },
                serverReply: { type: Type.STRING }
              },
              required: ['server', 'guest', 'serverReply']
            },
            culturalFunFact: { type: Type.STRING }
          },
          required: ['origin', 'pairingTip', 'dialogue', 'culturalFunFact']
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    return res.json(data);
  } catch (error: any) {
    return res.json({
      origin: '經典世界代表料理',
      pairingTip: '適合佐以清爽氣泡飲或淡雅花草茶，能中和濃郁滋味。',
      dialogue: {
        server: `Welcome! Today our special highlights a remarkably ${mainDescriptor || 'aromatic'} aroma.`,
        guest: 'That sounds wonderful. What gives it this signature flavor?',
        serverReply: 'Our chef infuses fresh natural herbs and slow-reduces the stock for optimum depth.'
      },
      culturalFunFact: '在現代國際餐飲服務中，服務員能具體描述口感（Mouthfeel），是獲取顧客信任與提高小費滿意度的關鍵技巧！'
    });
  }
});

// Setup Vite middleware in dev or static files in production
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TasteLingua full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
