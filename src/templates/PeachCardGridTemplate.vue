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

const labels = computed(() => ({
  objective: props.lang === 'km' ? 'គោលបំណង' : 'OBJECTIVE',
  languages: props.t?.languages || (props.lang === 'km' ? 'ភាសា' : 'LANGUAGES'),
  skills: props.t?.skills || (props.lang === 'km' ? 'ជំនាញ' : 'SKILLS'),
  hobbies: props.t?.hobbies || (props.lang === 'km' ? 'ចំណង់ចំណូលចិត្ត' : 'INTERESTS'),
  education: props.t?.education || (props.lang === 'km' ? 'ការអប់រំ' : 'EDUCATION'),
  experience: props.t?.experience || (props.lang === 'km' ? 'បទពិសោធន៍ការងារ' : 'WORK EXPERIENCE'),
  projects: props.t?.projects || (props.lang === 'km' ? 'គម្រោង' : 'PROJECTS'),
  awards: props.t?.awards || (props.lang === 'km' ? 'ពានរង្វាន់' : 'AWARDS'),
  references: props.t?.references || (props.lang === 'km' ? 'អ្នកយោង' : 'REFERENCES'),
}));
</script>

<template>
  <article class="cv-sheet peach-card-template" :class="{ 'km-font': lang === 'km' }">
    <header class="top">
      <img :src="resume.photo" alt="Profile photo" class="avatar" />
      <div class="title-box">
        <h1>{{ resume.fullName || `${resume.firstName || ''} ${resume.lastName || ''}`.trim() }}</h1>
        <div class="line"></div>
        <div class="role" v-if="resume.jobTitle">{{ resume.jobTitle }}</div>
      </div>
    </header>

    <div class="grid">
      <div class="col">
        <section class="card" v-if="resume.email || resume.phone || resume.linkedin || resume.location">
          <ul class="contact">
            <li v-if="resume.email">{{ resume.email }}</li>
            <li v-if="resume.phone">{{ resume.phone }}</li>
            <li v-if="resume.linkedin">{{ resume.linkedin }}</li>
            <li v-if="resume.location">{{ resume.location }}</li>
          </ul>
        </section>

        <section class="card" v-if="resume.summary">
          <div class="card-head">{{ labels.objective }}</div>
          <p>{{ resume.summary }}</p>
        </section>

        <section class="card" v-if="ratedLanguages.length || ratedSkills.length || hasHobbies">
          <div
            v-if="ratedLanguages.length"
            class="card-section"
            :class="{ 'card-divider': ratedSkills.length || hasHobbies }"
          >
            <div class="card-head">{{ labels.languages }}</div>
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
            v-if="ratedSkills.length"
            class="card-section"
            :class="{ 'card-divider': hasHobbies }"
          >
            <div class="card-head">{{ labels.skills }}</div>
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

          <div v-if="hasHobbies" class="card-section">
            <div class="card-head">{{ labels.hobbies }}</div>
            <p>{{ resume.hobbies.join(', ') }}</p>
          </div>
        </section>
      </div>

      <div class="col">
        <section class="card" v-if="resume.educations?.length">
          <div class="card-head">{{ labels.education }}</div>
          <div v-for="(edu, i) in resume.educations" :key="i" class="entry">
            <strong>{{ edu.school }}</strong>
            <div>{{ edu.degree }} · {{ edu.year }}</div>
          </div>
        </section>

        <section class="card" v-if="parsedExperiences.length">
          <div class="card-head">{{ labels.experience }}</div>
          <div v-for="(exp, i) in parsedExperiences" :key="i" class="entry">
            <strong>{{ exp.company }} — {{ exp.role }}</strong>
            <div class="period">{{ exp.period }}</div>
            <ul>
              <li v-for="(b, j) in exp.bullets" :key="j">{{ b }}</li>
            </ul>
          </div>
        </section>

        <section class="card" v-if="resume.projects?.length">
          <div class="card-head">{{ labels.projects }}</div>
          <div v-for="(prj, i) in resume.projects" :key="i" class="entry">
            <strong>{{ prj.name }}</strong>
            <div class="period">{{ prj.tech }}</div>
            <p>{{ prj.summary }}</p>
          </div>
        </section>

        <section class="card" v-if="resume.awards?.length">
          <div class="card-head">{{ labels.awards }}</div>
          <div v-for="(aw, i) in resume.awards" :key="'aw-' + i" class="entry">
            <strong>{{ aw.title }}</strong>
            <div class="period" v-if="aw.year">{{ aw.year }}</div>
            <p v-if="aw.detail">{{ aw.detail }}</p>
          </div>
        </section>

        <section class="card" v-if="resume.references?.length">
          <div class="card-head">{{ labels.references }}</div>
          <div v-for="(refItem, i) in resume.references" :key="'ref-' + i" class="entry">
            <strong>{{ refItem.name }}</strong>
            <div class="period" v-if="refItem.role">{{ refItem.role }}</div>
            <p v-if="refItem.contact">{{ refItem.contact }}</p>
          </div>
        </section>
      </div>
    </div>
  </article>
</template>

<style scoped>
.cv-sheet {
  width: 210mm;
  min-height: 297mm;
  background: linear-gradient(135deg, #fff 55%, #f6d5b8 55%);
  padding: 24px;
  color: #1f2937;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}
.cv-sheet.km-font {
  font-family: 'Kantumruy Pro', 'Noto Sans Khmer', 'Segoe UI', sans-serif;
}
.top {
  display: flex;
  align-items: center;
  gap: 28px;
  margin-bottom: 18px;
}
.avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #fff;
}
.title-box {
  flex: 1;
  text-align: center;
}
.title-box h1 {
  margin: 0;
  font-size: 15px;
  letter-spacing: 1px;
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif !important;
}
.km-font .title-box h1,
.km-font .card-head {
  letter-spacing: 0;
}
.line {
  height: 1px;
  background: #9ca3af;
  margin: 8px auto;
  width: 75%;
}
.role {
  color: #6b7280;
  font-size: 13px;
}
.grid {
  display: grid;
  grid-template-columns: 38% 62%;
  gap: 16px;
}
.col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.card {
  background: rgba(255, 255, 255, 0.94);
  border-radius: 10px;
  padding: 14px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
  break-inside: avoid;
}
.card-section:not(:first-child) {
  margin-top: 14px;
}
.card-divider {
  padding-bottom: 14px;
  border-bottom: 1px solid #e5e7eb;
}
.card-head {
  background: #fdb97d;
  color: #1f2937;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 1px;
  padding: 7px 10px;
  border-radius: 4px;
  margin-bottom: 10px;
}
.contact {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 12px;
  line-height: 1.8;
  word-break: break-word;
}
.entry {
  margin-bottom: 10px;
  font-size: 12px;
}
.period {
  color: #6b7280;
  font-size: 11px;
}
.rate-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.rate-row {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.rate-label {
  font-size: 11.8px;
  color: #1f2937;
}
.rate-line-track {
  height: 4px;
  border-radius: 999px;
  background: #fde6cf;
  overflow: hidden;
}
.rate-line-fill {
  height: 100%;
  background: #ea580c;
  border-radius: 999px;
}
.rate-stars {
  display: flex;
  gap: 2px;
  font-size: 13px;
  line-height: 1;
}
.star {
  color: #d1d5db;
}
.star.filled {
  color: #d97706;
}
p,
ul {
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 1.5;
}
ul {
  padding-left: 16px;
}

@media print {
  .cv-sheet {
    box-shadow: none;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>