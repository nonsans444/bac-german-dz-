/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Calculates the BAC score based on correct answers and total questions.
 * Max score is 20.
 */
export function calculateBacScore(correctCount: number, totalCount: number): number {
  if (totalCount === 0) return 0;
  return (correctCount / totalCount) * 20;
}

/**
 * Returns a CSS class name or label based on the score threshold.
 */
export function getScoreGradeLabel(score: number): 'Excellent' | 'Good' | 'Needs Review' {
  if (score >= 16) return 'Excellent';
  if (score >= 10) return 'Good';
  return 'Needs Review';
}

/**
 * Formats a Firestore timestamp or JS date to a readable string.
 */
export function formatDate(date: any): string {
  if (!date) return 'N/A';
  const d = date.toDate ? date.toDate() : new Date(date);
  return d.toLocaleDateString();
}
