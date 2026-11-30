export type Sex = 'male' | 'female';

export type BmrInput = {
  sex: Sex;
  weightKg: number;
  heightCm: number;
  ageYears: number;
};

/**
 * Basal metabolic rate (kcal/day) using the Mifflin-St Jeor equation:
 *   10 * weight(kg) + 6.25 * height(cm) - 5 * age(years) + s
 * where s = +5 for men and -161 for women.
 */
export function calculateBmr({ sex, weightKg, heightCm, ageYears }: BmrInput): number {
  const sexOffset = sex === 'male' ? 5 : -161;
  return 10 * weightKg + 6.25 * heightCm - 5 * ageYears + sexOffset;
}
