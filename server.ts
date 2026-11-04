import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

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

/**
 * POST /api/ai/critique-evaluate
 * Evaluates student's written food review sentence and provides formative diagnostic feedback
 */
function getInstantCritiqueEvaluation(dishName: string, studentSentence: string, targetWords: string[] = []) {
  const wordsLower = studentSentence.toLowerCase();
  const detectedWords = targetWords.filter((w) => wordsLower.includes(w.toLowerCase()));
  const wordCount = studentSentence.trim().split(/\s+/).length;

  let cleaned = studentSentence.trim();
  if (cleaned.length > 0) {
    cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    if (!/[.!?]$/.test(cleaned)) {
      cleaned += '.';
    }
  }

  const baseScore = 78;
  const wordBonus = Math.min(18, detectedWords.length * 8);
  const lengthBonus = wordCount >= 6 ? 4 : 0;
  const score = Math.min(98, baseScore + wordBonus + lengthBonus);

  const cefrLevel = wordCount >= 8 && detectedWords.length >= 1 ? 'B1 (Practical)' : 'A2 (Foundation)';

  let feedbackZh = '';
  if (detectedWords.length > 0) {
    feedbackZh = `非常出色！你成功運用了食物形容詞【${detectedWords.join(', ')}】來描述 ${dishName || '餐點'}，擺脫了通用的 "delicious"，精準展現出食物的風味與口感！`;
  } else {
    feedbackZh = `你的句子文法結構很完整！建議嘗試融入如 crispy, juicy, sweet, salty 等感官形容詞，能讓外國顧客更生動感受到餐點的美味！`;
  }

  const primaryWord = detectedWords[0] || 'crispy';
  const improvedSentence = `The ${dishName || 'dish'} has a delightfully ${primaryWord} texture, creating a wonderful balance of savory flavors.`;

  const chefPraise = detectedWords.length >= 2
    ? '🏆 米其林級品評新星！感官形容精準生動！'
    : detectedWords.length === 1
    ? '🌟 優秀美食評論！成功擺脫單一口感描述！'
    : '✨ 潛力評論家！持續運用道地食物形容詞！';

  return {
    score,
    cefrLevel,
    detectedSensoryWords: detectedWords,
    feedbackZh,
    grammarCorrection: cleaned,
    improvedSentence,
    chefPraise
  };
}

/**
 * POST /api/ai/critique-evaluate
 * Evaluates student's written food review sentence and provides formative diagnostic feedback with minimal latency
 */
app.post('/api/ai/critique-evaluate', async (req: Request, res: Response) => {
  try {
    const { dishName, studentSentence, targetWords = ['oily', 'crispy', 'juicy', 'sweet', 'sour', 'salty', 'bitter', 'spicy'] } = req.body;

    if (!studentSentence || typeof studentSentence !== 'string' || studentSentence.trim().length === 0) {
      return res.status(400).json({ error: 'Sentence is required' });
    }

    if (!ai) {
      return res.json(getInstantCritiqueEvaluation(dishName, studentSentence, targetWords));
    }

    // Call Gemini with strict fast timeout (1500ms) to ensure snappy response
    const geminiCall = async () => {
      const prompt = `Student written sentence for ${dishName || 'food'}: "${studentSentence}".
Target words: ${(targetWords as string[]).join(', ')}.
Evaluate concisely for 10th-grade vocational high school:
- score (75-98)
- cefrLevel ("A2" or "B1")
- detectedSensoryWords (list of target words matched)
- feedbackZh (1-2 sentences of encouraging formative feedback in Traditional Chinese)
- grammarCorrection (student sentence with minor punctuation/grammar fixed)
- improvedSentence (1 elevated, natural culinary English review sentence)
- chefPraise (short positive badge title in Traditional Chinese)`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          maxOutputTokens: 300,
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.INTEGER },
              cefrLevel: { type: Type.STRING },
              detectedSensoryWords: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              feedbackZh: { type: Type.STRING },
              grammarCorrection: { type: Type.STRING },
              improvedSentence: { type: Type.STRING },
              chefPraise: { type: Type.STRING }
            },
            required: ['score', 'cefrLevel', 'detectedSensoryWords', 'feedbackZh', 'grammarCorrection', 'improvedSentence', 'chefPraise']
          }
        }
      });

      const parsed = JSON.parse(response.text || '{}');
      if (parsed.score && parsed.feedbackZh) {
        return parsed;
      }
      throw new Error('Incomplete JSON');
    };

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('AI generation timeout')), 1500)
    );

    try {
      const result = await Promise.race([geminiCall(), timeoutPromise]);
      return res.json(result);
    } catch {
      // Instant graceful fallback under 1.5s
      return res.json(getInstantCritiqueEvaluation(dishName, studentSentence, targetWords));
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
      server: { middlewareMode: true },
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
