import { describe, it, expect } from 'vitest';
import { calculateBacScore, getScoreGradeLabel } from './quizUtils';

describe('Quiz Logic Utilities', () => {
  describe('calculateBacScore', () => {
    it('returns 0 if total is 0', () => {
      expect(calculateBacScore(5, 0)).toBe(0);
    });

    it('calculates 20/20 for perfect score', () => {
      expect(calculateBacScore(10, 10)).toBe(20);
    });

    it('calculates 10/20 for 50% correct', () => {
      expect(calculateBacScore(5, 10)).toBe(10);
    });

    it('returns 0 for no correct answers', () => {
      expect(calculateBacScore(0, 10)).toBe(0);
    });
  });

  describe('getScoreGradeLabel', () => {
    it('returns Excellent for scores >= 16', () => {
      expect(getScoreGradeLabel(16)).toBe('Excellent');
      expect(getScoreGradeLabel(20)).toBe('Excellent');
    });

    it('returns Good for scores between 10 and 15.9', () => {
      expect(getScoreGradeLabel(10)).toBe('Good');
      expect(getScoreGradeLabel(15.9)).toBe('Good');
    });

    it('returns Needs Review for scores < 10', () => {
      expect(getScoreGradeLabel(0)).toBe('Needs Review');
      expect(getScoreGradeLabel(9.9)).toBe('Needs Review');
    });
  });
});
