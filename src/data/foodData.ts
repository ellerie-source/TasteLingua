import { VocabWord, SoulFoodDish, QuizQuestion, DifficultyLevel, DifficultyConfig, CustomMaterial } from '../types';

export const VOCABULARY_LIST: VocabWord[] = [
  {
    id: 'crispy',
    word: 'crispy',
    ipa: '/ˈkrɪs.pi/',
    pos: 'adj.',
    meaningZh: '酥脆的 / 爽脆作響的',
    definitionEn: 'Pleasantly thin, dry, and easily broken with an audible crunch when bitten.',
    category: 'texture',
    categoryLabelZh: '口感質地 (Texture)',
    dontSay: 'The chicken is good.',
    dontSayZh: '（這隻雞肉很讚。 ➔ 過於籠統泛用）',
    sayInstead: 'The German pork knuckle is very crispy!',
    sayInsteadZh: '（這份德國豬腳外皮非常酥脆！ ➔ 明確具體）',
    collocations: ['crispy skin', 'crispy pork knuckle', 'crispy fries', 'golden and crispy'],
    exampleSentenceEn: 'The German pork knuckle has a very crispy skin.',
    exampleSentenceZh: '這份德國豬腳外皮非常酥脆。',
    cuisineOrigin: '德國 (Germany)',
    sampleDish: '德國·德國豬腳 (German Pork Knuckle)',
    audioSampleText: 'crispy. The German pork knuckle has a very crispy skin.',
    sensoryScores: { sweetness: 1, saltiness: 6, sourness: 0, spiciness: 2, richness: 7, crunchiness: 10 }
  },
  {
    id: 'juicy',
    word: 'juicy',
    ipa: '/ˈdʒuː.si/',
    pos: 'adj.',
    meaningZh: '鮮美多汁的 / 汁水充沛的',
    definitionEn: 'Full of flavorful natural liquid or meat juice; succulent, tender, and mouth-watering.',
    category: 'texture',
    categoryLabelZh: '口感質地 (Texture)',
    dontSay: 'The meat has lots of water.',
    dontSayZh: '（肉裡面很多水。 ➔ 表達不自然）',
    sayInstead: 'The beef burger is tender and juicy.',
    sayInsteadZh: '（美式牛肉漢堡軟嫩又多汁。 ➔ 簡單道地）',
    collocations: ['juicy burger', 'juicy steak', 'tender and juicy', 'juicy beef patty'],
    exampleSentenceEn: 'The American beef burger is tender and juicy.',
    exampleSentenceZh: '這份美式牛肉漢堡軟嫩多汁。',
    cuisineOrigin: '美國 (USA)',
    sampleDish: '美國·美式牛肉漢堡 (American Beef Burger)',
    audioSampleText: 'juicy. The American beef burger is tender and juicy.',
    sensoryScores: { sweetness: 2, saltiness: 5, sourness: 1, spiciness: 1, richness: 8, crunchiness: 1 }
  },
  {
    id: 'oily',
    word: 'oily',
    ipa: '/ˈɔɪ.li/',
    pos: 'adj.',
    meaningZh: '多油的 / 油膩的',
    definitionEn: 'Containing a lot of oil or grease, or having an oily mouthfeel.',
    category: 'texture',
    categoryLabelZh: '口感質地 (Texture)',
    dontSay: 'It has too much fat.',
    dontSayZh: '（這道菜太多肥油。 ➔ 不夠精準）',
    sayInstead: 'These french fries are not too oily.',
    sayInsteadZh: '（這份炸薯條不會太油膩。 ➔ 清楚好記）',
    collocations: ['too oily', 'oily fries', 'oily food', 'less oily'],
    exampleSentenceEn: 'These American french fries are not too oily.',
    exampleSentenceZh: '這份美式炸薯條吃起來不會太油膩。',
    cuisineOrigin: '美國 (USA)',
    sampleDish: '美國·美式炸薯條 (American French Fries)',
    audioSampleText: 'oily. These American french fries are not too oily.',
    sensoryScores: { sweetness: 0, saltiness: 4, sourness: 0, spiciness: 0, richness: 9, crunchiness: 1 }
  },
  {
    id: 'sweet',
    word: 'sweet',
    ipa: '/swiːt/',
    pos: 'adj.',
    meaningZh: '香甜的 / 甜味的',
    definitionEn: 'Having the pleasant taste characteristic of sugar, honey, ripe fruits, or caramelized sauces.',
    category: 'taste',
    categoryLabelZh: '基本味覺 (Basic Taste)',
    dontSay: 'It is like eating sugar.',
    dontSayZh: '（像在吃砂糖一樣。 ➔ 句型生硬）',
    sayInstead: 'This chocolate cake is fresh and sweet.',
    sayInsteadZh: '（這個巧克力蛋糕新鮮又香甜。 ➔ 自然常用）',
    collocations: ['sweet cake', 'sweet chocolate', 'rich and sweet', 'fresh and sweet'],
    exampleSentenceEn: 'The French chocolate cake is rich and sweet.',
    exampleSentenceZh: '這份法式巧克力蛋糕濃郁香甜。',
    cuisineOrigin: '法國 (France)',
    sampleDish: '法國·法式巧克力蛋糕 (French Chocolate Cake)',
    audioSampleText: 'sweet. The French chocolate cake is rich and sweet.',
    sensoryScores: { sweetness: 9, saltiness: 1, sourness: 1, spiciness: 0, richness: 7, crunchiness: 2 }
  },
  {
    id: 'sour',
    word: 'sour',
    ipa: '/saʊər/',
    pos: 'adj.',
    meaningZh: '酸味的 / 酸香開胃的',
    definitionEn: 'Having an acid, sharp, and mouth-puckering taste characteristic of lemon, vinegar, or citrus.',
    category: 'taste',
    categoryLabelZh: '基本味覺 (Basic Taste)',
    dontSay: 'My mouth hurts from lemon.',
    dontSayZh: '（檸檬酸到我嘴巴痛。 ➔ 太口語誇飾）',
    sayInstead: 'The lemon water is nicely sour.',
    sayInsteadZh: '（這杯檸檬水酸爽好喝。 ➔ 簡單生活化）',
    collocations: ['sour lemon water', 'sour lemon', 'sour juice', 'nicely sour'],
    exampleSentenceEn: 'Italian lemon water gives a fresh and sour taste.',
    exampleSentenceZh: '義大利檸檬水帶來清新酸爽的滋味。',
    cuisineOrigin: '義大利 (Italy)',
    sampleDish: '義大利·檸檬水 (Italian Lemon Water)',
    audioSampleText: 'sour. Italian lemon water gives a fresh and sour taste.',
    sensoryScores: { sweetness: 2, saltiness: 1, sourness: 10, spiciness: 0, richness: 2, crunchiness: 1 }
  },
  {
    id: 'salty',
    word: 'salty',
    ipa: '/ˈsɒl.ti/',
    pos: 'adj.',
    meaningZh: '鹹香的 / 帶鹹味的',
    definitionEn: 'Tasting of or containing salt; savory and mouth-watering.',
    category: 'taste',
    categoryLabelZh: '基本味覺 (Basic Taste)',
    dontSay: 'Too much table salt in it.',
    dontSayZh: '（裡面倒了太多食鹽。 ➔ 表達不順）',
    sayInstead: 'The miso soup is a little salty.',
    sayInsteadZh: '（這碗味噌湯稍微偏鹹了一點。 ➔ 實用簡潔）',
    collocations: ['salty miso soup', 'salty soup', 'salty broth', 'a little salty'],
    exampleSentenceEn: 'Japanese miso soup is warm and slightly salty.',
    exampleSentenceZh: '日本味噌湯溫熱且帶有淡淡鹹香。',
    cuisineOrigin: '日本 (Japan)',
    sampleDish: '日本·味噌湯 (Japanese Miso Soup)',
    audioSampleText: 'salty. Japanese miso soup is warm and slightly salty.',
    sensoryScores: { sweetness: 1, saltiness: 9, sourness: 0, spiciness: 1, richness: 5, crunchiness: 1 }
  },
  {
    id: 'bitter',
    word: 'bitter',
    ipa: '/ˈbɪt.ər/',
    pos: 'adj.',
    meaningZh: '微苦回甘的 / 苦味的',
    definitionEn: 'Having a sharp, pungent, non-sweet taste like dark roast coffee, dark chocolate, or bitter melon.',
    category: 'taste',
    categoryLabelZh: '基本味覺 (Basic Taste)',
    dontSay: 'It tastes like bad medicine.',
    dontSayZh: '（喝起來像難喝的藥。 ➔ 表達生硬）',
    sayInstead: 'This black coffee is bitter.',
    sayInsteadZh: '（這杯黑咖啡味道微苦。 ➔ 直觀清楚）',
    collocations: ['black coffee', 'bitter coffee', 'rich and bitter', 'a little bitter'],
    exampleSentenceEn: 'Italian black coffee has a rich, bitter flavor.',
    exampleSentenceZh: '義大利黑咖啡帶有濃郁的微苦風味。',
    cuisineOrigin: '義大利 (Italy)',
    sampleDish: '義大利·黑咖啡 (Italian Black Coffee)',
    audioSampleText: 'bitter. Italian black coffee has a rich, bitter flavor.',
    sensoryScores: { sweetness: 1, saltiness: 1, sourness: 2, spiciness: 0, richness: 6, crunchiness: 0 }
  },
  {
    id: 'spicy',
    word: 'spicy',
    ipa: '/ˈspaɪ.si/',
    pos: 'adj.',
    meaningZh: '辛辣帶勁的 / 香辣刺激的',
    definitionEn: 'Flavored with or containing strong spices or chilies, producing a warm or fiery sensation.',
    category: 'taste',
    categoryLabelZh: '基本味覺 (Basic Taste)',
    dontSay: 'It is fire in my mouth.',
    dontSayZh: '（我嘴巴裡面在著火。 ➔ 中式英文）',
    sayInstead: 'This spicy hot pot is hot and delicious!',
    sayInsteadZh: '（這鍋麻辣鍋又香又辣！ ➔ 高頻道地）',
    collocations: ['spicy hot pot', 'spicy sauce', 'fiery and spicy', 'hot and spicy'],
    exampleSentenceEn: 'Sichuan spicy hot pot is fiery and delicious.',
    exampleSentenceZh: '四川麻辣鍋辛辣帶勁又美味。',
    cuisineOrigin: '中國/四川 (China / Sichuan)',
    sampleDish: '四川·麻辣鍋 (Sichuan Spicy Hot Pot)',
    audioSampleText: 'spicy. Sichuan spicy hot pot is fiery and delicious.',
    sensoryScores: { sweetness: 2, saltiness: 5, sourness: 2, spiciness: 10, richness: 5, crunchiness: 2 }
  }
];

export const SOUL_FOODS: SoulFoodDish[] = [
  {
    id: 'pepper-bun',
    nameZh: '德國·德國豬腳',
    nameEn: 'German Pork Knuckle',
    country: 'Germany',
    countryZh: '德國',
    flag: '🇩🇪',
    keyAdjectives: ['crispy', 'juicy', 'salty'],
    taglineZh: '德國經典名菜·外皮酥脆香脆、肉質鮮嫩多汁',
    taglineEn: 'German Classic: Super crispy skin outside, tender and juicy meat inside.',
    vibe: '香脆過癮、大快朵頤',
    sensoryProfile: { sweet: 1, savory: 9, tangy: 1, spicy: 2, rich: 8 },
    descriptionZh: '德國最負盛名的傳統美食！金黃酥脆（crispy）的外皮咬下去卡滋作響，裡面的肉質鮮嫩多汁（juicy），帶有適度鹹香（salty），簡單美味。',
    descriptionEn: 'Famous German classic: baked until the outer skin is remarkably crispy, while the meat remains delightfully tender and juicy.',
    hospitalityIntroEn: 'Here is our German Pork Knuckle! The outer skin is delightfully crispy, and the meat inside is tender and juicy.',
    hospitalityIntroZh: '為您送上經典德國豬腳！外皮是金黃香脆的 crispy 酥皮，咬開後內部是滿滿 juicy 的鮮嫩多汁肉質。',
    quote: 'German crispy skin and juicy meat make simple food irresistible.',
    badgeName: 'Crispy Pork Knuckle',
    colorTheme: 'from-amber-600 to-red-800'
  },
  {
    id: 'lemon-tart',
    nameZh: '義大利·檸檬水與水果蛋糕',
    nameEn: 'Italian Lemon Drink & Fruit Cake',
    country: 'Italy',
    countryZh: '義大利',
    flag: '🇮🇹',
    keyAdjectives: ['sweet', 'sour', 'juicy'],
    taglineZh: '義大利南歐風情·酸酸甜甜、解渴又開胃',
    taglineEn: 'Italian Sunshine: Pleasantly sour and deliciously sweet.',
    vibe: '清爽解膩、酸甜平衡',
    sensoryProfile: { sweet: 8, savory: 1, tangy: 8, spicy: 0, rich: 4 },
    descriptionZh: '來自義大利西西里島的清爽組合！新鮮檸檬調成的檸檬水酸爽（sour）開胃，配上香甜（sweet）柔軟的水果蛋糕，酸甜搭配剛剛好。',
    descriptionEn: 'Southern Italian sunshine: refreshing sour lemon juice paired with a delightfully sweet and tender fruit cake.',
    hospitalityIntroEn: 'Here is Italian lemon juice and fruit cake! The drink is nicely sour, perfectly balanced with the sweet cake.',
    hospitalityIntroZh: '為您送上義大利新鮮檸檬水與水果蛋糕！檸檬水酸爽 sour 開胃，搭配香甜 sweet 的蛋糕，非常解膩。',
    quote: 'Italian sweet and sour flavors make every day brighter.',
    badgeName: 'Sweet & Sour Combo',
    colorTheme: 'from-yellow-500 to-amber-600'
  },
  {
    id: 'tom-yum',
    nameZh: '中國四川·香辣麻辣鍋',
    nameEn: 'Sichuan Spicy Hot Pot',
    country: 'China (Sichuan)',
    countryZh: '中國 (四川)',
    flag: '🇨🇳',
    keyAdjectives: ['spicy', 'salty', 'juicy'],
    taglineZh: '四川熱門美食·熱氣騰騰、香辣過癮',
    taglineEn: 'Sichuan Tradition: Hot, spicy, and deeply satisfying.',
    vibe: '熱情奔放、香辣下飯',
    sensoryProfile: { sweet: 2, savory: 8, tangy: 2, spicy: 9, rich: 6 },
    descriptionZh: '風靡全球的四川名菜！加了紅辣椒與香料的熱騰騰麻辣鍋，口感辛辣刺激（spicy），湯底濃郁鹹香（salty），涮上鮮嫩多汁（juicy）的肉片超美味。',
    descriptionEn: 'Famous Sichuan hot pot with a fiery spicy kick, savory salty broth, and juicy meat slices.',
    hospitalityIntroEn: 'Enjoy our Sichuan spicy hot pot! It has a fiery spicy soup base and rich salty flavor.',
    hospitalityIntroZh: '請享用四川麻辣鍋！湯底帶有香辣過癮的 spicy 風味與濃郁鹹香 salty。',
    quote: 'Sichuan hot and spicy pot warms the heart instantly.',
    badgeName: 'Spicy Hot Pot Fan',
    colorTheme: 'from-rose-600 to-amber-700'
  },
  {
    id: 'tonkotsu-ramen',
    nameZh: '日本·日式拉麵',
    nameEn: 'Japanese Ramen',
    country: 'Japan',
    countryZh: '日本',
    flag: '🇯🇵',
    keyAdjectives: ['salty', 'oily', 'juicy'],
    taglineZh: '日本國民美食·熱呼呼的濃郁鹹香麵食',
    taglineEn: 'Japanese Comfort: Warm, salty, and heartwarming noodles.',
    vibe: '踏實溫暖、濃郁飽足',
    sensoryProfile: { sweet: 2, savory: 10, tangy: 0, spicy: 1, rich: 8 },
    descriptionZh: '日本大街小巷人氣最旺的代表美食！熬出骨油（oily）香氣的熱呼呼湯頭，配上適度的鹹味（salty）與鮮嫩多汁（juicy）的叉燒肉片，簡單暖胃。',
    descriptionEn: 'Japan’s beloved comfort food: rich salty broth with savory oily aroma, served with tender, juicy pork slices.',
    hospitalityIntroEn: 'Here is your warm bowl of Japanese ramen! The soup is rich and salty, and the pork is tender and juicy.',
    hospitalityIntroZh: '這是為您準備的日式拉麵！湯頭帶有鹹香 salty 與濃郁骨油 oily 香氣，叉燒軟嫩 juicy。',
    quote: 'A hot bowl of Japanese ramen brings instant comfort.',
    badgeName: 'Warm Ramen Lover',
    colorTheme: 'from-stone-700 to-amber-950'
  },
  {
    id: 'espresso-chocolate',
    nameZh: '義大利·黑咖啡',
    nameEn: 'Italian Black Coffee',
    country: 'Italy',
    countryZh: '義大利',
    flag: '🇮🇹',
    keyAdjectives: ['bitter', 'sweet'],
    taglineZh: '義大利咖啡文化·香濃微苦、提神回甘',
    taglineEn: 'Italian Roast: Rich, bold, and pleasantly bitter.',
    vibe: '沉穩提神、香氣濃郁',
    sensoryProfile: { sweet: 4, savory: 1, tangy: 2, spicy: 0, rich: 7 },
    descriptionZh: '世界著名的義大利咖啡！熱騰騰的無糖義式黑咖啡散發純粹的微苦香氣（bitter），若搭配一塊甜甜的巧克力（sweet），微苦中回甘。',
    descriptionEn: 'World-famous Italian coffee culture: hot brewed black coffee with a clean bitter aroma, balanced by a touch of sweet chocolate.',
    hospitalityIntroEn: 'Here is your Italian black coffee. It has a rich, bold, and pleasantly bitter taste.',
    hospitalityIntroZh: '這是為您現泡的義大利黑咖啡！香氣濃醇，帶有純粹微苦 bitter 的回甘風味。',
    quote: 'Italian black coffee awakens the mind and senses.',
    badgeName: 'Black Coffee Master',
    colorTheme: 'from-amber-900 to-stone-900'
  },
  {
    id: 'mackerel-tempura',
    nameZh: '美國·美式炸薯條與洋芋片',
    nameEn: 'American French Fries & Potato Chips',
    country: 'USA',
    countryZh: '美國',
    flag: '🇺🇸',
    keyAdjectives: ['crispy', 'salty', 'oily'],
    taglineZh: '美式經典街頭美食·金黃酥脆、鹹香涮嘴',
    taglineEn: 'American Classic: Golden, crispy, and pleasantly salty.',
    vibe: '輕鬆好吃、隨手美味',
    sensoryProfile: { sweet: 1, savory: 9, tangy: 0, spicy: 0, rich: 7 },
    descriptionZh: '美式速食與派對的招牌點心！金黃香脆（crispy）的美式炸薯條與薄片洋芋片，帶有少許油炸油脂（oily）與海鹽鹹香（salty），大人小孩都愛吃。',
    descriptionEn: 'American casual favorite: golden crispy french fries and potato chips with a touch of oily crunch and salty seasoning.',
    hospitalityIntroEn: 'Enjoy our American french fries and potato chips! They are pleasantly crispy and salty.',
    hospitalityIntroZh: '請享用美式炸薯條與洋芋片！口感酥脆 crispy，撒上鹽巴鹹香 salty 涮嘴。',
    quote: 'Crispy and salty American fries are the easiest joy in life.',
    badgeName: 'Crispy Fries Lover',
    colorTheme: 'from-amber-500 to-stone-800'
  }
];

export const SOUL_FOOD_QUESTIONS = [
  {
    id: 'q1',
    step: 1,
    titleEn: 'After-School Snack',
    titleZh: '放學想吃哪個國家的美食？',
    questionEn: 'When you are hungry after school, which country’s food do you want to eat most?',
    questionZh: '放學肚子好餓，你現在最想吃哪一個國家的代表食物？',
    options: [
      { id: 'opt1', textEn: 'Crispy German pork knuckle (Germany)', textZh: '🍗 德國·香脆多汁的德國豬腳 (Germany - Crispy & Juicy)', dishKey: 'pepper-bun' },
      { id: 'opt2', textEn: 'Sweet & sour lemon drink with cake (Italy)', textZh: '🍋 義大利·酸甜檸檬水配蛋糕 (Italy - Sweet & Sour)', dishKey: 'lemon-tart' },
      { id: 'opt3', textEn: 'Sichuan spicy hot pot (China)', textZh: '🍲 中國四川·香辣暖胃的麻辣鍋 (China - Spicy & Salty)', dishKey: 'tom-yum' },
      { id: 'opt4', textEn: 'Warm Japanese ramen noodles (Japan)', textZh: '🍜 日本·熱呼呼濃郁的日式拉麵 (Japan - Salty & Oily)', dishKey: 'tonkotsu-ramen' }
    ]
  },
  {
    id: 'q2',
    step: 2,
    titleEn: 'Favorite Flavor',
    titleZh: '你最喜歡哪個國家的特色風味？',
    questionEn: 'Which flavor or taste do you like the most?',
    questionZh: '平常吃東西時，你最喜歡哪一種口味？',
    options: [
      { id: 'opt1', textEn: 'Crispy German pork knuckle skin (Germany)', textZh: '✨ 德國豬腳的酥脆金黃外皮 (Germany - Crispy)', dishKey: 'pepper-bun' },
      { id: 'opt2', textEn: 'Italian lemon drink & sweet cake (Italy)', textZh: '🍓 義大利檸檬水與蛋糕的酸甜感 (Italy - Sweet & Sour)', dishKey: 'lemon-tart' },
      { id: 'opt3', textEn: 'Sichuan spicy chili warmth (China)', textZh: '🔥 四川麻辣鍋的香辣過癮 (China - Spicy)', dishKey: 'tom-yum' },
      { id: 'opt4', textEn: 'Italian dark roast bitter black coffee (Italy)', textZh: '☕ 義大利黑咖啡的香濃微苦 (Italy - Bitter)', dishKey: 'espresso-chocolate' }
    ]
  },
  {
    id: 'q3',
    step: 3,
    titleEn: 'Pairing Drink & Snack',
    titleZh: '選一杯搭配的異國飲料或點心？',
    questionEn: 'Which drink or snack would you choose with your meal?',
    questionZh: '吃美食時，你最想搭配哪一種飲料或小點？',
    options: [
      { id: 'opt1', textEn: 'American french fries with soda (USA)', textZh: '🍟 美國·酥脆鹹香的美式炸薯條 (USA - Crispy & Salty)', dishKey: 'mackerel-tempura' },
      { id: 'opt2', textEn: 'Italian fresh lemon water (Italy)', textZh: '🍋 義大利·清爽解膩的檸檬水 (Italy - Sour & Sweet)', dishKey: 'lemon-tart' },
      { id: 'opt3', textEn: 'Italian hot black coffee (Italy)', textZh: '☕ 義大利·香濃提神的黑咖啡 (Italy - Bitter)', dishKey: 'espresso-chocolate' },
      { id: 'opt4', textEn: 'Japanese warm soup or green tea (Japan)', textZh: '🍵 日本·暖胃鹹香的熱湯或綠茶 (Japan - Salty & Oily)', dishKey: 'tonkotsu-ramen' }
    ]
  }
];

export const CURATED_ASSESSMENT_BANK: QuizQuestion[] = [
  {
    id: 'q-core-crispy',
    scenario: 'A snack shop serves freshly fried potato chips.',
    targetWord: 'crispy',
    question: 'Fresh potato chips make a loud crunch when you bite them. They are very ______.',
    options: [
      { text: 'crispy', isCorrect: true, explanation: '【正確】crispy 表示外皮酥脆、咬下去會發出清脆的「喀嚓」聲響。' },
      { text: 'soft', isCorrect: false, explanation: '【錯誤】soft 是「柔軟的」，不符合酥脆清脆的口感。' },
      { text: 'sweet', isCorrect: false, explanation: '【錯誤】sweet 是「甜的」，形容糖分而非酥脆口感。' },
      { text: 'cold', isCorrect: false, explanation: '【錯誤】cold 是「冰冷的」，形容溫度而非口感。' }
    ],
    hint: '聯想咬下洋芋片時發出的清脆喀嚓聲（酥脆感）。',
    culturalNote: 'Crispy 食物因具有令人愉悅的清脆咀嚼聲，在全球深受喜愛。'
  },
  {
    id: 'q-core-juicy',
    scenario: 'A student enjoys a fresh slice of watermelon on a hot day.',
    targetWord: 'juicy',
    question: 'This fresh watermelon is full of water and sweet liquid. It is very ______.',
    options: [
      { text: 'juicy', isCorrect: true, explanation: '【正確】juicy 表示水分或肉汁飽滿、鮮嫩多汁。' },
      { text: 'dry', isCorrect: false, explanation: '【錯誤】dry 是「乾燥乾癟的」，與多汁相反。' },
      { text: 'hard', isCorrect: false, explanation: '【錯誤】hard 是「堅硬的」，不易咬嚼。' },
      { text: 'salty', isCorrect: false, explanation: '【錯誤】salty 是「鹹的」，來自食用鹽的味道。' }
    ],
    hint: '想想充滿水分或肉汁的美味西瓜或牛排（多汁的）。',
    culturalNote: 'Juicy 的水果在炎炎夏日中既消暑又解渴。'
  },
  {
    id: 'q-core-oily',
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
    id: 'q-core-sweet',
    scenario: 'A dessert customer enjoys a honey mango cake.',
    targetWord: 'sweet',
    question: 'Honey, candy, and ripe mangoes have a lot of sugar. They taste ______.',
    options: [
      { text: 'sweet', isCorrect: true, explanation: '【正確】sweet 表示甜味，如蜂蜜、糖果或熟芒果的香甜滋味。' },
      { text: 'sour', isCorrect: false, explanation: '【錯誤】sour 是「酸的」，如檸檬酸味。' },
      { text: 'salty', isCorrect: false, explanation: '【錯誤】salty 是「鹹的」。' },
      { text: 'bitter', isCorrect: false, explanation: '【錯誤】bitter 是「微苦的」，如無糖黑咖啡。' }
    ],
    hint: '蜂蜜、糖果或成熟芒果散發的味道（甜味）。',
    culturalNote: '甜味（sweet）甜點常作為正餐的完美句點，能刺激大腦分泌快樂物質。'
  },
  {
    id: 'q-core-sour',
    scenario: 'A diner drinks fresh green lime water.',
    targetWord: 'sour',
    question: 'Biting into a fresh yellow lemon tastes sharp and ______.',
    options: [
      { text: 'sour', isCorrect: true, explanation: '【正確】sour 表示酸味，如新鮮黃檸檬、青檸或果醋的開胃酸香。' },
      { text: 'sweet', isCorrect: false, explanation: '【錯誤】sweet 是「甜的」，與酸味相反。' },
      { text: 'salty', isCorrect: false, explanation: '【錯誤】salty 是「鹹的」。' },
      { text: 'oily', isCorrect: false, explanation: '【錯誤】oily 是「油膩的」。' }
    ],
    hint: '聯想大口咬下黃檸檬片時兩頰生津的刺激酸味。',
    culturalNote: '酸味（sour）柑橘汁能去除海鮮的腥味並提升鮮甜層次。'
  },
  {
    id: 'q-core-salty',
    scenario: 'A guest at the movies is eating buttered popcorn.',
    targetWord: 'salty',
    question: 'Popcorn and potato chips sprinkled with table salt taste ______.',
    options: [
      { text: 'salty', isCorrect: true, explanation: '【正確】salty 表示鹹味，來自食用鹽或海鹽的鹹香滋味。' },
      { text: 'spicy', isCorrect: false, explanation: '【錯誤】spicy 是「辛辣的」，來自辣椒。' },
      { text: 'sweet', isCorrect: false, explanation: '【錯誤】sweet 是「甜的」，來自糖分。' },
      { text: 'sour', isCorrect: false, explanation: '【錯誤】sour 是「酸的」，來自檸檬酸。' }
    ],
    hint: '爆米花或洋芋片上撒滿海鹽的滋味（鹹味）。',
    culturalNote: '鹽分（salty）是烹飪中引導出食材本味最重要的靈魂調味。'
  },
  {
    id: 'q-core-bitter',
    scenario: 'A barista makes a cup of dark Italian black coffee.',
    targetWord: 'bitter',
    question: '100% dark chocolate and black coffee without sugar taste ______.',
    options: [
      { text: 'bitter', isCorrect: true, explanation: '【正確】bitter 表示苦味，如未加糖黑咖啡或高濃度純黑巧克力的苦醇味。' },
      { text: 'sweet', isCorrect: false, explanation: '【錯誤】sweet 是「甜的」，純黑咖啡不含糖所以不甜。' },
      { text: 'juicy', isCorrect: false, explanation: '【錯誤】juicy 是「多汁的」。' },
      { text: 'crispy', isCorrect: false, explanation: '【錯誤】crispy 是「酥脆的」。' }
    ],
    hint: '聯想義式濃縮黑咖啡或 100% 純黑巧克力的微苦回甘。',
    culturalNote: '微苦（bitter）的回甘滋味常被美食評審視為成熟優雅的味覺境界。'
  },
  {
    id: 'q-core-spicy',
    scenario: 'A customer adds red hot sauce to Mexican tacos.',
    targetWord: 'spicy',
    question: 'Red chili peppers make your mouth feel hot and burning. They are very ______.',
    options: [
      { text: 'spicy', isCorrect: true, explanation: '【正確】spicy 表示辛辣刺激，來自辣椒帶給舌尖的灼熱微辣感。' },
      { text: 'cold', isCorrect: false, explanation: '【錯誤】cold 是「冰冷的」。' },
      { text: 'sweet', isCorrect: false, explanation: '【錯誤】sweet 是「甜的」。' },
      { text: 'sour', isCorrect: false, explanation: '【錯誤】sour 是「酸的」。' }
    ],
    hint: '紅辣椒、辣醬帶給舌頭火熱過癮的感覺（辛辣）。',
    culturalNote: '辣椒中的辣椒素（capsaicin）能刺激味蕾神經，帶來辣爽過癮感。'
  }
];

export const DIFFICULTY_CONFIGS: Record<DifficultyLevel, DifficultyConfig> = {
  beginner: {
    id: 'beginner',
    nameZh: '初階基礎（A1-A2）',
    nameEn: 'Beginner Foundations',
    cefrLevel: 'A1 - A2',
    descriptionZh: '聚焦基本味覺與口感形容詞（Sweet, Salty, Crispy, Juicy 等），提供充足中文鷹架與明確對比提示。',
    pedagogicalMethod: '直接字義對接與直覺情境聯想',
    targetVocabComplexity: '基礎單字、單純句型結構',
    questionStyle: '直觀餐飲服務選擇題，提供鮮明提示',
    hintScaffolding: '中文生活提示 + 關鍵字關聯',
    passThreshold: 70
  },
  intermediate: {
    id: 'intermediate',
    nameZh: '進階餐飲實務（A2-B1）',
    nameEn: 'Intermediate Hospitality',
    cefrLevel: 'A2 - B1',
    descriptionZh: '深入五星級飯店與特色餐廳說菜情境，辨析相近口感（例如 oily 與 crispy 之火候差異）。',
    pedagogicalMethod: '餐飲實務情境對話與語意深度辨析',
    targetVocabComplexity: '職場專業詞彙、標準西餐服務應對語句',
    questionStyle: '雙語職場情境題，深入剖析干擾選項語意',
    hintScaffolding: '語境線索與烹調技巧對照',
    passThreshold: 75
  },
  advanced: {
    id: 'advanced',
    nameZh: '高階美食評論家（B1-B2）',
    nameEn: 'Advanced Culinary Critic',
    cefrLevel: 'B1 - B2',
    descriptionZh: '以米其林評審與國際餐飲行銷視角，挑戰細緻風味層次與專業英文食評造句。',
    pedagogicalMethod: '批判性品評思維與國際國際認證標準',
    targetVocabComplexity: '高階感官詞彙、複雜餐飲評鑑複合句',
    questionStyle: '跨文化國際餐飲場景與多維度語感檢測',
    hintScaffolding: '引導式高階反思問題',
    passThreshold: 80
  }
};

export const SAMPLE_VOCATIONAL_MATERIALS: CustomMaterial[] = [
  {
    id: 'sample-mat-1',
    title: '高職實習課堂範本：西餐開胃前菜之口感與風味介紹',
    rawText: `Welcome to our bistro! Today we present two signature appetizers. The deep-fried calamari features a shatteringly crispy golden crust that is never oily because it is drained at 180 degrees. Inside, the squid remains remarkably tender and juicy. We serve it with a fresh lemon wedge that adds a pleasantly sour, invigorating kick, perfectly balancing the mildly salty seasoning.`,
    summaryZh: '本篇介紹西餐炸花枝前菜，重點聚焦 crispy (酥脆)、juicy (多汁)、oily (多油)、sour (酸味) 與 salty (鹹香) 的黃金平衡。',
    difficulty: 'intermediate',
    extractedWords: ['crispy', 'oily', 'juicy', 'sour', 'salty'],
    generatedQuestions: [],
    createdAt: new Date().toISOString()
  },
  {
    id: 'sample-mat-2',
    title: '國際觀光飲品調製：咖啡、茶與甜點之風味層次',
    rawText: `In beverage service, balancing basic tastes is essential. An authentic dark roast Italian espresso has a rich, bitter profile with chocolate undertones. When paired with a sweet French pastry, the bitter notes cleanse the palate. Meanwhile, tropical fruit teas combine sweet mango and sour passion fruit for a vibrant, thirst-quenching sensation.`,
    summaryZh: '本篇聚焦飲品與甜點之五大基本味覺，涵蓋 bitter (苦)、sweet (甜)、sour (酸) 等專業介紹。',
    difficulty: 'beginner',
    extractedWords: ['bitter', 'sweet', 'sour'],
    generatedQuestions: [],
    createdAt: new Date().toISOString()
  }
];

