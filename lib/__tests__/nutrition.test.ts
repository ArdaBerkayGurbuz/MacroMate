import { calculateBmr } from '../nutrition';

describe('calculateBmr (Mifflin-St Jeor)', () => {
  it('calculates BMR for a man', () => {
    // 10*80 + 6.25*180 - 5*30 + 5 = 1780
    expect(calculateBmr({ sex: 'male', weightKg: 80, heightCm: 180, ageYears: 30 })).toBeCloseTo(
      1780,
    );
  });

  it('calculates BMR for a woman', () => {
    // 10*60 + 6.25*165 - 5*25 - 161 = 1345.25
    expect(calculateBmr({ sex: 'female', weightKg: 60, heightCm: 165, ageYears: 25 })).toBeCloseTo(
      1345.25,
    );
  });
});
