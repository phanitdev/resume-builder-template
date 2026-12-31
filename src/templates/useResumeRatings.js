import { computed } from 'vue';

export function normalizeRatedList(list, fallbackStart = 5) {
  return (list || [])
    .map((entry, idx) => {
      if (typeof entry === 'string') {
        const level = Math.max(1, Math.min(5, fallbackStart - Math.floor(idx / 2)));
        return { name: entry, level, percent: level * 20 };
      }
      const name = String(entry?.name ?? entry?.label ?? '').trim();
      const level = Math.max(1, Math.min(5, Number(entry?.level ?? entry?.stars ?? 4) || 4));
      return { name, level, percent: level * 20 };
    })
    .filter((item) => item.name.length > 0);
}

export function useResumeRatings(resumeRef) {
  const skillRateStyle = computed(() =>
    resumeRef.value?.skillRateStyle === 'star' ? 'star' : 'line'
  );

  const languageRateStyle = computed(() =>
    resumeRef.value?.languageRateStyle === 'star' ? 'star' : 'line'
  );

  const ratedLanguages = computed(() =>
    normalizeRatedList(resumeRef.value?.languages, 5)
  );

  const ratedSkills = computed(() =>
    normalizeRatedList(resumeRef.value?.skills, 5)
  );

  const hasHobbies = computed(() => Boolean(resumeRef.value?.hobbies?.length));

  return {
    skillRateStyle,
    languageRateStyle,
    ratedLanguages,
    ratedSkills,
    hasHobbies,
  };
}