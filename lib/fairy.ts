export function calculateFairyIndex(
  toon: any,
  selectedMood: string
) {
  // 취향 적합도
  const moodScore =
    toon.tags.includes(selectedMood) ? 30 : 0;

  return (
    toon.reopenRate * 0.35 +
    toon.completeRate * 0.25 +
    toon.saveRate * 0.2 +
    toon.supporters * 0.2 +
    moodScore
  );
}