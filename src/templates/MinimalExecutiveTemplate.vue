<script setup>
import { computed, toRef } from 'vue';
import { useResumeRatings } from './useResumeRatings';

const props = defineProps({
  resume: { type: Object, required: true },
  t: {
    type: Object,
    default: () => ({
      aboutMe: 'Profile',
      experience: 'Experience',
      projects: 'Projects',
      education: 'Education',
      awards: 'Certifications & Awards',
      references: 'References',
      skills: 'Skills',
      languages: 'Languages',
      hobbies: 'Hobbies',
    }),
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

const displayName = computed(() => {
  if (props.resume.fullName?.trim()) return props.resume.fullName.trim();
  return `${props.resume.firstName || ''} ${props.resume.lastName || ''}`.trim();
});

const labels = computed(() => ({
  profile: props.t?.aboutMe || (props.lang === 'km' ? 'ប្រវត្តិសង្ខេប' : 'PROFILE'),
  contact: props.t?.contact || (props.lang === 'km' ? 'ទំនាក់ទំនង' : 'CONTACT'),
  languages: props.t?.languages || (props.lang === 'km' ? 'ភាសា' : 'LANGUAGES'),
  skills: props.t?.skills || (props.lang === 'km' ? 'ជំនាញ' : 'SKILLS'),
  hobbies: props.t?.hobbies || (props.lang === 'km' ? 'ចំណង់ចំណូលចិត្ត' : 'HOBBIES'),
  education: props.t?.education || (props.lang === 'km' ? 'ការអប់រំ' : 'EDUCATION'),
  experience: props.t?.experience || (props.lang === 'km' ? 'បទពិសោធន៍ការងារ' : 'EXPERIENCE'),
  projects: props.t?.projects || (props.lang === 'km' ? 'គម្រោង' : 'PROJECTS'),
  awards: props.t?.awards || (props.lang === 'km' ? 'ពានរង្វាន់' : 'CERTIFICATIONS & AWARDS'),
  references: props.t?.references || (props.lang === 'km' ? 'អ្នកយោង' : 'REFERENCES'),
}));
</script>

<template>
  <article class="cv-sheet executive-theme" :class="{ 'km-font': lang === 'km' }">
    <div class="cv-grid">
      <aside class="sidebar">
        <div class="profile-top">
          <div class="avatar-ring">
            <img :src="resume.photo" alt="Profile photo" class="avatar" />
          </div>
          <h1 class="name">{{ displayName }}</h1>
          <div class="role" v-if="resume.jobTitle">{{ resume.jobTitle }}</div>
        </div>

        <section
          class="side-sec"
          :class="{ 'side-divider': ratedLanguages.length || ratedSkills.length || hasHobbies }"
          v-if="resume.phone || resume.email || resume.location || resume.linkedin"
        >
          <h2>{{ labels.contact }}</h2>
          <ul class="contact-list">
            <li v-if="resume.phone">Phone: {{ resume.phone }}</li>
            <li v-if="resume.email">Email: {{ resume.email }}</li>
            <li v-if="resume.location">Location: {{ resume.location }}</li>
            <li v-if="resume.linkedin">Portfolio: {{ resume.linkedin }}</li>
          </ul>
        </section>

        <section
          class="side-sec"
          :class="{ 'side-divider': ratedSkills.length || hasHobbies }"
          v-if="ratedLanguages.length"
        >
          <h2>{{ labels.languages }}</h2>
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
          <h2>{{ labels.skills }}</h2>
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
          <h2>{{ labels.hobbies }}</h2>
          <ul class="side-bullets">
            <li v-for="(h, i) in resume.hobbies" :key="'hb-' + i">{{ h }}</li>
          </ul>
        </section>
      </aside>

      <main class="main">
        <section class="main-sec" v-if="resume.summary">
          <h2>{{ labels.profile }}</h2>
          <p class="summary-text">{{ resume.summary }}</p>
        </section>

        <section class="main-sec" v-if="parsedExperiences.length">
          <h2>{{ labels.experience }}</h2>
          <div v-for="(exp, i) in parsedExperiences" :key="'exp-' + i" class="entry">
            <h3 class="entry-title">{{ exp.role }}</h3>
            <div class="entry-meta">
              <span v-if="exp.company">{{ exp.company }}</span>
              <span v-if="exp.company && exp.period"> • </span>
              <span v-if="exp.period">{{ exp.period }}</span>
            </div>
            <ul class="entry-bullets" v-if="exp.bullets.length">
              <li v-for="(b, j) in exp.bullets" :key="j">{{ b }}</li>
            </ul>
          </div>
        </section>

        <section class="main-sec" v-if="resume.educations?.length">
          <h2>{{ labels.education }}</h2>
          <div v-for="(edu, i) in resume.educations" :key="'edu-' + i" class="entry">
            <h3 class="entry-title">{{ edu.degree }}</h3>
            <div class="entry-meta">
              <span v-if="edu.school">{{ edu.school }}</span>
              <span v-if="edu.school && edu.year"> • </span>
              <span v-if="edu.year">{{ edu.year }}</span>
            </div>
          </div>
        </section>

        <section class="main-sec" v-if="resume.projects?.length">
          <h2>{{ labels.projects }}</h2>
          <div v-for="(prj, i) in resume.projects" :key="'prj-' + i" class="entry">
            <h3 class="entry-title">{{ prj.name }}</h3>
            <div class="entry-meta" v-if="prj.tech">{{ prj.tech }}</div>
            <p class="entry-text" v-if="prj.summary">{{ prj.summary }}</p>
          </div>
        </section>

        <section class="main-sec" v-if="resume.awards?.length">
          <h2>{{ labels.awards }}</h2>
          <ul class="entry-bullets">
            <li v-for="(aw, i) in resume.awards" :key="'aw-' + i">
              <strong>{{ aw.title }}</strong>
              <span v-if="aw.detail"> — {{ aw.detail }}</span>
              <span v-if="aw.year"> ({{ aw.year }})</span>
            </li>
          </ul>
        </section>

        <section class="main-sec" v-if="resume.references?.length">
          <h2>{{ labels.references }}</h2>
          <div v-for="(refItem, i) in resume.references" :key="'ref-' + i" class="entry">
            <h3 class="entry-title">{{ refItem.name }}</h3>
            <div class="entry-meta" v-if="refItem.role">{{ refItem.role }}</div>
            <p class="entry-text" v-if="refItem.contact">{{ refItem.contact }}</p>
          </div>
        </section>
      </main>
    </div>
  </article>
</template>

<style scoped>
.cv-sheet.executive-theme {
  width: 210mm;
  min-height: 297mm;
  background: #faf9f6;
  color: #1f2937;
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.14);
  overflow: hidden;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}
.cv-grid {
  display: grid;
  grid-template-columns: 34% 66%;
  min-height: 297mm;
}
.sidebar {
  background: #102033;
  color: #f3f4f6;
  padding: 34px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.profile-top {
  text-align: center;
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(201, 162, 77, 0.45);
}
.avatar-ring {
  width: 124px;
  height: 124px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto 16px;
  border: 3px solid rgba(255, 255, 255, 0.85);
  background: #1e293b;
}
.avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.name {
  margin: 0;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #ffffff;
  line-height: 1.2;
}
.role {
  margin-top: 6px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  color: #d4af63;
}
.side-sec {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.side-divider {
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(201, 162, 77, 0.4);
}
.side-sec h2 {
  margin: 0;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  color: #ffffff;
}
.contact-list,
.side-bullets {
  margin: 0;
  padding-left: 16px;
  font-size: 11.5px;
  line-height: 1.65;
  color: #e5e7eb;
  word-break: break-word;
}
.contact-list {
  list-style: none;
  padding-left: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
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
  font-size: 11.5px;
  color: #f3f4f6;
}
.rate-line-track {
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
  overflow: hidden;
}
.rate-line-fill {
  height: 100%;
  background: #d4af63;
  border-radius: 999px;
}
.rate-stars {
  display: flex;
  gap: 3px;
  font-size: 12.5px;
  line-height: 1;
}
.star {
  color: rgba(255, 255, 255, 0.25);
}
.star.filled {
  color: #d4af63;
}
.main {
  background: #faf9f6;
  padding: 36px 36px 34px;
}
.main-sec {
  margin-bottom: 24px;
}
.main-sec h2 {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  color: #111827;
}
.summary-text,
.entry-text {
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 1.62;
  color: #374151;
}
.entry {
  margin-bottom: 16px;
  break-inside: avoid;
}
.entry-title {
  margin: 0;
  font-size: 13px;
  font-weight: 800;
  text-transform: uppercase;
  color: #111827;
}
.entry-meta {
  font-size: 11.5px;
  font-weight: 600;
  color: #b08938;
  margin: 2px 0 6px;
}
.entry-bullets {
  margin: 4px 0 0;
  padding-left: 18px;
  font-size: 12px;
  line-height: 1.6;
  color: #374151;
}
.cv-sheet.km-font,
.cv-sheet.km-font p,
.cv-sheet.km-font li,
.cv-sheet.km-font .summary-text,
.cv-sheet.km-font .entry-text,
.cv-sheet.km-font .entry-meta,
.cv-sheet.km-font .rate-label {
  font-family: 'Khmer OS Battambang', 'Kantumruy Pro', sans-serif !important;
  font-size: 12px !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
}
.cv-sheet.km-font .sidebar h2,
.cv-sheet.km-font .main-sec h2,
.cv-sheet.km-font .entry-title {
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif !important;
  font-size: 12px !important;
  font-weight: 400 !important;
  line-height: 1.95 !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
}
.cv-sheet.km-font .name {
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif !important;
  font-size: 19px !important;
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