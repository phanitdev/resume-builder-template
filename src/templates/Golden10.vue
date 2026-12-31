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
  contact: props.t?.contact || (props.lang === 'km' ? 'ទំនាក់ទំនង' : 'Contact'),
  references: props.t?.references || (props.lang === 'km' ? 'អ្នកយោង' : 'References'),
  languages: props.t?.languages || (props.lang === 'km' ? 'ភាសា' : 'Languages'),
  skills: props.t?.skills || (props.lang === 'km' ? 'ជំនាញ' : 'Skills'),
  hobbies: props.t?.hobbies || (props.lang === 'km' ? 'ចំណង់ចំណូលចិត្ត' : 'Hobbies'),
  aboutMe: props.t?.aboutMe || (props.lang === 'km' ? 'អំពីខ្ញុំ' : 'ABOUT ME'),
  experience: props.t?.experience || (props.lang === 'km' ? 'បទពិសោធន៍ការងារ' : 'EXPERIENCE'),
  education: props.t?.education || (props.lang === 'km' ? 'ការអប់រំ' : 'EDUCATION'),
  projects: props.t?.projects || (props.lang === 'km' ? 'គម្រោង' : 'PROJECTS'),
  awards: props.t?.awards || (props.lang === 'km' ? 'ពានរង្វាន់' : 'AWARDS'),
}));
</script>

<template>
  <article class="cv-sheet golden10-theme" :class="{ 'km-font': lang === 'km' }">
    <div class="cv-grid">
      <!-- Left Royal Blue Sidebar -->
      <aside class="cv-sidebar">
        <div class="avatar-wrap">
          <img :src="resume.photo" alt="Profile photo" class="avatar" />
        </div>

        <section class="side-block" v-if="resume.phone || resume.email || resume.location || resume.linkedin">
          <div class="pill-heading">{{ labels.contact }}</div>
          <ul class="contact-list">
            <li v-if="resume.phone"><span>📞</span><span>{{ resume.phone }}</span></li>
            <li v-if="resume.email"><span>✉️</span><span>{{ resume.email }}</span></li>
            <li v-if="resume.location"><span>📍</span><span>{{ resume.location }}</span></li>
            <li v-if="resume.linkedin"><span>🌐</span><span>{{ resume.linkedin }}</span></li>
          </ul>
        </section>

        <section
          class="side-block"
          :class="{ 'side-divider': ratedSkills.length || hasHobbies }"
          v-if="ratedLanguages.length"
        >
          <div class="pill-heading">{{ labels.languages }}</div>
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
          class="side-block"
          :class="{ 'side-divider': hasHobbies }"
          v-if="ratedSkills.length"
        >
          <div class="pill-heading">{{ labels.skills }}</div>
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

        <section class="side-block" v-if="hasHobbies">
          <div class="pill-heading">{{ labels.hobbies }}</div>
          <ul class="side-list">
            <li v-for="(h, i) in resume.hobbies" :key="'hb-' + i">{{ h }}</li>
          </ul>
        </section>
      </aside>

      <!-- Right Main Content -->
      <main class="cv-main">
        <header class="cv-header">
          <h1 class="cv-name">
            <span class="first">{{ displayNameParts.first }}</span>
            <span class="last">{{ displayNameParts.last }}</span>
          </h1>
          <div class="cv-role" v-if="resume.jobTitle">{{ resume.jobTitle }}</div>
        </header>

        <section class="main-block" v-if="resume.summary">
          <h2 class="banner-heading">{{ labels.aboutMe }}</h2>
          <p class="summary-text">{{ resume.summary }}</p>
        </section>

        <section class="main-block" v-if="parsedExperiences.length">
          <h2 class="banner-heading">{{ labels.experience }}</h2>
          <div v-for="(exp, i) in parsedExperiences" :key="'exp-' + i" class="entry">
            <div class="entry-top">
              <div>
                <h3 class="entry-title">{{ exp.company }}</h3>
                <div class="entry-sub" v-if="exp.role">{{ exp.role }}</div>
              </div>
              <div class="entry-period" v-if="exp.period">{{ exp.period }}</div>
            </div>
            <ul class="entry-bullets" v-if="exp.bullets.length">
              <li v-for="(b, j) in exp.bullets" :key="j">{{ b }}</li>
            </ul>
          </div>
        </section>

        <section class="main-block" v-if="resume.educations?.length">
          <h2 class="banner-heading">{{ labels.education }}</h2>
          <div v-for="(edu, i) in resume.educations" :key="'edu-' + i" class="entry">
            <div class="entry-top">
              <div>
                <h3 class="entry-title">{{ edu.school }}</h3>
                <div class="entry-sub" v-if="edu.degree">{{ edu.degree }}</div>
              </div>
              <div class="entry-period" v-if="edu.year">{{ edu.year }}</div>
            </div>
          </div>
        </section>

        <section class="main-block" v-if="resume.projects?.length">
          <h2 class="banner-heading">{{ labels.projects }}</h2>
          <div v-for="(prj, i) in resume.projects" :key="'prj-' + i" class="entry">
            <div class="entry-top">
              <h3 class="entry-title">{{ prj.name }}</h3>
              <div class="entry-period" v-if="prj.tech">{{ prj.tech }}</div>
            </div>
            <p class="entry-desc" v-if="prj.summary">{{ prj.summary }}</p>
          </div>
        </section>

        <section class="main-block" v-if="resume.awards?.length">
          <h2 class="banner-heading">{{ labels.awards }}</h2>
          <div v-for="(aw, i) in resume.awards" :key="'aw-' + i" class="entry">
            <div class="entry-top">
              <h3 class="entry-title">{{ aw.title }}</h3>
              <div class="entry-period" v-if="aw.year">{{ aw.year }}</div>
            </div>
            <p class="entry-desc" v-if="aw.detail">{{ aw.detail }}</p>
          </div>
        </section>

        <section class="main-block" v-if="resume.references?.length">
          <h2 class="banner-heading">{{ labels.references }}</h2>
          <div v-for="(refItem, i) in resume.references" :key="'ref-' + i" class="entry">
            <div class="entry-top">
              <div>
                <h3 class="entry-title">{{ refItem.name }}</h3>
                <div class="entry-sub" v-if="refItem.role">{{ refItem.role }}</div>
              </div>
            </div>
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
  color: #1f2937;
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.14);
  overflow: hidden;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}

.cv-grid {
  display: grid;
  grid-template-columns: 33% 67%;
  min-height: 297mm;
  align-items: stretch;
}

.cv-sidebar {
  background: #0b4683;
  color: #f8fafc;
  margin: 86px 0 16px 18px;
  border-radius: 18px;
  padding: 96px 18px 26px;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.side-divider {
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
}

.avatar-wrap {
  position: absolute;
  top: -72px;
  left: 50%;
  transform: translateX(-50%);
  width: 146px;
  height: 146px;
  border-radius: 50%;
  padding: 5px;
  background: #ffffff;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.25);
}

.avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  display: block;
}

.pill-heading {
  background: #ffffff;
  color: #0b4683;
  font-weight: 700;
  font-size: 13px;
  text-align: center;
  padding: 6px 14px;
  border-radius: 999px;
  margin-bottom: 12px;
}

.contact-list,
.side-list {
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 11.8px;
  line-height: 1.6;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.contact-list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  word-break: break-word;
}

.side-list {
  padding-left: 16px;
  list-style: disc;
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

.cv-main {
  padding: 28px 30px 28px 26px;
}

.cv-header {
  margin-bottom: 18px;
}

.cv-name {
  margin: 0;
  font-size: 32px;
  line-height: 1.05;
  font-weight: 800;
  color: #0b3c72;
  text-transform: uppercase;
  display: flex;
  flex-direction: column;
}

.cv-role {
  margin-top: 6px;
  font-size: 15px;
  color: #4b5563;
}

.main-block {
  margin-bottom: 18px;
}

.banner-heading {
  margin: 0 0 12px;
  background: #0b4683;
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1px;
  padding: 7px 14px;
  border-radius: 999px;
  text-transform: uppercase;
}

.summary-text,
.entry-desc {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  color: #374151;
}

.entry {
  margin-bottom: 14px;
  break-inside: avoid;
}

.entry-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
}

.entry-title {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  color: #111827;
}

.entry-sub {
  font-size: 12px;
  color: #4b5563;
}

.entry-period {
  font-size: 11.5px;
  color: #374151;
  white-space: nowrap;
}

.entry-bullets {
  margin: 6px 0 0;
  padding-left: 18px;
  font-size: 11.8px;
  line-height: 1.55;
  color: #374151;
}

/* Khmer Typography Constraints */
.cv-sheet.km-font,
.cv-sheet.km-font p,
.cv-sheet.km-font li,
.cv-sheet.km-font .summary-text,
.cv-sheet.km-font .entry-desc,
.cv-sheet.km-font .entry-sub,
.cv-sheet.km-font .entry-period,
.cv-sheet.km-font .rate-label,
.cv-sheet.km-font .cv-role {
  font-family: 'Khmer OS Battambang', 'Kantumruy Pro', sans-serif !important;
  font-size: 12px !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
}

.cv-sheet.km-font .pill-heading,
.cv-sheet.km-font .banner-heading,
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
  font-size: 20px !important;
  font-weight: 400 !important;
  line-height: 1.75 !important;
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