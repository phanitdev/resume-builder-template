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
  contact: props.t?.contact || (props.lang === 'km' ? 'ទំនាក់ទំនង' : 'CONTACT'),
  profile: props.t?.aboutMe || (props.lang === 'km' ? 'ប្រវត្តិសង្ខេប' : 'PROFILE'),
  experience: props.t?.experience || (props.lang === 'km' ? 'បទពិសោធន៍ការងារ' : 'EXPERIENCE'),
  projects: props.t?.projects || (props.lang === 'km' ? 'គម្រោង' : 'PROJECTS'),
  education: props.t?.education || (props.lang === 'km' ? 'ការអប់រំ' : 'EDUCATION'),
  languages: props.t?.languages || (props.lang === 'km' ? 'ភាសា' : 'LANGUAGES'),
  skills: props.t?.skills || (props.lang === 'km' ? 'ជំនាញ' : 'SKILLS'),
  awards: props.t?.awards || (props.lang === 'km' ? 'ពានរង្វាន់' : 'AWARDS'),
  references: props.t?.references || (props.lang === 'km' ? 'អ្នកយោង' : 'REFERENCES'),
  hobbies: props.t?.hobbies || (props.lang === 'km' ? 'ចំណង់ចំណូលចិត្ត' : 'HOBBIES'),
}));
</script>

<template>
  <article class="cv-sheet modern-theme" :class="{ 'km-font': lang === 'km' }">
    <aside class="sidebar">
      <img :src="resume.photo" alt="Profile photo" class="avatar" />
      <h1 class="name">
        {{ displayNameParts.first }} <span>{{ displayNameParts.last }}</span>
      </h1>
      <div class="role" v-if="resume.jobTitle">{{ resume.jobTitle }}</div>

      <div class="block" v-if="resume.phone || resume.email || resume.location || resume.linkedin">
        <h3>{{ labels.contact }}</h3>
        <ul>
          <li v-if="resume.phone">{{ resume.phone }}</li>
          <li v-if="resume.email">{{ resume.email }}</li>
          <li v-if="resume.location">{{ resume.location }}</li>
          <li v-if="resume.linkedin">{{ resume.linkedin }}</li>
        </ul>
      </div>

      <div
        class="block"
        :class="{ 'side-divider': ratedSkills.length || hasHobbies }"
        v-if="ratedLanguages.length"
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
      </div>

      <div
        class="block"
        :class="{ 'side-divider': hasHobbies }"
        v-if="ratedSkills.length"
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
      </div>

      <div class="block" v-if="hasHobbies">
        <h3>{{ labels.hobbies }}</h3>
        <ul>
          <li v-for="(h, i) in resume.hobbies" :key="'hb-' + i">{{ h }}</li>
        </ul>
      </div>
    </aside>

    <main class="main">
      <section class="section" v-if="resume.summary">
        <h2>{{ labels.profile }}</h2>
        <p class="summary">{{ resume.summary }}</p>
      </section>

      <section class="section" v-if="parsedExperiences.length">
        <h2>{{ labels.experience }}</h2>
        <div v-for="(exp, i) in parsedExperiences" :key="i" class="item">
          <div class="item-head">
            <strong>{{ exp.role }}</strong>
            <span>{{ exp.period }}</span>
          </div>
          <div class="company">{{ exp.company }}</div>
          <ul>
            <li v-for="(b, j) in exp.bullets" :key="j">{{ b }}</li>
          </ul>
        </div>
      </section>

      <section class="section" v-if="resume.projects?.length">
        <h2>{{ labels.projects }}</h2>
        <div v-for="(prj, i) in resume.projects" :key="'p-' + i" class="item">
          <div class="item-head">
            <strong>{{ prj.name }}</strong>
            <span>{{ prj.tech }}</span>
          </div>
          <p class="summary">{{ prj.summary }}</p>
        </div>
      </section>

      <section class="section" v-if="resume.educations?.length">
        <h2>{{ labels.education }}</h2>
        <div v-for="(edu, i) in resume.educations" :key="i" class="item">
          <div class="item-head">
            <strong>{{ edu.degree }}</strong>
            <span>{{ edu.year }}</span>
          </div>
          <div class="company">{{ edu.school }}</div>
        </div>
      </section>

      <section class="section" v-if="resume.awards?.length">
        <h2>{{ labels.awards }}</h2>
        <div v-for="(aw, i) in resume.awards" :key="'a-' + i" class="item">
          <div class="item-head">
            <strong>{{ aw.title }}</strong>
            <span>{{ aw.year }}</span>
          </div>
          <p class="summary">{{ aw.detail }}</p>
        </div>
      </section>

      <section class="section" v-if="resume.references?.length">
        <h2>{{ labels.references }}</h2>
        <div v-for="(refItem, i) in resume.references" :key="'r-' + i" class="item">
          <div class="item-head">
            <strong>{{ refItem.name }}</strong>
            <span>{{ refItem.role }}</span>
          </div>
          <div class="company">{{ refItem.contact }}</div>
        </div>
      </section>
    </main>
  </article>
</template>

<style scoped>
.cv-sheet {
  width: 210mm;
  min-height: 297mm;
  background: #fff;
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.14);
  display: grid;
  grid-template-columns: 33% 67%;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}
.cv-sheet.km-font {
  font-family: 'Kantumruy Pro', 'Noto Sans Khmer', 'Segoe UI', sans-serif;
}
.sidebar {
  background: #0f172a;
  color: #f8fafc;
  padding: 28px 22px;
}
.avatar {
  width: 112px;
  height: 112px;
  border-radius: 14px;
  object-fit: cover;
  display: block;
  margin-bottom: 14px;
  border: 2px solid #38bdf8;
}
.name {
  color: #38bdf8;
  margin: 0;
  font-size: 15px;
  line-height: 1.15;
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif !important;
}
.name span {
  color: #38bdf8;
  font-size: 15px;
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif !important;
}
.role {
  color: #94a3b8;
  font-size: 13px;
  margin-top: 4px;
}
.block {
  margin-top: 22px;
}
.side-divider {
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.25);
}
.block h3 {
  font-size: 11.5px;
  letter-spacing: 1.5px;
  color: #38bdf8;
  margin: 0 0 8px;
  border-bottom: 1px solid #1e293b;
  padding-bottom: 4px;
  text-transform: uppercase;
}
.km-font .block h3,
.km-font .section h2 {
  letter-spacing: 0;
  text-transform: none;
}
.block ul {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 12px;
  line-height: 1.65;
  color: #e2e8f0;
  word-break: break-word;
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
  color: #e2e8f0;
}
.rate-line-track {
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
  overflow: hidden;
}
.rate-line-fill {
  height: 100%;
  background: #38bdf8;
  border-radius: 999px;
}
.rate-stars {
  display: flex;
  gap: 3px;
  font-size: 13px;
  line-height: 1;
}
.star {
  color: rgba(255, 255, 255, 0.25);
}
.star.filled {
  color: #facc15;
}
.main {
  padding: 32px;
  color: #0f172a;
}
.section {
  margin-bottom: 24px;
}
.section h2 {
  font-size: 14px;
  letter-spacing: 1.5px;
  color: #0f172a;
  border-bottom: 2px solid #38bdf8;
  padding-bottom: 4px;
  margin: 0 0 12px;
  text-transform: uppercase;
}
.summary {
  margin: 4px 0 0;
  font-size: 12.5px;
  line-height: 1.6;
  color: #334155;
}
.item {
  margin-bottom: 14px;
  break-inside: avoid;
}
.item-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
}
.item-head span {
  color: #64748b;
  font-size: 12px;
  white-space: nowrap;
}
.company {
  font-size: 12px;
  color: #475569;
  margin-top: 2px;
}
.item ul {
  margin: 6px 0 0;
  padding-left: 18px;
  font-size: 12.5px;
  line-height: 1.55;
  color: #1e293b;
}

@media print {
  .cv-sheet {
    box-shadow: none;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>