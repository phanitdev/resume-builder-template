<script setup>
import { computed, toRef } from 'vue';
import { useResumeRatings } from './useResumeRatings';

const props = defineProps({
  resume: { type: Object, required: true },
  t: {
    type: Object,
    default: () => ({}),
  },
  lang: { type: String, default: 'en' },
});

const {
  skillRateStyle,
  languageRateStyle,
  ratedLanguages,
  ratedSkills,
  hasHobbies,
} = useResumeRatings(toRef(props, 'resume'));

const parsedExperiences = computed(() =>
  (props.resume.experiences || []).map((exp) => ({
    ...exp,
    bullets: String(exp.bulletsText || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean),
  }))
);

const displayNameParts = computed(() => {
  const first = props.resume.firstName?.trim();
  const last = props.resume.lastName?.trim();
  if (first || last) return { first: first || '', last: last || '' };

  const parts = String(props.resume.fullName || '').trim().split(/\s+/).filter(Boolean);
  return {
    first: parts[0] || '',
    last: parts.slice(1).join(' '),
  };
});

const labels = computed(() => ({
  cvTitle: props.lang === 'km' ? 'ប្រវត្តិរូបសង្ខេប' : 'CURRICULUM VITAE',
  contact: props.t?.contact || (props.lang === 'km' ? 'ទំនាក់ទំនង' : 'CONTACT'),
  aboutMe: props.t?.aboutMe || (props.lang === 'km' ? 'អំពីខ្ញុំ' : 'ABOUT ME'),
  languages: props.t?.languages || (props.lang === 'km' ? 'ភាសា' : 'LANGUAGES'),
  skills: props.t?.skills || (props.lang === 'km' ? 'ជំនាញ' : 'SKILLS'),
  hobbies: props.t?.hobbies || (props.lang === 'km' ? 'ចំណង់ចំណូលចិត្ត' : 'HOBBIES'),
  education: props.t?.education || (props.lang === 'km' ? 'ការអប់រំ' : 'EDUCATION'),
  experience: props.t?.experience || (props.lang === 'km' ? 'បទពិសោធន៍ការងារ' : 'EXPERIENCE'),
  projects: props.t?.projects || (props.lang === 'km' ? 'គម្រោង' : 'PROJECTS'),
  awards: props.t?.awards || (props.lang === 'km' ? 'ពានរង្វាន់' : 'AWARDS'),
  references: props.t?.references || (props.lang === 'km' ? 'អ្នកយោង' : 'REFERENCES'),
}));
</script>

<template>
  <article class="cv-sheet blue-divider-theme" :class="{ 'km-font': lang === 'km' }">
    <div class="cv-grid">
      <aside class="cv-left">
        <div class="profile-block">
          <div class="avatar-shadow">
            <img :src="resume.photo" alt="Profile photo" class="avatar" />
          </div>
          <h1 class="cv-name">
            <span class="name-dark">{{ displayNameParts.first }} {{ displayNameParts.last }}</span>
          </h1>
          <div class="cv-role" v-if="resume.jobTitle">{{ resume.jobTitle }}</div>
        </div>

        <div
          class="side-section"
          v-if="resume.phone || resume.email || resume.linkedin || resume.location"
        >
          <div class="side-banner">{{ labels.contact }}</div>
          <ul class="contact-list">
            <li v-if="resume.phone">
              <span class="c-icon">📞</span>
              <span>{{ resume.phone }}</span>
            </li>
            <li v-if="resume.email">
              <span class="c-icon">✉️</span>
              <span>{{ resume.email }}</span>
            </li>
            <li v-if="resume.linkedin">
              <span class="c-icon">🌐</span>
              <span>{{ resume.linkedin }}</span>
            </li>
            <li v-if="resume.location">
              <span class="c-icon">📍</span>
              <span>{{ resume.location }}</span>
            </li>
          </ul>
        </div>

        <div
          class="side-section"
          :class="{ 'side-divider': ratedSkills.length || hasHobbies }"
          v-if="ratedLanguages.length"
        >
          <div class="side-banner">{{ labels.languages }}</div>
          <div class="stars-list">
            <div v-for="(lg, i) in ratedLanguages" :key="'lg-' + i" class="star-item">
              <div class="star-label">{{ lg.name }}</div>
              <div v-if="languageRateStyle === 'line'" class="rate-line-track">
                <div class="rate-line-fill" :style="{ width: lg.percent + '%' }"></div>
              </div>
              <div v-else class="stars" :aria-label="`${lg.level} out of 5 stars`">
                <span
                  v-for="n in 5"
                  :key="n"
                  class="star"
                  :class="{ filled: n <= lg.level }"
                >
                  ★
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          class="side-section"
          :class="{ 'side-divider': hasHobbies }"
          v-if="ratedSkills.length"
        >
          <div class="side-banner">{{ labels.skills }}</div>
          <div class="stars-list">
            <div v-for="(sk, i) in ratedSkills" :key="'sk-' + i" class="star-item">
              <div class="star-label">{{ sk.name }}</div>
              <div v-if="skillRateStyle === 'line'" class="rate-line-track">
                <div class="rate-line-fill" :style="{ width: sk.percent + '%' }"></div>
              </div>
              <div v-else class="stars" :aria-label="`${sk.level} out of 5 stars`">
                <span
                  v-for="n in 5"
                  :key="n"
                  class="star"
                  :class="{ filled: n <= sk.level }"
                >
                  ★
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="side-section" v-if="hasHobbies">
          <div class="side-banner">{{ labels.hobbies }}</div>
          <ul class="plain-list">
            <li v-for="(h, i) in resume.hobbies" :key="'hb-' + i">{{ h }}</li>
          </ul>
        </div>
      </aside>

      <div class="center-bar" aria-hidden="true"></div>

      <main class="cv-right">
        <div class="doc-title">{{ labels.cvTitle }}</div>

        <section class="main-section" v-if="resume.summary">
          <div class="main-banner">{{ labels.aboutMe }}</div>
          <p class="about-text">{{ resume.summary }}</p>
        </section>

        <section class="main-section" v-if="resume.educations?.length">
          <div class="main-banner">{{ labels.education }}</div>
          <div v-for="(edu, i) in resume.educations" :key="'edu-' + i" class="entry centered">
            <h3 class="entry-title">{{ edu.degree }}</h3>
            <div class="entry-year" v-if="edu.year">{{ edu.year }}</div>
            <p class="entry-desc" v-if="edu.school">{{ edu.school }}</p>
          </div>
        </section>

        <section class="main-section" v-if="parsedExperiences.length">
          <div class="main-banner">{{ labels.experience }}</div>
          <div v-for="(exp, i) in parsedExperiences" :key="'exp-' + i" class="entry centered">
            <h3 class="entry-title">{{ exp.role }}</h3>
            <div class="entry-year">
              <span v-if="exp.company">{{ exp.company }}</span>
              <span v-if="exp.company && exp.period"> · </span>
              <span v-if="exp.period">{{ exp.period }}</span>
            </div>
            <ul class="entry-bullets" v-if="exp.bullets.length">
              <li v-for="(b, j) in exp.bullets" :key="j">{{ b }}</li>
            </ul>
          </div>
        </section>

        <section class="main-section" v-if="resume.projects?.length">
          <div class="main-banner">{{ labels.projects }}</div>
          <div v-for="(prj, i) in resume.projects" :key="'prj-' + i" class="entry centered">
            <h3 class="entry-title">{{ prj.name }}</h3>
            <div class="entry-year" v-if="prj.tech">{{ prj.tech }}</div>
            <p class="entry-desc" v-if="prj.summary">{{ prj.summary }}</p>
          </div>
        </section>

        <section class="main-section" v-if="resume.awards?.length">
          <div class="main-banner">{{ labels.awards }}</div>
          <div v-for="(aw, i) in resume.awards" :key="'aw-' + i" class="entry centered">
            <h3 class="entry-title">{{ aw.title }}</h3>
            <div class="entry-year" v-if="aw.year">{{ aw.year }}</div>
            <p class="entry-desc" v-if="aw.detail">{{ aw.detail }}</p>
          </div>
        </section>

        <section class="main-section" v-if="resume.references?.length">
          <div class="main-banner">{{ labels.references }}</div>
          <div v-for="(refItem, i) in resume.references" :key="'ref-' + i" class="entry centered">
            <h3 class="entry-title">{{ refItem.name }}</h3>
            <div class="entry-year" v-if="refItem.role">{{ refItem.role }}</div>
            <p class="entry-desc" v-if="refItem.contact">{{ refItem.contact }}</p>
          </div>
        </section>
      </main>
    </div>
  </article>
</template>

<style scoped>
.cv-sheet {
  width: 210mm;
  min-height: 297mm;
  background: #ffffff;
  color: #334155;
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.14);
  overflow: hidden;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}
.cv-grid {
  display: grid;
  grid-template-columns: 34% 12px 1fr;
  min-height: 297mm;
}
.cv-left {
  background: #ffffff;
  padding: 26px 0 28px;
  display: flex;
  flex-direction: column;
}
.profile-block {
  text-align: center;
  padding: 0 18px 20px;
}
.avatar-shadow {
  width: 138px;
  height: 138px;
  border-radius: 50%;
  margin: 0 auto 14px;
  overflow: hidden;
  box-shadow: 0 10px 22px rgba(15, 23, 42, 0.22);
  background: #cbd5e1;
}
.avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.cv-name {
  margin: 0;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 0.6px;
  display: flex;
  justify-content: center;
  gap: 6px;
  flex-wrap: wrap;
  text-transform: uppercase;
}
.name-dark {
  color: #0d3b66;
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif !important;
}
.cv-role {
  margin-top: 4px;
  font-size: 10.5px;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #475569;
}
.side-section {
  margin-bottom: 18px;
}
.side-divider {
  padding-bottom: 16px;
  border-bottom: 1px solid #cbd5e1;
}
.side-banner {
  background: #00529b;
  color: #ffffff;
  text-align: center;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 1.5px;
  padding: 7px 12px;
  text-transform: uppercase;
}
.contact-list {
  list-style: none;
  margin: 14px 18px 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 11.5px;
  color: #475569;
}
.contact-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  word-break: break-word;
}
.c-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1px solid #64748b;
  font-size: 10px;
  flex-shrink: 0;
}
.stars-list {
  padding: 14px 22px 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.star-item {
  text-align: left;
}
.star-label {
  font-size: 10px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: #475569;
  margin-bottom: 4px;
}
.rate-line-track {
  height: 4px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}
.rate-line-fill {
  height: 100%;
  background: #00529b;
  border-radius: 999px;
}
.stars {
  display: flex;
  gap: 4px;
  font-size: 14px;
  line-height: 1;
}
.star {
  color: #cbd5e1;
}
.star.filled {
  color: #374151;
}
.plain-list {
  margin: 12px 22px 0;
  padding-left: 16px;
  font-size: 11.5px;
  line-height: 1.6;
  color: #475569;
}
.center-bar {
  background: #00529b;
  margin: 18px 0;
}
.cv-right {
  background: #ffffff;
  padding: 22px 0 28px;
}
.doc-title {
  text-align: center;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #0d3b66;
  margin: 0 0 8px;
  text-transform: uppercase;
}
.main-section {
  margin-bottom: 20px;
}
.main-banner {
  position: relative;
  background: linear-gradient(90deg, #004c97 0%, #2d88e8 100%);
  color: #ffffff;
  text-align: center;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 1.5px;
  padding: 8px 16px;
  text-transform: uppercase;
  margin-bottom: 18px;
}
.main-banner::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -6px;
  height: 6px;
  background: #334155;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 10%);
  opacity: 0.85;
}
.about-text {
  margin: 0;
  padding: 4px 28px;
  text-align: center;
  font-size: 12px;
  line-height: 1.6;
  color: #475569;
}
.entry {
  padding: 0 28px;
  margin-bottom: 14px;
  break-inside: avoid;
}
.entry.centered {
  text-align: center;
}
.entry-title {
  margin: 0;
  font-size: 12.5px;
  font-weight: 800;
  color: #0d3b66;
  text-transform: uppercase;
}
.entry-year {
  font-size: 10.5px;
  font-weight: 700;
  color: #0d3b66;
  margin: 2px 0 5px;
}
.entry-desc {
  margin: 0;
  font-size: 11.8px;
  line-height: 1.55;
  color: #475569;
}
.entry-bullets {
  margin: 4px auto 0;
  padding-left: 18px;
  text-align: left;
  display: inline-block;
  font-size: 11.8px;
  line-height: 1.55;
  color: #475569;
}
.cv-sheet.km-font,
.cv-sheet.km-font p,
.cv-sheet.km-font li,
.cv-sheet.km-font .about-text,
.cv-sheet.km-font .entry-desc,
.cv-sheet.km-font .entry-year,
.cv-sheet.km-font .contact-list li,
.cv-sheet.km-font .star-label,
.cv-sheet.km-font .cv-role {
  font-family: 'Khmer OS Battambang', 'Kantumruy Pro', sans-serif !important;
  font-size: 12px !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
}
.cv-sheet.km-font .side-banner,
.cv-sheet.km-font .main-banner,
.cv-sheet.km-font .doc-title,
.cv-sheet.km-font .entry-title {
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif !important;
  font-size: 12px !important;
  font-weight: 400 !important;
  line-height: 1.95 !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
}
.cv-sheet.km-font .cv-name {
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif !important;
  font-size: 18px !important;
  font-weight: 400 !important;
  line-height: 1.8 !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
}
@media print {
  .cv-sheet {
    box-shadow: none;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>