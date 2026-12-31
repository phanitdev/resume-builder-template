<script setup>
import { computed } from 'vue';

const props = defineProps({
  resume: { type: Object, required: true },
  t: {
    type: Object,
    default: () => ({}),
  },
  lang: { type: String, default: 'en' },
});

const skillRateStyle = computed(() =>
  props.resume.skillRateStyle === 'star' ? 'star' : 'line'
);

const languageRateStyle = computed(() =>
  props.resume.languageRateStyle === 'star' ? 'star' : 'line'
);

function normalizeRatedList(list, fallbackStart = 5) {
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

const ratedSkills = computed(() => normalizeRatedList(props.resume.skills, 5));
const ratedLanguages = computed(() => normalizeRatedList(props.resume.languages, 5));
const hasHobbies = computed(() => Boolean(props.resume.hobbies?.length));

const parsedExperiences = computed(() =>
  (props.resume.experiences || []).map((exp) => ({
    ...exp,
    bullets: String(exp.bulletsText || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean),
  }))
);

const labels = computed(() => ({
  languages: props.t?.languages || (props.lang === 'km' ? 'ភាសា' : 'LANGUAGES'),
  skills: props.t?.skills || (props.lang === 'km' ? 'ជំនាញ' : 'SKILLS'),
  hobbies: props.t?.hobbies || (props.lang === 'km' ? 'ចំណង់ចំណូលចិត្ត' : 'HOBBIES'),
  experience: props.t?.experience || (props.lang === 'km' ? 'បទពិសោធន៍ការងារ' : 'EXPERIENCE'),
  education: props.t?.education || (props.lang === 'km' ? 'ការអប់រំ' : 'EDUCATION'),
  projects:
    props.t?.projects ||
    (props.lang === 'km' ? 'វគ្គសិក្សា / គម្រោង' : 'COURSES / PROJECTS'),
  awards: props.t?.awards || (props.lang === 'km' ? 'ពានរង្វាន់' : 'AWARDS'),
  references: props.t?.references || (props.lang === 'km' ? 'អ្នកយោង' : 'REFERENCES'),
}));
</script>

<template>
  <article class="cv-sheet bv-gradient-template" :class="{ 'km-font': lang === 'km' }">
    <aside class="sidebar">
      <div class="avatar-ring">
        <img :src="resume.photo" alt="Profile photo" class="avatar" />
      </div>

      <h1 class="name">
        {{ resume.fullName || `${resume.firstName || ''} ${resume.lastName || ''}`.trim() }}
      </h1>
      <div class="role" v-if="resume.jobTitle">{{ resume.jobTitle }}</div>
      <p class="summary" v-if="resume.summary">{{ resume.summary }}</p>

      <div class="contact">
        <div v-if="resume.phone">{{ resume.phone }}</div>
        <div v-if="resume.email">{{ resume.email }}</div>
        <div v-if="resume.location">{{ resume.location }}</div>
        <div v-if="resume.linkedin">{{ resume.linkedin }}</div>
      </div>

      <section
        v-if="ratedLanguages.length"
        class="side-block"
        :class="{ 'side-divider': ratedSkills.length || hasHobbies }"
      >
        <h3>{{ labels.languages }}</h3>
        <div class="rate-list">
          <div v-for="(lg, i) in ratedLanguages" :key="'lg-' + i" class="rate-row">
            <span class="rate-label">{{ lg.name }}</span>
            <div v-if="languageRateStyle === 'line'" class="rate-line-track">
              <div class="rate-line-fill" :style="{ width: lg.percent + '%' }"></div>
            </div>
            <div v-else class="rate-stars" :aria-label="`${lg.level} out of 5 stars`">
              <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= lg.level }">★</span>
            </div>
          </div>
        </div>
      </section>

      <section
        v-if="ratedSkills.length"
        class="side-block"
        :class="{ 'side-divider': hasHobbies }"
      >
        <h3>{{ labels.skills }}</h3>
        <div class="rate-list">
          <div v-for="(sk, i) in ratedSkills" :key="'sk-' + i" class="rate-row">
            <span class="rate-label">{{ sk.name }}</span>
            <div v-if="skillRateStyle === 'line'" class="rate-line-track">
              <div class="rate-line-fill" :style="{ width: sk.percent + '%' }"></div>
            </div>
            <div v-else class="rate-stars" :aria-label="`${sk.level} out of 5 stars`">
              <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= sk.level }">★</span>
            </div>
          </div>
        </div>
      </section>

      <section v-if="hasHobbies" class="side-block">
        <h3>{{ labels.hobbies }}</h3>
        <ul>
          <li v-for="(h, i) in resume.hobbies" :key="i">{{ h }}</li>
        </ul>
      </section>
    </aside>

    <main class="main">
      <h2 class="grad-title" v-if="parsedExperiences.length">{{ labels.experience }}</h2>
      <div v-for="(exp, i) in parsedExperiences" :key="i" class="entry">
        <strong>{{ exp.role }}</strong>
        <div class="meta">{{ exp.company }} | {{ exp.period }}</div>
        <ul v-if="exp.bullets.length">
          <li v-for="(b, j) in exp.bullets" :key="j">{{ b }}</li>
        </ul>
      </div>

      <h2 class="grad-title" v-if="resume.educations?.length">{{ labels.education }}</h2>
      <div v-for="(edu, i) in resume.educations || []" :key="i" class="entry">
        <strong>{{ edu.degree }} | {{ edu.year }}</strong>
        <div class="meta">{{ edu.school }}</div>
      </div>

      <h2 class="grad-title" v-if="resume.projects?.length">{{ labels.projects }}</h2>
      <ul v-if="resume.projects?.length">
        <li v-for="(prj, i) in resume.projects" :key="i">
          <strong>{{ prj.name }}:</strong> {{ prj.summary }}
        </li>
      </ul>

      <h2 class="grad-title" v-if="resume.awards?.length">{{ labels.awards }}</h2>
      <ul v-if="resume.awards?.length">
        <li v-for="(aw, i) in resume.awards" :key="'aw-' + i">
          <strong>{{ aw.title }}</strong>
          <span v-if="aw.year"> ({{ aw.year }})</span>
          <span v-if="aw.detail"> — {{ aw.detail }}</span>
        </li>
      </ul>

      <h2 class="grad-title" v-if="resume.references?.length">{{ labels.references }}</h2>
      <ul v-if="resume.references?.length">
        <li v-for="(refItem, i) in resume.references" :key="'ref-' + i">
          <strong>{{ refItem.name }}</strong>
          <span v-if="refItem.role"> — {{ refItem.role }}</span>
          <span v-if="refItem.contact"> · {{ refItem.contact }}</span>
        </li>
      </ul>
    </main>
  </article>
</template>

<style scoped>
.cv-sheet {
  width: 210mm;
  min-height: 297mm;
  background: #fff;
  display: grid;
  grid-template-columns: 35% 65%;
  color: #1f2937;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}
.cv-sheet.km-font {
  font-family: 'Kantumruy Pro', 'Noto Sans Khmer', 'Segoe UI', sans-serif;
}
.sidebar {
  background: linear-gradient(180deg, #276496 0%, #6b4999 100%);
  color: #fff;
  padding: 28px 22px;
}
.avatar-ring {
  width: 152px;
  height: 152px;
  border-radius: 50%;
  background: #fff;
  padding: 5px;
  margin: 0 auto 18px;
}
.avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}
.name {
  margin: 0;
  font-size: 15px;
  letter-spacing: 1px;
}
.km-font .name,
.km-font .sidebar h3,
.km-font .grad-title {
  letter-spacing: 0;
    font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif !important;
}
.role {
  font-size: 13px;
  opacity: 0.9;
  margin: 4px 0 14px;
}
.summary,
.contact {
  font-size: 11.8px;
  line-height: 1.55;
  word-break: break-word;
}
.contact {
  border-top: 1px solid rgba(255, 255, 255, 0.35);
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
  padding: 12px 0;
  margin: 14px 0;
}
.side-block {
  margin-top: 14px;
}
.side-divider {
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
}
.sidebar h3 {
  font-size: 13px;
  letter-spacing: 1.5px;
  margin: 0 0 8px;
}
.sidebar ul {
  margin: 0;
  padding-left: 18px;
  font-size: 12px;
  line-height: 1.65;
}
.rate-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.rate-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.rate-label {
  font-size: 11.8px;
  color: #f8fafc;
}
.rate-line-track {
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.25);
  overflow: hidden;
}
.rate-line-fill {
  height: 100%;
  background: #ffffff;
  border-radius: 999px;
}
.rate-stars {
  display: flex;
  gap: 3px;
  font-size: 13px;
  line-height: 1;
}
.star {
  color: rgba(255, 255, 255, 0.28);
}
.star.filled {
  color: #facc15;
}
.main {
  padding: 28px 32px;
}
.grad-title {
  margin: 18px 0 10px;
  font-size: 20px;
  letter-spacing: 1.5px;
  background: linear-gradient(90deg, #276496, #7a4c9e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.grad-title:first-child {
  margin-top: 0;
}
.entry {
  margin-bottom: 14px;
  font-size: 12px;
  break-inside: avoid;
}
.meta {
  color: #4b5563;
  font-size: 11.5px;
  margin-bottom: 4px;
}
.main ul {
  margin: 4px 0 0;
  padding-left: 18px;
  font-size: 12px;
  line-height: 1.6;
}

@media print {
  .cv-sheet {
    box-shadow: none;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>