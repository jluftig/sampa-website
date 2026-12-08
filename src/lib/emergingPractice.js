// The only user-visible product name.
export const EMERGING_PRACTICE_NAME = 'SAMPA Emerging Practice Quarterly';

export const EMERGING_PRACTICE_ISSUE_DESCRIPTION =
  `This issue of ${EMERGING_PRACTICE_NAME}: a new outpatient case series, a systematic review, inpatient approaches and a cautionary case on moving people from methadone to long-acting injectable bup.`;

const STORED_PRODUCT_NAME = /SAMPA Emerging Practices? (?:Monthly|Quarterly)/g;

export function applyEmergingPracticeName(value) {
  return String(value ?? '').replace(STORED_PRODUCT_NAME, EMERGING_PRACTICE_NAME);
}
