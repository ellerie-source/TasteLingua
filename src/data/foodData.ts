import { VocabWord, SoulFoodDish, SoulFoodQuestQuestion, QuizQuestion, DifficultyLevel, DifficultyConfig } from '../types';
import porkKnuckleImg from '../assets/images/dish_german_pork_knuckle_1797010418892.jpg';
import americanBurgerImg from '../assets/images/dish_american_burger_1797010419550.jpg';
import chocolateCakeImg from '../assets/images/dish_french_chocolate_cake_1797010417958.jpg';
import italianLemonadeImg from '../assets/images/dish_italian_lemonade_1797010420148.jpg';
import japaneseRamenImg from '../assets/images/dish_japanese_ramen_1797010417782.jpg';
import sichuanHotPotImg from '../assets/images/dish_sichuan_hot_pot_1797010421134.jpg';
import italianPizzaImg from '../assets/images/feast_italian_pizza_1797010780311.jpg';
import japaneseSushiImg from '../assets/images/feast_japanese_sushi_1797010778279.jpg';
import frenchCroissantImg from '../assets/images/feast_french_croissant_1797010779273.jpg';
import mexicanTacosImg from '../assets/images/feast_mexican_tacos_1797010778513.jpg';
import thaiPadThaiImg from '../assets/images/feast_thai_pad_thai_1797010781041.jpg';
import koreanChickenImg from '../assets/images/feast_korean_fried_chicken_1797010779943.jpg';
import questQ1PartyImg from '../assets/images/quest_q1_party_1797013214862.jpg';
import questQ1CouchImg from '../assets/images/quest_q1_couch_1797013214202.jpg';
import questQ1WalkImg from '../assets/images/quest_q1_walk_1797013215126.jpg';
import questQ1StreetsImg from '../assets/images/quest_q1_streets_1797013215948.jpg';
import questQ2CabinImg from '../assets/images/quest_q2_cabin_1797013214092.jpg';
import questQ2HarborImg from '../assets/images/quest_q2_harbor_1797013215285.jpg';
import questQ2SpiceImg from '../assets/images/quest_q2_spice_1797013230632.jpg';
import questQ2GardenImg from '../assets/images/quest_q2_garden_1797013230521.jpg';
import questQ3AnchorImg from '../assets/images/quest_q3_anchor_1797013231282.jpg';
import questQ3CreatorImg from '../assets/images/quest_q3_creator_1797013231665.jpg';
import questQ3HypeImg from '../assets/images/quest_q3_hype_1797013230059.jpg';
import questQ3SolverImg from '../assets/images/quest_q3_solver_1797013232546.jpg';

export const VOCABULARY_LIST: VocabWord[] = [
  {
    id: 'crispy',
    word: 'crispy',
    ipa: '/ˈkrɪs.pi/',
    pos: 'adj.',
    meaningZh: '酥脆的',
    definitionEn: 'Thin, dry, and crunchy when bitten.',
    category: 'texture',
    categoryLabelZh: '口感質地',
    dontSay: 'The chicken is good.',
    dontSayZh: '過於籠統',
    sayInstead: 'The German pork knuckle is very crispy!',
    sayInsteadZh: '外皮非常酥脆',
    collocations: ['crispy skin', 'crispy pork knuckle', 'crispy fries'],
    exampleSentenceEn: 'The German pork knuckle has a very crispy skin.',
    exampleSentenceZh: '德國豬腳的外皮非常酥脆。',
    cuisineOrigin: '德國',
    sampleDish: '德國豬腳',
    audioSampleText: 'crispy. The German pork knuckle has a very crispy skin.',
    sensoryScores: { sweetness: 1, saltiness: 6, sourness: 0, spiciness: 2, richness: 7, crunchiness: 10 }
  },
  {
    id: 'juicy',
    word: 'juicy',
    ipa: '/ˈdʒuː.si/',
    pos: 'adj.',
    meaningZh: '鮮嫩多汁的',
    definitionEn: 'Full of natural meat juice or sweet liquid.',
    category: 'texture',
    categoryLabelZh: '口感質地',
    dontSay: 'The meat has lots of water.',
    dontSayZh: '表達不自然',
    sayInstead: 'The beef burger is tender and juicy.',
    sayInsteadZh: '軟嫩又多汁',
    collocations: ['juicy burger', 'juicy steak', 'tender and juicy'],
    exampleSentenceEn: 'The American beef burger is tender and juicy.',
    exampleSentenceZh: '美式牛肉漢堡軟嫩多汁。',
    cuisineOrigin: '美國',
    sampleDish: '美式牛肉漢堡',
    audioSampleText: 'juicy. The American beef burger is tender and juicy.',
    sensoryScores: { sweetness: 2, saltiness: 5, sourness: 1, spiciness: 1, richness: 8, crunchiness: 1 }
  },
  {
    id: 'oily',
    word: 'oily',
    ipa: '/ˈɔɪ.li/',
    pos: 'adj.',
    meaningZh: '多油的 / 油膩的',
    definitionEn: 'Containing a lot of oil or having an oily mouthfeel.',
    category: 'texture',
    categoryLabelZh: '口感質地',
    dontSay: 'It has too much fat.',
    dontSayZh: '語意生硬',
    sayInstead: 'These french fries are not too oily.',
    sayInsteadZh: '不會太油膩',
    collocations: ['too oily', 'oily fries', 'less oily'],
    exampleSentenceEn: 'These American french fries are not too oily.',
    exampleSentenceZh: '這份美式炸薯條不會太油膩。',
    cuisineOrigin: '美國',
    sampleDish: '美式炸薯條',
    audioSampleText: 'oily. These American french fries are not too oily.',
    sensoryScores: { sweetness: 0, saltiness: 4, sourness: 0, spiciness: 0, richness: 9, crunchiness: 1 }
  },
  {
    id: 'sweet',
    word: 'sweet',
    ipa: '/swiːt/',
    pos: 'adj.',
    meaningZh: '香甜的',
    definitionEn: 'Having the pleasant taste of sugar, honey, or fruit.',
    category: 'taste',
    categoryLabelZh: '基本味覺',
    dontSay: 'It is like eating sugar.',
    dontSayZh: '句型生硬',
    sayInstead: 'This chocolate cake is fresh and sweet.',
    sayInsteadZh: '新鮮又香甜',
    collocations: ['sweet cake', 'sweet chocolate', 'rich and sweet'],
    exampleSentenceEn: 'The French chocolate cake is rich and sweet.',
    exampleSentenceZh: '法式巧克力蛋糕濃郁香甜。',
    cuisineOrigin: '法國',
    sampleDish: '法式巧克力蛋糕',
    audioSampleText: 'sweet. The French chocolate cake is rich and sweet.',
    sensoryScores: { sweetness: 9, saltiness: 1, sourness: 1, spiciness: 0, richness: 7, crunchiness: 2 }
  },
  {
    id: 'sour',
    word: 'sour',
    ipa: '/saʊər/',
    pos: 'adj.',
    meaningZh: '酸爽的 / 酸味的',
    definitionEn: 'Having a sharp, acidic taste like lemon or vinegar.',
    category: 'taste',
    categoryLabelZh: '基本味覺',
    dontSay: 'My mouth hurts from lemon.',
    dontSayZh: '過於口語',
    sayInstead: 'The lemon water is nicely sour.',
    sayInsteadZh: '酸爽開胃',
    collocations: ['sour lemon water', 'sour juice', 'nicely sour'],
    exampleSentenceEn: 'Italian lemon water gives a fresh and sour taste.',
    exampleSentenceZh: '義大利檸檬水帶來清新酸爽的滋味。',
    cuisineOrigin: '義大利',
    sampleDish: '義大利檸檬水',
    audioSampleText: 'sour. Italian lemon water gives a fresh and sour taste.',
    sensoryScores: { sweetness: 2, saltiness: 1, sourness: 10, spiciness: 0, richness: 2, crunchiness: 1 }
  },
  {
    id: 'salty',
    word: 'salty',
    ipa: '/ˈsɒl.ti/',
    pos: 'adj.',
    meaningZh: '鹹香的 / 帶鹹味的',
    definitionEn: 'Tasting of or containing salt; savory.',
    category: 'taste',
    categoryLabelZh: '基本味覺',
    dontSay: 'Too much table salt in it.',
    dontSayZh: '表達不順',
    sayInstead: 'The miso soup is a little salty.',
    sayInsteadZh: '微鹹順口',
    collocations: ['salty miso soup', 'salty broth', 'a little salty'],
    exampleSentenceEn: 'Japanese miso soup is warm and slightly salty.',
    exampleSentenceZh: '日本味噌湯溫熱且帶有淡淡鹹香。',
    cuisineOrigin: '日本',
    sampleDish: '日式拉麵 / 味噌湯',
    audioSampleText: 'salty. Japanese miso soup is warm and slightly salty.',
    sensoryScores: { sweetness: 1, saltiness: 9, sourness: 0, spiciness: 1, richness: 5, crunchiness: 1 }
  },
  {
    id: 'bitter',
    word: 'bitter',
    ipa: '/ˈbɪt.ər/',
    pos: 'adj.',
    meaningZh: '微苦回甘的',
    definitionEn: 'Having a sharp, non-sweet taste like dark coffee.',
    category: 'taste',
    categoryLabelZh: '基本味覺',
    dontSay: 'It tastes like bad medicine.',
    dontSayZh: '用詞不當',
    sayInstead: 'This black coffee is bitter.',
    sayInsteadZh: '直觀精準',
    collocations: ['black coffee', 'bitter coffee', 'a little bitter'],
    exampleSentenceEn: 'Italian black coffee has a rich, bitter flavor.',
    exampleSentenceZh: '義大利黑咖啡帶有濃郁的微苦風味。',
    cuisineOrigin: '義大利',
    sampleDish: '義大利黑咖啡',
    audioSampleText: 'bitter. Italian black coffee has a rich, bitter flavor.',
    sensoryScores: { sweetness: 1, saltiness: 1, sourness: 2, spiciness: 0, richness: 6, crunchiness: 0 }
  },
  {
    id: 'spicy',
    word: 'spicy',
    ipa: '/ˈspaɪ.si/',
    pos: 'adj.',
    meaningZh: '辛辣的 / 香辣過癮的',
    definitionEn: 'Flavored with chilies or strong spices.',
    category: 'taste',
    categoryLabelZh: '基本味覺',
    dontSay: 'It is fire in my mouth.',
    dontSayZh: '中式英文',
    sayInstead: 'This spicy hot pot is hot and delicious!',
    sayInsteadZh: '道地自然',
    collocations: ['spicy hot pot', 'spicy sauce', 'hot and spicy'],
    exampleSentenceEn: 'Sichuan spicy hot pot is fiery and delicious.',
    exampleSentenceZh: '四川麻辣鍋辛辣帶勁又美味。',
    cuisineOrigin: '中國四川',
    sampleDish: '四川麻辣鍋',
    audioSampleText: 'spicy. Sichuan spicy hot pot is fiery and delicious.',
    sensoryScores: { sweetness: 2, saltiness: 5, sourness: 2, spiciness: 10, richness: 5, crunchiness: 2 }
  }
];

export const SOUL_FOODS: SoulFoodDish[] = [
  {
    id: 'pepper-bun',
    nameZh: '德國豬腳',
    nameEn: 'German Pork Knuckle',
    country: 'Germany',
    countryZh: '德國',
    flag: '🇩🇪',
    keyAdjectives: ['crispy', 'juicy', 'salty'],
    taglineZh: '外皮酥脆、肉質鮮嫩多汁',
    taglineEn: 'Crispy skin outside, tender and juicy meat inside.',
    vibe: '香脆多汁',
    sensoryProfile: { sweet: 1, savory: 9, tangy: 1, spicy: 2, rich: 8 },
    descriptionZh: '金黃酥脆（crispy）的外皮咬下卡滋作響，內裡肉質鮮嫩多汁（juicy）且鹹香（salty）入味。',
    descriptionEn: 'Baked until the outer skin is crispy while the meat remains tender and juicy.',
    hospitalityIntroEn: 'Here is our German Pork Knuckle! The skin is crispy, and the meat inside is juicy.',
    hospitalityIntroZh: '為您送上德國豬腳，外皮酥脆 crispy、肉質鮮嫩多汁 juicy。',
    quote: 'Crispy skin and juicy meat make simple food irresistible.',
    badgeName: 'Crispy Pork Knuckle',
    colorTheme: 'from-amber-600 to-red-800',
    imageUrl: porkKnuckleImg
  },
  {
    id: 'american-burger',
    nameZh: '美式牛肉漢堡',
    nameEn: 'American Beef Burger',
    country: 'USA',
    countryZh: '美國',
    flag: '🇺🇸',
    keyAdjectives: ['juicy', 'salty', 'crispy'],
    taglineZh: '炭烤純牛、鮮嫩多汁',
    taglineEn: 'Flame-grilled, savory, and remarkably juicy.',
    vibe: '厚實飽滿',
    sensoryProfile: { sweet: 2, savory: 10, tangy: 2, spicy: 1, rich: 8 },
    descriptionZh: '厚實純牛肉餅經過炭火香煎，肉質鮮嫩多汁（juicy），搭配融化起司鹹香（salty）飽滿。',
    descriptionEn: 'Freshly grilled thick beef patty, succulent, tender, and juicy.',
    hospitalityIntroEn: 'Here is our American beef burger! The grilled patty is tender and juicy.',
    hospitalityIntroZh: '為您送上美式牛肉漢堡，肉餅鮮嫩多汁 juicy。',
    quote: 'Nothing satisfies like a fresh, juicy American burger.',
    badgeName: 'Juicy Burger Master',
    colorTheme: 'from-orange-600 to-amber-900',
    imageUrl: americanBurgerImg
  },
  {
    id: 'mackerel-tempura',
    nameZh: '美式炸薯條',
    nameEn: 'American French Fries',
    country: 'USA',
    countryZh: '美國',
    flag: '🇺🇸',
    keyAdjectives: ['crispy', 'salty', 'oily'],
    taglineZh: '金黃酥脆、海鹽鹹香',
    taglineEn: 'Golden, crispy, and pleasantly salty.',
    vibe: '酥脆涮嘴',
    sensoryProfile: { sweet: 1, savory: 9, tangy: 0, spicy: 0, rich: 7 },
    descriptionZh: '金黃酥脆（crispy）現炸薯條，帶有恰到好處的油香（oily）與海鹽鹹香（salty）。',
    descriptionEn: 'Golden crispy french fries with a savory oily crunch and salty seasoning.',
    hospitalityIntroEn: 'Enjoy our American french fries! They are crispy and salty.',
    hospitalityIntroZh: '請享用美式炸薯條，口感酥脆 crispy、鹹香 salty。',
    quote: 'Crispy and salty fries are the simplest joy.',
    badgeName: 'Crispy Fries Lover',
    colorTheme: 'from-amber-500 to-stone-800'
  },
  {
    id: 'french-chocolate-cake',
    nameZh: '法式巧克力蛋糕',
    nameEn: 'French Chocolate Cake',
    country: 'France',
    countryZh: '法國',
    flag: '🇫🇷',
    keyAdjectives: ['sweet', 'bitter', 'crispy'],
    taglineZh: '濃醇香甜、外酥內滑',
    taglineEn: 'Sweet, slightly bitter dark cocoa with a crispy crust.',
    vibe: '絲滑香甜',
    sensoryProfile: { sweet: 9, savory: 1, tangy: 1, spicy: 0, rich: 9 },
    descriptionZh: '外層點綴酥脆（crispy）可可碎粒，入口香甜（sweet）綿密，尾韻帶出一絲黑巧克力微苦（bitter）香氣。',
    descriptionEn: 'Dark cocoa with a crispy chocolate crust, velvety sweet taste, and a subtle bitter finish.',
    hospitalityIntroEn: 'Enjoy our French chocolate cake! It is sweet, lightly bitter, and has a crispy topping.',
    hospitalityIntroZh: '請享用法式巧克力蛋糕，香甜 sweet、微苦 bitter 還帶有酥脆 crispy 口感。',
    quote: 'French chocolate cake brings sweetness to every moment.',
    badgeName: 'Sweet Dessert Connoisseur',
    colorTheme: 'from-amber-800 to-stone-900',
    imageUrl: chocolateCakeImg
  },
  {
    id: 'lemon-tart',
    nameZh: '義大利檸檬水',
    nameEn: 'Italian Fresh Lemonade',
    country: 'Italy',
    countryZh: '義大利',
    flag: '🇮🇹',
    keyAdjectives: ['sour', 'sweet', 'juicy'],
    taglineZh: '酸爽開胃、冰涼解渴',
    taglineEn: 'Pleasantly sour and delightfully refreshing.',
    vibe: '清爽解膩',
    sensoryProfile: { sweet: 6, savory: 1, tangy: 9, spicy: 0, rich: 2 },
    descriptionZh: '現榨地中海黃檸檬帶來鮮明酸爽（sour）感，佐以淡雅微甜（sweet），清新解渴。',
    descriptionEn: 'Refreshing sour citrus taste balanced with light sweetness.',
    hospitalityIntroEn: 'Here is fresh Italian lemonade! It has a crisp, sour citrus taste.',
    hospitalityIntroZh: '為您送上新鮮義大利檸檬水，酸爽 sour 解渴。',
    quote: 'Italian sour lemonade brings sunshine to your day.',
    badgeName: 'Sour Lemon Master',
    colorTheme: 'from-yellow-500 to-amber-600',
    imageUrl: italianLemonadeImg
  },
  {
    id: 'tonkotsu-ramen',
    nameZh: '日式豚骨拉麵',
    nameEn: 'Japanese Ramen',
    country: 'Japan',
    countryZh: '日本',
    flag: '🇯🇵',
    keyAdjectives: ['salty', 'oily', 'juicy'],
    taglineZh: '熱呼暖胃、濃郁鹹香',
    taglineEn: 'Warm, salty, and deeply comforting.',
    vibe: '濃醇暖胃',
    sensoryProfile: { sweet: 2, savory: 10, tangy: 0, spicy: 1, rich: 8 },
    descriptionZh: '熬出油脂（oily）香氣的濃郁湯頭配上溫潤鹹味（salty），搭配鮮嫩多汁（juicy）叉燒。',
    descriptionEn: 'Rich salty broth with savory oily aroma and tender, juicy pork slices.',
    hospitalityIntroEn: 'Here is your Japanese ramen! The broth is salty and the pork is juicy.',
    hospitalityIntroZh: '這是您的日式拉麵，湯頭鹹香 salty、叉燒多汁 juicy。',
    quote: 'A hot bowl of Japanese ramen brings instant comfort.',
    badgeName: 'Warm Ramen Lover',
    colorTheme: 'from-stone-700 to-amber-950',
    imageUrl: japaneseRamenImg
  },
  {
    id: 'espresso-chocolate',
    nameZh: '義大利黑咖啡',
    nameEn: 'Italian Black Coffee',
    country: 'Italy',
    countryZh: '義大利',
    flag: '🇮🇹',
    keyAdjectives: ['bitter', 'sweet', 'sour'],
    taglineZh: '香濃微苦、淺焙微酸回甘',
    taglineEn: 'Rich, pleasantly bitter, with subtle sweet and sour notes.',
    vibe: '醇厚回甘',
    sensoryProfile: { sweet: 3, savory: 1, tangy: 2, spicy: 0, rich: 7 },
    descriptionZh: '現萃義式無糖黑咖啡散發純粹微苦（bitter）香氣，帶有果香微酸（sour）與回甘香甜（sweet）。',
    descriptionEn: 'Hot brewed black coffee with a clean bitter aroma, subtle sour fruitiness, and a sweet finish.',
    hospitalityIntroEn: 'Here is your Italian black coffee. It has a bold, bitter taste.',
    hospitalityIntroZh: '為您送上義大利黑咖啡，帶有純粹微苦 bitter 風味。',
    quote: 'Italian black coffee awakens the senses.',
    badgeName: 'Black Coffee Master',
    colorTheme: 'from-amber-900 to-stone-900'
  },
  {
    id: 'tom-yum',
    nameZh: '四川麻辣鍋',
    nameEn: 'Sichuan Spicy Hot Pot',
    country: 'China',
    countryZh: '中國四川',
    flag: '🇨🇳',
    keyAdjectives: ['spicy', 'salty', 'oily'],
    taglineZh: '熱氣騰騰、香辣過癮',
    taglineEn: 'Hot, spicy, and deeply satisfying.',
    vibe: '香辣帶勁',
    sensoryProfile: { sweet: 2, savory: 8, tangy: 2, spicy: 10, rich: 7 },
    descriptionZh: '紅辣椒與花椒熬出奔放辛辣（spicy）湯底，紅油（oily）香氣與鹹香（salty）層次十足。',
    descriptionEn: 'Fiery spicy kick, savory salty broth, and rich chili aroma.',
    hospitalityIntroEn: 'Enjoy our Sichuan spicy hot pot! It has a fiery spicy and salty broth.',
    hospitalityIntroZh: '請享用四川麻辣鍋，湯底香辣 spicy 過癮。',
    quote: 'Sichuan hot and spicy pot warms the table.',
    badgeName: 'Spicy Hot Pot Fan',
    colorTheme: 'from-rose-600 to-amber-700',
    imageUrl: sichuanHotPotImg
  }
];

export const SOUL_FOOD_QUESTIONS: SoulFoodQuestQuestion[] = [
  {
    id: 'q1',
    step: 1,
    titleEn: 'Energy & Portion',
    titleZh: '測驗「能量與份量」（Energy & Portion）',
    questionEn: 'How do you recharge on a Friday night?',
    questionZh: '週五晚上的你，最想怎麼充電？',
    options: [
      {
        id: 'q1-a',
        dishId: 'feast-korean-chicken',
        optionImage: questQ1PartyImg,
        personalityTagZh: '大份量、豪邁肉食',
        textZh: '揪團熱鬧聚會',
        textEn: 'Party with friends',
        traitKeyword: 'crispy',
        sensoryWeights: { sweet: 6, savory: 8, tangy: 2, spicy: 7, rich: 8 }
      },
      {
        id: 'q1-b',
        dishId: 'tonkotsu-ramen',
        optionImage: questQ1CouchImg,
        personalityTagZh: '溫暖、療癒系',
        textZh: '獨自窩在沙發',
        textEn: 'Chill solo on the couch',
        traitKeyword: 'salty',
        sensoryWeights: { sweet: 2, savory: 10, tangy: 0, spicy: 1, rich: 9 }
      },
      {
        id: 'q1-c',
        dishId: 'feast-croissant',
        optionImage: questQ1WalkImg,
        personalityTagZh: '清爽、無負擔',
        textZh: '散步流汗放鬆',
        textEn: 'Take a relaxing walk',
        traitKeyword: 'sweet',
        sensoryWeights: { sweet: 6, savory: 3, tangy: 2, spicy: 0, rich: 5 }
      },
      {
        id: 'q1-d',
        dishId: 'feast-tacos',
        optionImage: questQ1StreetsImg,
        personalityTagZh: '多樣、街頭小吃',
        textZh: '隨興街頭探險',
        textEn: 'Explore random streets',
        traitKeyword: 'spicy',
        sensoryWeights: { sweet: 2, savory: 8, tangy: 7, spicy: 7, rich: 5 }
      }
    ]
  },
  {
    id: 'q2',
    step: 2,
    titleEn: 'Senses & Flavor',
    titleZh: '測驗「感官與風味」（Senses & Flavor）',
    questionEn: 'Which magic door would you open?',
    questionZh: '眼前有四扇奇幻大門，你想推開哪一扇？',
    options: [
      {
        id: 'q2-a',
        dishId: 'american-burger',
        optionImage: questQ2CabinImg,
        personalityTagZh: '煙燻、醇厚',
        textZh: '暖爐木香小木屋',
        textEn: 'Cozy wooden cabin',
        traitKeyword: 'juicy',
        sensoryWeights: { sweet: 2, savory: 10, tangy: 2, spicy: 1, rich: 9 }
      },
      {
        id: 'q2-b',
        dishId: 'lemon-tart',
        optionImage: questQ2HarborImg,
        personalityTagZh: '酸爽、開胃',
        textZh: '檸檬海風小港口',
        textEn: 'Breezy lemon harbor',
        traitKeyword: 'sour',
        sensoryWeights: { sweet: 5, savory: 1, tangy: 10, spicy: 0, rich: 2 }
      },
      {
        id: 'q2-c',
        dishId: 'tom-yum',
        optionImage: questQ2SpiceImg,
        personalityTagZh: '辛辣、重香料',
        textZh: '熱鬧異國香料街',
        textEn: 'Vibrant spice market',
        traitKeyword: 'spicy',
        sensoryWeights: { sweet: 2, savory: 8, tangy: 2, spicy: 10, rich: 7 }
      },
      {
        id: 'q2-d',
        dishId: 'french-chocolate-cake',
        optionImage: questQ2GardenImg,
        personalityTagZh: '甘甜、奶香',
        textZh: '陽光午後甜點園',
        textEn: 'Sunny dessert garden',
        traitKeyword: 'sweet',
        sensoryWeights: { sweet: 10, savory: 1, tangy: 1, spicy: 0, rich: 9 }
      }
    ]
  },
  {
    id: 'q3',
    step: 3,
    titleEn: 'Vibe & Culture',
    titleZh: '測驗「個性與文化」（Vibe & Culture）',
    questionEn: 'What is your role in a team?',
    questionZh: '在團隊合作中，你通常是哪種角色？',
    options: [
      {
        id: 'q3-a',
        dishId: 'pepper-bun',
        optionImage: questQ3AnchorImg,
        personalityTagZh: '經典、紮實料理',
        textZh: '穩重可靠的後盾',
        textEn: 'The reliable anchor',
        traitKeyword: 'crispy',
        sensoryWeights: { sweet: 1, savory: 9, tangy: 1, spicy: 2, rich: 8 }
      },
      {
        id: 'q3-b',
        dishId: 'feast-pad-thai',
        optionImage: questQ3CreatorImg,
        personalityTagZh: '精緻、混搭料理',
        textZh: '講究細節的創意家',
        textEn: 'The detail-oriented creator',
        traitKeyword: 'sour',
        sensoryWeights: { sweet: 6, savory: 7, tangy: 7, spicy: 6, rich: 5 }
      },
      {
        id: 'q3-c',
        dishId: 'feast-pizza',
        optionImage: questQ3HypeImg,
        personalityTagZh: '熱情、分享型料理',
        textZh: '帶動氣氛的開心果',
        textEn: 'The hype starter',
        traitKeyword: 'oily',
        sensoryWeights: { sweet: 2, savory: 9, tangy: 4, spicy: 1, rich: 7 }
      },
      {
        id: 'q3-d',
        dishId: 'feast-sushi',
        optionImage: questQ3SolverImg,
        personalityTagZh: '純粹、原味料理',
        textZh: '簡單直接的行動派',
        textEn: 'The direct problem-solver',
        traitKeyword: 'juicy',
        sensoryWeights: { sweet: 4, savory: 8, tangy: 3, spicy: 2, rich: 6 }
      }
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
  A1: {
    id: 'A1',
    nameZh: 'A1',
    nameEn: 'A1',
    cefrLevel: 'A1',
    descriptionZh: 'A1 基礎等級',
    pedagogicalMethod: '基礎字義',
    targetVocabComplexity: '基礎單字',
    questionStyle: '直觀選擇題',
    hintScaffolding: '中文提示',
    passThreshold: 70
  },
  A2: {
    id: 'A2',
    nameZh: 'A2',
    nameEn: 'A2',
    cefrLevel: 'A2',
    descriptionZh: 'A2 初級實務',
    pedagogicalMethod: '情境對話',
    targetVocabComplexity: '餐飲實務單字',
    questionStyle: '情境題',
    hintScaffolding: '語境線索',
    passThreshold: 70
  },
  B1: {
    id: 'B1',
    nameZh: 'B1',
    nameEn: 'B1',
    cefrLevel: 'B1',
    descriptionZh: 'B1 進階專業',
    pedagogicalMethod: '餐飲實務',
    targetVocabComplexity: '專業詞彙',
    questionStyle: '情境題',
    hintScaffolding: '細節線索',
    passThreshold: 75
  },
  B2: {
    id: 'B2',
    nameZh: 'B2',
    nameEn: 'B2',
    cefrLevel: 'B2',
    descriptionZh: 'B2 高階專業',
    pedagogicalMethod: '深度品評',
    targetVocabComplexity: '高階感官詞彙',
    questionStyle: '多維度檢測',
    hintScaffolding: '引導提示',
    passThreshold: 80
  },
  C1: {
    id: 'C1',
    nameZh: 'C1',
    nameEn: 'C1',
    cefrLevel: 'C1',
    descriptionZh: 'C1 流利精通',
    pedagogicalMethod: '專業食評',
    targetVocabComplexity: '精準詞彙',
    questionStyle: '深度評鑑',
    hintScaffolding: '高階提示',
    passThreshold: 85
  }
};

export interface WorldFeastItem {
  id: string;
  nameZh: string;
  nameEn: string;
  countryZh: string;
  flag: string;
  imageUrl: string;
}

export const EXTRA_QUEST_DISHES: SoulFoodDish[] = [
  {
    id: 'feast-pizza',
    nameZh: '瑪格麗特披薩',
    nameEn: 'Neapolitan Pizza',
    country: 'Italy',
    countryZh: '義大利',
    flag: '🇮🇹',
    keyAdjectives: ['crispy', 'salty', 'oily'],
    taglineZh: '窯烤薄脆餅皮、濃郁起司羅勒香',
    taglineEn: 'Wood-fired crispy crust with savory tomato and melted cheese.',
    vibe: '經典窯烤',
    sensoryProfile: { sweet: 2, savory: 9, tangy: 4, spicy: 1, rich: 7 },
    descriptionZh: '高溫窯烤出帶點焦香酥脆（crispy）的餅皮，搭配義式番茄與起司鹹香（salty）濃郁。',
    descriptionEn: 'Wood-fired Neapolitan pizza with a crispy blistered crust and rich salty mozzarella.',
    hospitalityIntroEn: 'Here is our wood-fired pizza! The crust is crispy and the cheese is richly savory.',
    hospitalityIntroZh: '為您送上窯烤瑪格麗特披薩，餅皮酥脆 crispy、起司鹹香濃郁。',
    quote: 'A crispy slice of Neapolitan pizza brings instant Italian warmth.',
    badgeName: 'Crispy Pizza Artisan',
    colorTheme: 'from-red-600 to-amber-700',
    imageUrl: italianPizzaImg
  },
  {
    id: 'feast-sushi',
    nameZh: '綜合握壽司',
    nameEn: 'Nigiri Sushi Platter',
    country: 'Japan',
    countryZh: '日本',
    flag: '🇯🇵',
    keyAdjectives: ['sweet', 'salty', 'juicy'],
    taglineZh: '鮮甜肥美生魚片、微酸醋飯',
    taglineEn: 'Fresh succulent fish over delicately seasoned rice.',
    vibe: '鮮美細緻',
    sensoryProfile: { sweet: 4, savory: 8, tangy: 3, spicy: 2, rich: 6 },
    descriptionZh: '嚴選鮮魚入口甘甜（sweet）多汁（juicy），沾上一點醬油更顯鹹鮮（salty）層次。',
    descriptionEn: 'Fresh sushi nigiri with naturally sweet fish and a savory salty touch of soy sauce.',
    hospitalityIntroEn: 'Enjoy our fresh nigiri sushi! The fish is tender, sweet, and savory.',
    hospitalityIntroZh: '請享用日本綜合握壽司，魚肉鮮甜 juicy、醋飯清爽。',
    quote: 'Fresh sushi celebrates pure ocean sweetness.',
    badgeName: 'Sushi Connoisseur',
    colorTheme: 'from-orange-500 to-stone-800',
    imageUrl: japaneseSushiImg
  },
  {
    id: 'feast-croissant',
    nameZh: '法式奶油可頌',
    nameEn: 'French Butter Croissant',
    country: 'France',
    countryZh: '法國',
    flag: '🇫🇷',
    keyAdjectives: ['crispy', 'sweet', 'oily'],
    taglineZh: '層層酥脆外皮、香甜奶油氣息',
    taglineEn: 'Golden, flaky crispy layers with rich sweet butter aroma.',
    vibe: '法式晨光',
    sensoryProfile: { sweet: 6, savory: 3, tangy: 0, spicy: 0, rich: 8 },
    descriptionZh: '烘烤至金黃酥脆（crispy）的千層酥皮，散發迷人奶油（oily）與淡雅香甜（sweet）滋味。',
    descriptionEn: 'Flaky French pastry with a crispy golden crust and rich sweet butter layers.',
    hospitalityIntroEn: 'Here is a freshly baked croissant. It is wonderfully crispy and lightly sweet.',
    hospitalityIntroZh: '為您送上現烤法式可頌，外層酥脆 crispy、奶香微甜 sweet。',
    quote: 'Every crispy layer of a French croissant melts into pure morning joy.',
    badgeName: 'Bakery Lover',
    colorTheme: 'from-amber-500 to-yellow-700',
    imageUrl: frenchCroissantImg
  },
  {
    id: 'feast-tacos',
    nameZh: '墨西哥塔可餅',
    nameEn: 'Mexican Street Tacos',
    country: 'Mexico',
    countryZh: '墨西哥',
    flag: '🇲🇽',
    keyAdjectives: ['spicy', 'sour', 'juicy'],
    taglineZh: '炭烤肉汁飽滿、萊姆酸爽辛香',
    taglineEn: 'Juicy grilled pork, zesty sour lime, and spicy salsa.',
    vibe: '街頭熱情',
    sensoryProfile: { sweet: 2, savory: 8, tangy: 7, spicy: 7, rich: 5 },
    descriptionZh: '手工玉米餅包入鮮嫩多汁（juicy）烤肉，擠上酸爽（sour）萊姆汁與微辣（spicy）莎莎醬。',
    descriptionEn: 'Vibrant street tacos bursting with juicy grilled meat, sour lime, and spicy salsa.',
    hospitalityIntroEn: 'Try our Mexican street tacos! The pork is juicy with a sour lime and spicy kick.',
    hospitalityIntroZh: '請享用墨西哥塔可餅，烤肉多汁 juicy，搭配酸爽萊姆與香辣醬汁。',
    quote: 'Zesty lime and spicy salsa turn simple tacos into a fiesta.',
    badgeName: 'Street Taco Explorer',
    colorTheme: 'from-emerald-600 to-amber-700',
    imageUrl: mexicanTacosImg
  },
  {
    id: 'feast-pad-thai',
    nameZh: '泰式鮮蝦炒河粉',
    nameEn: 'Thai Pad Thai',
    country: 'Thailand',
    countryZh: '泰國',
    flag: '🇹🇭',
    keyAdjectives: ['sweet', 'sour', 'spicy'],
    taglineZh: '酸甜羅望子醬汁、微辣彈牙河粉',
    taglineEn: 'Balanced sweet, sour tamarind, and gentle spicy kick.',
    vibe: '南洋風味',
    sensoryProfile: { sweet: 6, savory: 7, tangy: 7, spicy: 6, rich: 5 },
    descriptionZh: '經典曼谷街頭美味，完美融合羅望子酸香（sour）、椰糖甘甜（sweet）與辣椒辛香（spicy）。',
    descriptionEn: 'Classic Thai noodles balancing sweet palm sugar, sour lime, and a gentle spicy warmth.',
    hospitalityIntroEn: 'Here is our Thai Pad Thai! It balances sweet, sour, and spicy flavors.',
    hospitalityIntroZh: '為您送上泰式炒河粉，酸 sour 甜 sweet 微辣 spicy 層次豐富。',
    quote: 'Pad Thai is Thailand’s happiest harmony of sweet, sour, and spicy.',
    badgeName: 'Thai Street Chef',
    colorTheme: 'from-amber-600 to-lime-700',
    imageUrl: thaiPadThaiImg
  },
  {
    id: 'feast-korean-chicken',
    nameZh: '韓式洋釀炸雞',
    nameEn: 'Korean Fried Chicken',
    country: 'Korea',
    countryZh: '韓國',
    flag: '🇰🇷',
    keyAdjectives: ['crispy', 'sweet', 'spicy'],
    taglineZh: '雙重酥脆外皮、甜辣蒜香醬汁',
    taglineEn: 'Ultra-crispy glaze coated in sweet and spicy chili sauce.',
    vibe: '甜辣酥脆',
    sensoryProfile: { sweet: 7, savory: 7, tangy: 2, spicy: 8, rich: 7 },
    descriptionZh: '二次油炸造就超酥脆（crispy）口感，裹上濃郁香甜（sweet）又帶勁辛辣（spicy）的洋釀醬。',
    descriptionEn: 'Double-fried for extra crispy crunch, tossed in a sticky sweet and spicy glaze.',
    hospitalityIntroEn: 'Enjoy our Korean fried chicken! It is super crispy, sweet, and spicy.',
    hospitalityIntroZh: '請享用韓式洋釀炸雞，外皮超酥脆 crispy，裹滿甜辣 sweet & spicy 醬汁。',
    quote: 'Crispy, sweet, and spicy Korean chicken is impossible to resist.',
    badgeName: 'Crispy Chicken Fan',
    colorTheme: 'from-rose-600 to-orange-700',
    imageUrl: koreanChickenImg
  },
];

// All 12 photo-backed dishes for the randomized 4-choice first-page quest & passport
export const ALL_QUEST_DISHES: SoulFoodDish[] = [
  SOUL_FOODS[0], // 德國豬腳
  SOUL_FOODS[1], // 美式牛肉漢堡
  SOUL_FOODS[3], // 法式巧克力蛋糕
  SOUL_FOODS[4], // 義大利檸檬水
  SOUL_FOODS[5], // 日式豚骨拉麵
  SOUL_FOODS[7], // 四川麻辣鍋
  ...EXTRA_QUEST_DISHES,
];

export const WORLD_FEAST_GALLERY: WorldFeastItem[] = ALL_QUEST_DISHES.map((d) => ({
  id: d.id,
  nameZh: d.nameZh,
  nameEn: d.nameEn,
  countryZh: d.countryZh,
  flag: d.flag,
  imageUrl: d.imageUrl || '',
}));



