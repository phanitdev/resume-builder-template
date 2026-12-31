<script setup>
import { computed } from 'vue';

const props = defineProps({
  resume: { type: Object, required: true },
  t: {
    type: Object,
    default: () => ({
      experience: 'Experience',
      education: 'Education',
      skills: 'Skill Highlights',
      languages: 'Languages',
      hobbies: 'Hobbies',
      projects: 'Projects / Courses',
      awards: 'Awards',
      references: 'References',
    }),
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

const ratedLanguages = computed(() => normalizeRatedList(props.resume.languages, 5));
const ratedSkills = computed(() => normalizeRatedList(props.resume.skills, 5));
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
  skills: props.t?.skills || (props.lang === 'km' ? 'ជំនាញ' : 'SKILL HIGHLIGHTS'),
  hobbies: props.t?.hobbies || (props.lang === 'km' ? 'ចំណង់ចំណូលចិត្ត' : 'HOBBIES'),
  experience: props.t?.experience || (props.lang === 'km' ? 'បទពិសោធន៍ការងារ' : 'EXPERIENCE'),
  education: props.t?.education || (props.lang === 'km' ? 'ការអប់រំ' : 'EDUCATION'),
  projects: props.t?.projects || (props.lang === 'km' ? 'គម្រោង' : 'PROJECTS / COURSES'),
  awards: props.t?.awards || (props.lang === 'km' ? 'ពានរង្វាន់' : 'AWARDS'),
  references: props.t?.references || (props.lang === 'km' ? 'អ្នកយោង' : 'REFERENCES'),
}));
</script>

<template>
  <article class="cv-sheet indigo-band-template" :class="{ 'km-font': lang === 'km' }">
    <aside class="sidebar">
      <img :src="resume.photo" alt="Profile photo" class="avatar" />

      <div class="strip" v-if="resume.phone">{{ resume.phone }}</div>
      <div class="strip alt" v-if="resume.email">{{ resume.email }}</div>
      <div class="strip" v-if="resume.location">{{ resume.location }}</div>
      <div class="strip alt" v-if="resume.linkedin">{{ resume.linkedin }}</div>

      <div class="bio" v-if="resume.summary">
        <h3 v-if="resume.jobTitle">{{ resume.jobTitle }}</h3>
        <p>{{ resume.summary }}</p>
      </div>

      <section
        v-if="ratedLanguages.length"
        class="side-sec"
        :class="{ 'side-divider': ratedSkills.length || hasHobbies }"
      >
        <div class="band">{{ labels.languages }}</div>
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
        class="side-sec"
        :class="{ 'side-divider': hasHobbies }"
      >
        <div class="band">{{ labels.skills }}</div>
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

      <section v-if="hasHobbies" class="side-sec">
        <div class="band">{{ labels.hobbies }}</div>
        <ul class="side-list">
          <li v-for="(h, i) in resume.hobbies" :key="'hb-' + i">{{ h }}</li>
        </ul>
      </section>
    </aside>

    <main class="main">
      <h1 class="name">{{ resume.fullName || `${resume.firstName} ${resume.lastName}` }}</h1>

      <div class="band" v-if="parsedExperiences.length">{{ labels.experience }}</div>
      <div v-for="(exp, i) in parsedExperiences" :key="'exp-' + i" class="entry">
        <strong>{{ exp.role }}</strong>
        <div class="meta">{{ exp.company }} | {{ exp.period }}</div>
        <ul v-if="exp.bullets.length">
          <li v-for="(b, j) in exp.bullets" :key="'b-' + j">{{ b }}</li>
        </ul>
      </div>

      <div class="band" v-if="resume.educations?.length">{{ labels.education }}</div>
      <div v-for="(edu, i) in resume.educations || []" :key="'edu-' + i" class="entry">
        <strong>{{ edu.degree }} | {{ edu.year }}</strong>
        <div class="meta">{{ edu.school }}</div>
      </div>

      <div class="band" v-if="resume.projects?.length">{{ labels.projects }}</div>
      <ul class="main-list" v-if="resume.projects?.length">
        <li v-for="(prj, i) in resume.projects" :key="'prj-' + i">
          <strong>{{ prj.name }}:</strong> {{ prj.summary }}
        </li>
      </ul>

      <div class="band" v-if="resume.awards?.length">{{ labels.awards }}</div>
      <ul class="main-list" v-if="resume.awards?.length">
        <li v-for="(aw, i) in resume.awards" :key="'aw-' + i">
          <strong>{{ aw.title }}</strong>
          <span v-if="aw.year"> ({{ aw.year }})</span>
          <span v-if="aw.detail"> — {{ aw.detail }}</span>
        </li>
      </ul>

      <div class="band" v-if="resume.references?.length">{{ labels.references }}</div>
      <ul class="main-list" v-if="resume.references?.length">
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
  grid-template-columns: 34% 66%;
  color: #1e293b;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}
.cv-sheet.km-font {
  font-family: 'Kantumruy Pro', 'Noto Sans Khmer', 'Segoe UI', sans-serif;
}
.sidebar {
  background: #23275a;
  color: #fff;
  padding: 26px 0;
}
.avatar {
  width: 148px;
  height: 148px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  margin: 0 auto 22px;
  border: 4px solid #cbd5e1;
}
.strip {
  background: #4b658d;
  padding: 9px 18px;
  font-size: 11.5px;
  word-break: break-word;
}
.strip.alt {
  background: #23275a;
}
.bio {
  padding: 18px;
  font-size: 11.8px;
  line-height: 1.55;
}
.bio h3 {
  margin: 0 0 8px;
  font-size: 14px;
}
.side-sec {
  margin-top: 4px;
}
.side-divider {
  padding-bottom: 16px;
  margin-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
}
.band {
  background: #4b658d;
  color: #fff;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  padding: 8px 18px;
  margin: 14px 0 10px;
}
.km-font .band {
  letter-spacing: 0;
  text-transform: none;
}
.rate-list {
  padding: 0 18px;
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
.side-list {
  padding: 0 18px 0 32px;
  margin: 0;
  font-size: 12px;
  line-height: 1.7;
}
.main {
  padding: 26px 26px 26px 0;
}
.name {
  margin: 0 0 14px 24px;
  font-size: 15px;
  letter-spacing: 1.5px;
  color: #23275a;
}
.km-font .name {
  letter-spacing: 0;
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif !important;
}
.main .band {
  background: #e2e8f0;
  color: #23275a;
  margin-left: 0;
  padding-left: 24px;
}
.entry {
  padding: 0 12px 10px 24px;
  font-size: 12px;
  break-inside: avoid;
}
.meta {
  color: #475569;
  font-size: 11.5px;
  margin-bottom: 4px;
}
.main-list {
  padding: 0 12px 0 42px;
  margin: 0 0 10px;
  font-size: 12px;
  line-height: 1.6;
}
</style>