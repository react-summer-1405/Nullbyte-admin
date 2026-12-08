const normalizeText = (text) => {
  return text
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\u064B-\u065F]/g, "")
    .replace(/[\u200c\u200f]/g, " ")
    .replace(/[؟?!.,،؛:()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const synonyms = {
  "تصویر": "عکس",
  "عوض": "تغییر",
  "عوض کردن": "تغییر",
  "تغییر دادن": "تغییر",
  "حساب کاربری": "پروفایل",
  "حساب کاربریم": "پروفایل",
  "تصویر کاربری": "عکس پروفایل",
  "عکس کاربری": "عکس پروفایل",
  "عکس شخصی": "عکس پروفایل",
  "عکس حساب": "عکس پروفایل",
  "تصویر حساب": "عکس پروفایل",
  "تصویر شخصی": "عکس پروفایل",
  "عکس کاربر": "عکس پروفایل",
  "چطوری": "چطور",
  "چگونه": "چطور",
  "چجوری": "چطور",
};

const stopWords = [
  "چطور", "چرا", "چگونه", "چطوری", "چجوری",
  "من", "ما", "میخوام", "میخواهم",
  "میتونم", "میتوانم", "کنم", "کنیم",
  "کردن", "رو", "را", "از", "به", "در",
  "برای", "با", "و", "که", "این", "اون",
  "آن", "یک", "لطفا", "میشه", "میشود",
];

const normalizeWithSynonyms = (text) => {
  let normalized = normalizeText(text);

  const phraseSynonyms = Object.entries(synonyms)
    .filter(([key]) => key.includes(" "))
    .sort((a, b) => b[0].length - a[0].length);

  for (const [word, replacement] of phraseSynonyms) {
    normalized = normalized.replaceAll(word, replacement);
  }

  return normalized
    .split(" ")
    .map((word) => synonyms[word] || word)
    .join(" ");
};

const getMeaningfulWords = (text) => {
  return normalizeWithSynonyms(text)
    .split(" ")
    .filter((word) => word && !stopWords.includes(word));
};

const calculateScore = (messageWords, keywordWords) => {
  if (!messageWords.length || !keywordWords.length) {
    return 0;
  }

  const matchedWords = keywordWords.filter((word) =>
    messageWords.includes(word)
  );

  if (!matchedWords.length) {
    return 0;
  }

  if (keywordWords.length === 1 && messageWords.length > 2) {
    return 0;
  }

  const keywordCoverage =
    matchedWords.length / keywordWords.length;

  const messageCoverage =
    matchedWords.length / messageWords.length;

  return keywordCoverage * 0.7 + messageCoverage * 0.3;
};

const findBestMatch = (message, knowledge) => {
  const normalizedMessage = normalizeWithSynonyms(message);

  const greetings = knowledge.greetings.keywords || [];

  const isGreeting = greetings.some(
    (keyword) =>
      normalizedMessage === normalizeWithSynonyms(keyword)
  );

  if (isGreeting) {
    const responses = knowledge.greetings.responses;

    return {
      response:
        responses[Math.floor(Math.random() * responses.length)],
    };
  }

  const messageWords = getMeaningfulWords(message);

  let bestMatch = null;
  let highestScore = 0;

  for (const category of Object.values(knowledge.categories)) {
    for (const item of category.items) {
      const keywords = item.keywords || [];

      let itemBestScore = 0;

      for (const keyword of keywords) {
        const normalizedKeyword =
          normalizeWithSynonyms(keyword);

        const keywordWords = getMeaningfulWords(keyword);

        let score = calculateScore(
          messageWords,
          keywordWords
        );

        if (
          normalizedMessage.includes(normalizedKeyword) &&
          normalizedKeyword.length > 2
        ) {
          score = Math.max(score, 1);
        }

        itemBestScore = Math.max(itemBestScore, score);
      }

      if (itemBestScore > highestScore) {
        highestScore = itemBestScore;
        bestMatch = item;
      }
    }
  }

  const minimumScore = 0.55;

  return highestScore >= minimumScore ? bestMatch : null;
};

module.exports = {
  normalizeText,
  findBestMatch,
};