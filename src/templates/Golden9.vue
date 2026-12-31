<script setup>
import { computed } from 'vue';

const props = defineProps({
  resume: { type: Object, required: true },
  t: {
    type: Object,
    default: () => ({
      skills: 'SKILLS',
      languages: 'LANGUAGES',
      hobbies: 'HOBBIES',
      experience: 'EXPERIENCE',
      projects: 'PROJECTS',
      education: 'EDUCATION',
      awards: 'AWARDS',
      references: 'REFERENCES',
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

const firstNameDisplay = computed(() => {
  if (props.resume.firstName?.trim()) return props.resume.firstName.trim();
  const parts = String(props.resume.fullName || '').trim().split(/\s+/);
  return parts[0] || 'JOHN';
});

const lastNameDisplay = computed(() => {
  if (props.resume.lastName?.trim()) return props.resume.lastName.trim();
  const parts = String(props.resume.fullName || '').trim().split(/\s+/);
  return parts.slice(1).join(' ') || 'Dev';
});

const labels = computed(() => ({
  languages: props.t?.languages || (props.lang === 'km' ? 'ភាសា' : 'LANGUAGES'),
  skills: props.t?.skills || (props.lang === 'km' ? 'ជំនាញ' : 'SKILLS'),
  hobbies: props.t?.hobbies || (props.lang === 'km' ? 'ចំណង់ចំណូលចិត្ត' : 'HOBBIES'),
  experience: props.t?.experience || (props.lang === 'km' ? 'បទពិសោធន៍ការងារ' : 'EXPERIENCE'),
  projects: props.t?.projects || (props.lang === 'km' ? 'គម្រោង' : 'PROJECTS'),
  education: props.t?.education || (props.lang === 'km' ? 'ការអប់រំ' : 'EDUCATION'),
  awards: props.t?.awards || (props.lang === 'km' ? 'ពានរង្វាន់' : 'AWARDS'),
  references: props.t?.references || (props.lang === 'km' ? 'អ្នកយោង' : 'REFERENCES'),
}));
</script>

<template>
  <article class="cv-sheet golden9-sheet" :class="{ 'km-font': lang === 'km' }">
    <header class="cv-header">
      <div class="avatar-ring">
        <img :src="resume.photo" alt="Profile photo" class="avatar" />
      </div>

      <div class="header-content">
        <h1 class="cv-name">
          <span class="gold">{{ firstNameDisplay }}</span>
          <span class="gold">{{ lastNameDisplay }}</span>
        </h1>
        <div class="cv-role" v-if="resume.jobTitle">{{ resume.jobTitle }}</div>
        <p class="cv-summary" v-if="resume.summary">{{ resume.summary }}</p>
      </div>

      <div class="ribbon-shadow" aria-hidden="true"></div>
      <div class="ribbon-main" aria-hidden="true"></div>
    </header>

    <div class="cv-body">
      <aside class="cv-left">
        <ul class="contact-list">
          <li v-if="resume.phone">
            <span class="ico">📞</span>
            <span>{{ resume.phone }}</span>
          </li>
          <li v-if="resume.email">
            <span class="ico">✉️</span>
            <span>{{ resume.email }}</span>
          </li>
          <li v-if="resume.location">
            <span class="ico">📍</span>
            <span>{{ resume.location }}</span>
          </li>
          <li v-if="resume.linkedin">
            <span class="ico-li">in</span>
            <span>{{ resume.linkedin }}</span>
          </li>
        </ul>

        <section
          class="side-sec"
          :class="{ 'side-divider': ratedSkills.length || hasHobbies }"
          v-if="ratedLanguages.length"
        >
          <div class="pill-title pill-outline">{{ labels.languages }}</div>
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
          class="side-sec"
          :class="{ 'side-divider': hasHobbies }"
          v-if="ratedSkills.length"
        >
          <div class="pill-title pill-outline">{{ labels.skills }}</div>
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

        <section class="side-sec" v-if="hasHobbies">
          <div class="pill-title pill-outline">{{ labels.hobbies }}</div>
          <ul class="bullet-list">
            <li v-for="(hobby, i) in resume.hobbies" :key="'hb-' + i">{{ hobby }}</li>
          </ul>
        </section>
      </aside>

      <main class="cv-right">
        <section class="main-sec" v-if="parsedExperiences.length">
          <div class="pill-title pill-solid">{{ labels.experience }}</div>
          <div v-for="(exp, i) in parsedExperiences" :key="'exp-' + i" class="entry">
            <h3 class="entry-title">{{ exp.role }}</h3>
            <div class="entry-meta">
              {{ exp.company }}
              <span v-if="exp.company && exp.period"> || </span>
              {{ exp.period }}
            </div>
            <ul class="bullet-list dark" v-if="exp.bullets.length">
              <li v-for="(b, j) in exp.bullets" :key="'b-' + j">{{ b }}</li>
            </ul>
          </div>
        </section>

        <section class="main-sec" v-if="resume.projects?.length">
          <div class="pill-title pill-solid">{{ labels.projects }}</div>
          <div v-for="(prj, i) in resume.projects" :key="'prj-' + i" class="entry">
            <h3 class="entry-title">{{ prj.name }}</h3>
            <div class="entry-meta" v-if="prj.tech">{{ prj.tech }}</div>
            <p class="entry-text" v-if="prj.summary">{{ prj.summary }}</p>
          </div>
        </section>

        <section class="main-sec" v-if="resume.educations?.length">
          <div class="pill-title pill-solid">{{ labels.education }}</div>
          <div v-for="(edu, i) in resume.educations" :key="'edu-' + i" class="entry">
            <div class="edu-line">
              <strong>{{ edu.degree }}</strong>
              <span v-if="edu.year"> | {{ edu.year }}</span>
            </div>
            <div class="entry-meta" v-if="edu.school">{{ edu.school }}</div>
          </div>
        </section>

        <section class="main-sec" v-if="resume.awards?.length">
          <div class="pill-title pill-solid">{{ labels.awards }}</div>
          <div v-for="(aw, i) in resume.awards" :key="'aw-' + i" class="entry">
            <div class="edu-line">
              <strong>{{ aw.title }}</strong>
              <span v-if="aw.year"> | {{ aw.year }}</span>
            </div>
            <div class="entry-meta" v-if="aw.detail">{{ aw.detail }}</div>
          </div>
        </section>

        <section class="main-sec" v-if="resume.references?.length">
          <div class="pill-title pill-solid">{{ labels.references }}</div>
          <div v-for="(refItem, i) in resume.references" :key="'ref-' + i" class="entry">
            <h3 class="entry-title">{{ refItem.name }}</h3>
            <div class="entry-meta" v-if="refItem.role">{{ refItem.role }}</div>
            <div class="entry-meta" v-if="refItem.contact">{{ refItem.contact }}</div>
          </div>
        </section>
      </main>
    </div>

    <footer class="cv-footer"></footer>
  </article>
</template>

<style scoped>
.cv-sheet.golden9-sheet {
  width: 100%;
  min-height: 297mm;
  background: #ffffff;
  color: #0f172a;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.35);
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}

.cv-sheet.km-font {
  font-family: 'Kantumruy Pro', 'Noto Sans Khmer', 'Segoe UI', sans-serif;
}

.cv-header {
  position: relative;
  background: #173c45;
  color: #f8fafc;
  padding: 28px 34px 58px;
  display: grid;
  grid-template-columns: 156px 1fr;
  gap: 26px;
  align-items: center;
}

.avatar-ring {
  position: relative;
  z-index: 3;
  width: 156px;
  height: 156px;
  border-radius: 50%;
  padding: 5px;
  background: #b88e46;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.25);
}

.avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  background: #cbd5e1;
}

.header-content {
  position: relative;
  z-index: 3;
  min-width: 0;
}

.cv-name {
  margin: 0;
  font-size: 36px;
  line-height: 1.08;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.km-font .cv-name {
  letter-spacing: 0;
  text-transform: none;
}

.cv-name .gold {
  color: #c59b52;
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif !important;
}

.cv-role {
  margin-top: 6px;
  font-size: 16px;
  font-weight: 600;
  color: #e2e8f0;
}

.cv-summary {
  margin: 10px 0 0;
  font-size: 13px;
  line-height: 1.55;
  color: #d6e4e8;
  max-width: 72ch;
}

.ribbon-shadow {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -14px;
  height: 46px;
  background: #8d6a30;
  clip-path: polygon(0 16%, 100% 66%, 100% 100%, 0 60%);
  z-index: 1;
}

.ribbon-main {
  position: absolute;
  left: 196px;
  right: 0;
  bottom: -24px;
  height: 54px;
  background: #c59b52;
  clip-path: polygon(0 0, 14% 52%, 100% 16%, 100% 64%, 11% 100%, 0 58%);
  z-index: 2;
}

.cv-body {
  display: grid;
  grid-template-columns: 34% 66%;
  flex: 1;
}

.cv-left {
  background: #173c45;
  color: #f1f5f9;
  padding: 32px 22px 28px;
}

.contact-list {
  list-style: none;
  padding: 0;
  margin: 0 0 26px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 13px;
}

.contact-list li {
  display: flex;
  align-items: center;
  gap: 12px;
  word-break: break-word;
}

.ico {
  font-size: 15px;
  width: 22px;
  text-align: center;
}

.ico-li {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  background: #f1f5f9;
  color: #173c45;
  font-weight: 800;
  font-size: 12px;
}

.side-sec {
  margin-top: 24px;
}

.side-divider {
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
}

.pill-title {
  text-align: center;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 2.2px;
  text-transform: uppercase;
  padding: 8px 20px;
  border-radius: 999px;
}

.km-font .pill-title {
  letter-spacing: 0;
  text-transform: none;
}

.pill-outline {
  border: 2px solid #c59b52;
  color: #ffffff;
  margin: 0 auto 14px;
  max-width: 240px;
}

.pill-solid {
  background: #b88e46;
  color: #ffffff;
  margin: 0 auto 18px;
  max-width: 360px;
}

.rate-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.rate-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.rate-label {
  font-size: 12.5px;
  color: #f1f5f9;
}

.rate-line-track {
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.25);
  overflow: hidden;
}

.rate-line-fill {
  height: 100%;
  background: #c59b52;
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

.bullet-list {
  margin: 0;
  padding-left: 18px;
  font-size: 13px;
  line-height: 1.7;
  color: #e2e8f0;
}

.bullet-list.dark {
  color: #1e293b;
}

.cv-right {
  background: #ffffff;
  padding: 36px 34px 32px;
  color: #0f172a;
}

.main-sec {
  margin-bottom: 26px;
}

.entry {
  margin-bottom: 18px;
  break-inside: avoid;
}

.entry-title {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
}

.entry-meta,
.edu-line {
  font-size: 13px;
  color: #334155;
  margin: 3px 0 6px;
}

.entry-text {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.55;
  color: #334155;
}

.cv-footer {
  height: 14px;
  background: #c59b52;
}

@media (max-width: 820px) {
  .cv-header {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
  }
  .cv-name {
    justify-content: center;
  }
  .ribbon-main {
    left: 0;
  }
  .cv-body {
    grid-template-columns: 1fr;
  }
}
</style>