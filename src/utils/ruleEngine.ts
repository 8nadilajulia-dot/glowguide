import {
  FACE_SHAPE_QUESTIONS,
  SKIN_TYPE_QUESTIONS,
  type QuizQuestion,
} from '../data/analysisData';
import { PRODUCTS } from '../data/products';
import type { FaceShape, Product, SkinConcern, SkinType, Undertone } from '../types';

/**
 * Sistem Penilaian Berbasis Aturan (Rule-Based System)
 * Menghitung skor kumulatif dari jawaban kuesioner dan menentukan kategori dominan.
 */
function evaluateRuleBasedQuiz<T extends string>(
  questions: QuizQuestion[],
  answers: Record<string, string>,
  fallback: T
): { result: T; scores: Record<string, number> } {
  const scores: Record<string, number> = {};

  for (const q of questions) {
    const selectedOptionId = answers[q.id];
    const option = q.options.find((opt) => opt.id === selectedOptionId);
    if (!option) continue;

    for (const [category, points] of Object.entries(option.scores)) {
      scores[category] = (scores[category] || 0) + points;
    }
  }

  let bestCategory: T = fallback;
  let bestScore = -1;

  for (const [category, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score;
      bestCategory = category as T;
    }
  }

  return { result: bestCategory, scores };
}

export function evaluateSkinType(answers: Record<string, string>): {
  skinType: SkinType;
  scores: Record<string, number>;
} {
  // Aturan khusus: jika pengguna menjawab sangat reaktif pada Q5 dan Q1 terasa perih/merah,
  // prioritaskan Kulit Sensitif agar rekomendasi produk tetap aman dan lembut.
  const { result, scores } = evaluateRuleBasedQuiz<SkinType>(
    SKIN_TYPE_QUESTIONS,
    answers,
    'Kulit Normal'
  );

  if (answers.q5 === 'q5-very' && (scores['Kulit Sensitif'] || 0) >= 4) {
    return { skinType: 'Kulit Sensitif', scores };
  }

  return { skinType: result, scores };
}

export function evaluateFaceShape(answers: Record<string, string>): {
  faceShape: FaceShape;
  scores: Record<string, number>;
} {
  const { result, scores } = evaluateRuleBasedQuiz<FaceShape>(
    FACE_SHAPE_QUESTIONS,
    answers,
    'Oval'
  );
  return { faceShape: result, scores };
}

export function getRecommendedSkincare(
  skinType?: SkinType,
  concerns: SkinConcern[] = []
): Product[] {
  const skincareProducts = PRODUCTS.filter((p) => p.type === 'skincare');

  return skincareProducts
    .map((product) => {
      let score = 0;
      if (skinType && product.suitableSkinTypes.includes(skinType)) {
        score += 3;
      }
      for (const concern of concerns) {
        if (product.targetConcerns.includes(concern)) {
          score += 2;
        }
      }
      return { product, score };
    })
    .sort((a, b) => b.score - a.score || a.product.price - b.product.price)
    .map((item) => item.product);
}

export function getRecommendedMakeup(
  skinType?: SkinType,
  undertone?: Undertone
): Product[] {
  const makeupProducts = PRODUCTS.filter((p) => p.type === 'makeup');

  return makeupProducts
    .map((product) => {
      let score = 0;
      if (skinType && product.suitableSkinTypes.includes(skinType)) {
        score += 2;
      }
      if (
        undertone &&
        product.suitableUndertones &&
        product.suitableUndertones.includes(undertone)
      ) {
        score += 2;
      }
      return { product, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((item) => item.product);
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}
