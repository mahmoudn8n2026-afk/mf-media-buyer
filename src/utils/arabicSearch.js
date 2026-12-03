export function normalizeArabic(text = '') {
  return String(text)
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // Strip Tashkeel
    .replace(/\u0640/g, '') // Strip Tatweel
    .replace(/[أإآ]/g, 'ا') // Unify Alef
    .replace(/ى/g, 'ي') // Unify Ya
    .replace(/ة/g, 'ه') // Unify Ta Marbuta
    .replace(/\s+/g, ' ')
    .trim();
}

function getArabicConsonantSkeleton(word) {
  let w = normalizeArabic(word);
  if (w.startsWith('ال') && w.length > 4) {
    w = w.slice(2);
  }
  // Remove weak Arabic vowel letters to connect singular/broken-plural forms (e.g. مقياس <-> المقاييس)
  return w.replace(/[اوي]/g, '');
}

export function matchesArabicSearch(haystack, query) {
  if (!query || !query.trim()) return true;
  const normHay = normalizeArabic(haystack);
  const normQuery = normalizeArabic(query);

  if (normHay.includes(normQuery)) return true;

  // Token-level check including Arabic consonant skeleton for broken plurals
  const queryTokens = normQuery.split(' ').filter(Boolean);
  const hayTokens = normHay.split(/[^\p{L}\p{N}_-]+/u).filter(Boolean);

  return queryTokens.every((qt) => {
    if (normHay.includes(qt)) return true;
    // Strip leading "ال" from query token too
    const qtClean = qt.startsWith('ال') && qt.length > 4 ? qt.slice(2) : qt;
    if (normHay.includes(qtClean)) return true;
    if (qtClean.length >= 4 && /[\u0621-\u064A]/.test(qtClean)) {
      const qSkel = getArabicConsonantSkeleton(qtClean);
      if (qSkel.length >= 3) {
        return hayTokens.some((ht) => {
          const hSkel = getArabicConsonantSkeleton(ht);
          return hSkel === qSkel || (hSkel.length >= 3 && hSkel.includes(qSkel));
        });
      }
    }
    return false;
  });
}
