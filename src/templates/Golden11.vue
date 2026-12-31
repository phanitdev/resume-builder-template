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

const displayName = computed(() => {
  if (props.resume.fullName?.trim()) return props.resume.fullName.trim();
  return `${props.resume.firstName || ''} ${props.resume.lastName || ''}`.trim();
});

const socials = computed(() => {
  const list = [];
  if (Array.isArray(props.resume.socials)) {
    for (const item of props.resume.socials) {
      if (typeof item === 'string' && item.trim()) list.push(item.trim());
      else if (item?.url || item?.label) list.push(String(item.url || item.label).trim());
    }
  }
  if (props.resume.linkedin?.trim()) list.push(props.resume.linkedin.trim());
  if (props.resume.github?.trim()) list.push(props.resume.github.trim());
  if (props.resume.website?.trim()) list.push(props.resume.website.trim());
  return [...new Set(list)];
});

const hasSocials = computed(() => socials.value.length > 0);

const labels = computed(() => ({
  profile: props.t?.aboutMe || (props.lang === 'km' ? 'ប្រវត្តិសង្ខេប' : 'PROFILE'),
  languages: props.t?.languages || (props.lang === 'km' ? 'ភាសា' : 'LANGUAGES'),
  skills: props.t?.skills || (props.lang === 'km' ? 'ជំនាញ' : 'SKILLS'),
  socials: props.t?.socials || (props.lang === 'km' ? 'បណ្តាញសង្គម' : 'SOCIALS'),
  hobbies: props.t?.hobbies || (props.lang === 'km' ? 'ចំណង់ចំណូលចិត្ត' : 'HOBBIES'),
  experience: props.t?.experience || (props.lang === 'km' ? 'បទពិសោធន៍ការងារ' : 'EXPERIENCE'),
  education: props.t?.education || (props.lang === 'km' ? 'ការអប់រំ' : 'EDUCATION'),
  projects: props.t?.projects || (props.lang === 'km' ? 'គម្រោង' : 'PROJECTS'),
  awards: props.t?.awards || (props.lang === 'km' ? 'ពានរង្វាន់' : 'AWARDS'),
  references: props.t?.references || (props.lang === 'km' ? 'អ្នកយោង' : 'REFERENCES'),
}));
</script>

<template>
  <article class="cv-sheet golden11-template" :class="{ 'km-font': lang === 'km' }">
    <!-- Top Wave Accent -->
    <div class="top-wave" aria-hidden="true"></div>

    <!-- Header -->
    <header class="hero">
      <div class="avatar-wrap">
        <img :src="resume.photo" alt="Profile photo" class="avatar" />
      </div>

      <div class="hero-main">
        <h1 class="name">{{ displayName }}</h1>
        <div class="role" v-if="resume.jobTitle">{{ resume.jobTitle }}</div>
        <div class="hero-rule"></div>
        <p class="hero-bio" v-if="resume.summary">{{ resume.summary }}</p>
      </div>

      <ul class="contact-list" v-if="resume.phone || resume.email || resume.location || resume.linkedin">
        <li v-if="resume.phone">
          <span class="c-badge">📞</span>
          <span>{{ resume.phone }}</span>
        </li>
        <li v-if="resume.email">
          <span class="c-badge">✉️</span>
          <span>{{ resume.email }}</span>
        </li>
        <li v-if="resume.location">
          <span class="c-badge">📍</span>
          <span>{{ resume.location }}</span>
        </li>
        <li v-if="resume.linkedin">
          <span class="c-badge">🌐</span>
          <span>{{ resume.linkedin }}</span>
        </li>
      </ul>
    </header>

    <!-- Two-Column Body -->
    <div class="body-grid">
      <aside class="left-col">
        <section
          class="side-sec"
          :class="{ 'side-divider': ratedLanguages.length || ratedSkills.length || hasSocials || hasHobbies }"
          v-if="resume.summary"
        >
          <div class="pill-heading">{{ labels.profile }}</div>
          <p class="side-text">{{ resume.summary }}</p>
        </section>

        <section
          class="side-sec"
          :class="{ 'side-divider': ratedSkills.length || hasSocials || hasHobbies }"
          v-if="ratedLanguages.length"
        >
          <div class="pill-heading">{{ labels.languages }}</div>
          <div class="rate-list">
            <div v-for="(lg, i) in ratedLanguages" :key="'lg-' + i" class="rate-row">
              <div class="rate-top">
                <span class="rate-label">{{ lg.name }}</span>
              </div>
              <div v-if="languageRateStyle === 'line'" class="rate-line-track">
                <div
                  class="rate-line-fill"
                  :class="{ alt: i % 2 === 1 }"
                  :style="{ width: lg.percent + '%' }"
                ></div>
              </div>
              <div v-else class="rate-stars" :aria-label="`${lg.level} out of 5 stars`">
                <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= lg.level }">★</span>
              </div>
            </div>
          </div>
        </section>

        <section
          class="side-sec"
          :class="{ 'side-divider': hasSocials || hasHobbies }"
          v-if="ratedSkills.length"
        >
          <div class="pill-heading">{{ labels.skills }}</div>
          <div class="rate-list">
            <div v-for="(sk, i) in ratedSkills" :key="'sk-' + i" class="rate-row">
              <div class="rate-top">
                <span class="rate-label">{{ sk.name }}</span>
              </div>
              <div v-if="skillRateStyle === 'line'" class="rate-line-track">
                <div
                  class="rate-line-fill"
                  :class="{ alt: i % 5 === 2 }"
                  :style="{ width: sk.percent + '%' }"
                ></div>
              </div>
              <div v-else class="rate-stars" :aria-label="`${sk.level} out of 5 stars`">
                <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= sk.level }">★</span>
              </div>
            </div>
          </div>
        </section>

        <section
          class="side-sec"
          :class="{ 'side-divider': hasHobbies }"
          v-if="hasSocials"
        >
          <div class="pill-heading">{{ labels.socials }}</div>
          <ul class="social-list">
            <li v-for="(s, i) in socials" :key="'sc-' + i">{{ s }}</li>
          </ul>
        </section>

        <section class="side-sec" v-if="hasHobbies">
          <div class="pill-heading">{{ labels.hobbies }}</div>
          <ul class="hobby-list">
            <li v-for="(h, i) in resume.hobbies" :key="'hb-' + i">{{ h }}</li>
          </ul>
        </section>
      </aside>

      <main class="right-col">
        <section class="main-sec" v-if="parsedExperiences.length">
          <div class="pill-heading main-pill">{{ labels.experience }}</div>
          <div v-for="(exp, i) in parsedExperiences" :key="'exp-' + i" class="entry">
            <strong class="entry-title">{{ exp.role }}</strong>
            <div class="entry-meta">
              <span v-if="exp.company">{{ exp.company }}</span>
              <span v-if="exp.company && exp.period"> | </span>
              <span v-if="exp.period">{{ exp.period }}</span>
            </div>
            <ul class="entry-bullets" v-if="exp.bullets.length">
              <li v-for="(b, j) in exp.bullets" :key="j">{{ b }}</li>
            </ul>
          </div>
        </section>

        <section class="main-sec" v-if="resume.educations?.length">
          <div class="pill-heading main-pill">{{ labels.education }}</div>
          <div v-for="(edu, i) in resume.educations" :key="'edu-' + i" class="entry">
            <strong class="entry-title">{{ edu.school }}</strong>
            <div class="entry-meta">
              <span>{{ edu.degree }}</span>
              <span v-if="edu.year"> · {{ edu.year }}</span>
            </div>
          </div>
        </section>

        <section class="main-sec" v-if="resume.projects?.length">
          <div class="pill-heading main-pill">{{ labels.projects }}</div>
          <div v-for="(prj, i) in resume.projects" :key="'prj-' + i" class="entry">
            <strong class="entry-title">{{ prj.name }}</strong>
            <div class="entry-meta" v-if="prj.tech">{{ prj.tech }}</div>
            <p class="entry-desc" v-if="prj.summary">{{ prj.summary }}</p>
          </div>
        </section>

        <section class="main-sec" v-if="resume.awards?.length">
          <div class="pill-heading main-pill">{{ labels.awards }}</div>
          <div v-for="(aw, i) in resume.awards" :key="'aw-' + i" class="entry">
            <strong class="entry-title">{{ aw.title }}</strong>
            <div class="entry-meta" v-if="aw.year">{{ aw.year }}</div>
            <p class="entry-desc" v-if="aw.detail">{{ aw.detail }}</p>
          </div>
        </section>

        <section class="main-sec" v-if="resume.references?.length">
          <div class="pill-heading main-pill">{{ labels.references }}</div>
          <div v-for="(refItem, i) in resume.references" :key="'ref-' + i" class="entry">
            <strong class="entry-title">{{ refItem.name }}</strong>
            <div class="entry-meta" v-if="refItem.role">{{ refItem.role }}</div>
            <p class="entry-desc" v-if="refItem.contact">{{ refItem.contact }}</p>
          </div>
        </section>
      </main>
    </div>

    <!-- Bottom Wave Accent -->
    <div class="bottom-wave" aria-hidden="true"></div>
  </article>
</template>

<style scoped>
.cv-sheet.golden11-template {
  position: relative;
  width: 210mm;
  min-height: 297mm;
  background: #ffffff;
  color: #1f2937;
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.14);
  overflow: hidden;
  padding: 28px 30px 44px;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}

.top-wave {
  position: absolute;
  top: -54px;
  left: -40px;
  width: 310px;
  height: 155px;
  background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 58%, #93c5fd 100%);
  border-bottom-right-radius: 180px 95px;
  transform: rotate(-8deg);
  z-index: 0;
}

.bottom-wave {
  position: absolute;
  right: -40px;
  bottom: -48px;
  width: 100%;
  height: 92px;
  background: linear-gradient(90deg, transparent 0%, #dbeafe 42%, #60a5fa 72%, #1e40af 100%);
  clip-path: ellipse(72% 85% at 75% 100%);
  z-index: 0;
}

.hero,
.body-grid {
  position: relative;
  z-index: 1;
}

.hero {
  display: grid;
  grid-template-columns: 148px 1fr 182px;
  gap: 20px;
  align-items: center;
  margin-bottom: 22px;
}

.avatar-wrap {
  width: 142px;
  height: 142px;
  border-radius: 50%;
  padding: 5px;
  background: #ffffff;
  box-shadow: 0 8px 20px rgba(30, 64, 175, 0.18);
}

.avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  display: block;
}

.hero-main {
  min-width: 0;
}

.name {
  margin: 0;
  font-size: 26px;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: #173766;
  text-transform: uppercase;
  line-height: 1.15;
}

.role {
  margin-top: 4px;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 1.4px;
  color: #4b6b9a;
  text-transform: uppercase;
}

.hero-rule {
  height: 1px;
  background: #cbd5e1;
  margin: 10px 0 9px;
}

.hero-bio {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.5;
  color: #475569;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.contact-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 11px;
  color: #1e293b;
  word-break: break-word;
}

.contact-list li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.c-badge {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #173766;
  color: #ffffff;
  font-size: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.body-grid {
  display: grid;
  grid-template-columns: 33% 67%;
  gap: 24px;
  align-items: start;
}

.left-col,
.right-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.side-sec {
  padding-bottom: 4px;
}

.side-divider {
  padding-bottom: 14px;
  border-bottom: 1px solid #e2e8f0;
}

.pill-heading {
  background: #e2e8f0;
  color: #173766;
  font-weight: 800;
  font-size: 12px;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  padding: 7px 14px;
  border-radius: 0 999px 999px 0;
  margin-bottom: 10px;
  display: inline-block;
  min-width: 158px;
}

.main-pill {
  display: block;
  min-width: 0;
  border-radius: 4px 999px 999px 4px;
}

.side-text,
.entry-desc {
  margin: 0;
  font-size: 11.6px;
  line-height: 1.55;
  color: #334155;
}

.rate-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rate-row {
  display: grid;
  grid-template-columns: 86px 1fr;
  align-items: center;
  gap: 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid #f1f5f9;
}

.rate-label {
  font-size: 11.4px;
  color: #1e293b;
  word-break: break-word;
}

.rate-line-track {
  height: 7px;
  border-radius: 2px;
  background: #e2e8f0;
  overflow: hidden;
}

.rate-line-fill {
  height: 100%;
  background: #1d63b8;
  border-radius: 2px;
}

.rate-line-fill.alt {
  background: #d4a843;
}

.rate-stars {
  display: flex;
  gap: 2px;
  font-size: 12.5px;
  line-height: 1;
}

.star {
  color: #cbd5e1;
}

.star.filled {
  color: #d4a843;
}

.social-list,
.hobby-list {
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 11.4px;
  color: #334155;
  word-break: break-word;
}

.social-list li {
  padding: 5px 0;
  border-bottom: 1px solid #f1f5f9;
}

.hobby-list {
  list-style: disc;
  padding-left: 16px;
  line-height: 1.6;
}

.entry {
  padding: 6px 2px 12px;
  border-bottom: 1px solid #e2e8f0;
  break-inside: avoid;
}

.entry:last-child {
  border-bottom: none;
}

.entry-title {
  display: block;
  font-size: 12.5px;
  font-weight: 700;
  color: #0f172a;
}

.entry-meta {
  font-size: 11.4px;
  color: #475569;
  margin: 2px 0 5px;
}

.entry-bullets {
  margin: 4px 0 0;
  padding-left: 16px;
  font-size: 11.5px;
  line-height: 1.55;
  color: #334155;
}

/* Khmer Typography Constraints */
.cv-sheet.km-font,
.cv-sheet.km-font p,
.cv-sheet.km-font li,
.cv-sheet.km-font .hero-bio,
.cv-sheet.km-font .side-text,
.cv-sheet.km-font .entry-meta,
.cv-sheet.km-font .entry-desc,
.cv-sheet.km-font .rate-label {
  font-family: 'Khmer OS Battambang', 'Kantumruy Pro', sans-serif !important;
  font-size: 12px !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
}

.cv-sheet.km-font .pill-heading,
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
  .cv-sheet.golden11-template {
    box-shadow: none;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>