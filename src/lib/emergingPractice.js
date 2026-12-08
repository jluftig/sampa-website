// Publication name. Subscription labels use SAMPA_EMERGING_PRACTICE_NAME,
// the same SAMPA prefix as SAMPA Daily News Roundup and SAMPA Weekly Newsletter.
export const EMERGING_PRACTICE_NAME = 'Quarterly Emerging Practice Review';

export const SAMPA_EMERGING_PRACTICE_NAME = `SAMPA ${EMERGING_PRACTICE_NAME}`;

export const EMERGING_PRACTICE_ISSUE_DESCRIPTION =
  `This issue of the ${EMERGING_PRACTICE_NAME}: a new outpatient case series, a systematic review, inpatient approaches and a cautionary case on moving people from methadone to long-acting injectable bup.`;

const STORED_PRODUCT_NAME = /SAMPA Emerging Practices? (?:Monthly|Quarterly)/g;

export function applyEmergingPracticeName(value) {
  return String(value ?? '').replace(STORED_PRODUCT_NAME, EMERGING_PRACTICE_NAME);
}
