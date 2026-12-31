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
  experience:
    props.t?.experience ||
    (props.lang === 'km' ? 'បទពិសោធន៍វិជ្ជាជីវៈ' : 'Professional Experience'),
  education:
    props.t?.education || (props.lang === 'km' ? 'ការអប់រំ' : 'Education'),
  awards:
    props.t?.awards || (props.lang === 'km' ? 'ពានរង្វាន់' : 'Awards'),
  languages: props.t?.languages || (props.lang === 'km' ? 'ភាសា' : 'Languages'),
  skills: props.t?.skills || (props.lang === 'km' ? 'ជំនាញ' : 'Skills'),
  hobbies: props.t?.hobbies || (props.lang === 'km' ? 'ចំណង់ចំណូលចិត្ត' : 'Hobbies'),
  projects: props.t?.projects || (props.lang === 'km' ? 'គម្រោង' : 'Projects'),
  references: props.t?.references || (props.lang === 'km' ? 'អ្នកយោង' : 'References'),
}));
</script>

<template>
  <article class="cv-sheet purple-ribbon-template" :class="{ 'km-font': lang === 'km' }">
    <div class="layout">
      <section class="left-col">
        <header class="banner">
          <img :src="resume.photo" alt="Profile photo" class="avatar" />
          <div class="banner-text">
            <h1>{{ resume.fullName || `${resume.firstName || ''} ${resume.lastName || ''}`.trim() }}</h1>
            <div class="role" v-if="resume.jobTitle">{{ resume.jobTitle }}</div>
          </div>
        </header>

        <div class="pill-bar" v-if="parsedExperiences.length">{{ labels.experience }}</div>
        <div class="timeline" v-if="parsedExperiences.length">
          <div v-for="(exp, i) in parsedExperiences" :key="i" class="tl-item">
            <span class="dot"></span>
            <div class="tl-head">
              <div>
                <strong>{{ exp.company }}</strong>
                <div class="sub">{{ exp.role }}</div>
              </div>
              <div class="period">{{ exp.period }}</div>
            </div>
            <ul>
              <li v-for="(b, j) in exp.bullets" :key="j">{{ b }}</li>
            </ul>
          </div>
        </div>

        <div class="pill-bar" v-if="resume.educations?.length">{{ labels.education }}</div>
        <div class="cert-list" v-if="resume.educations?.length">
          <div v-for="(edu, i) in resume.educations" :key="'edu-' + i" class="cert-item">
            <strong>{{ edu.degree }}</strong>
            <div>{{ edu.school }} {{ edu.year ? `· ${edu.year}` : '' }}</div>
          </div>
        </div>

        <div class="pill-bar" v-if="resume.projects?.length">{{ labels.projects }}</div>
        <div class="cert-list" v-if="resume.projects?.length">
          <div v-for="(prj, i) in resume.projects" :key="'prj-' + i" class="cert-item">
            <strong>{{ prj.name }}</strong>
            <div>{{ prj.tech ? `${prj.tech} · ` : '' }}{{ prj.summary }}</div>
          </div>
        </div>

        <div class="pill-bar" v-if="resume.awards?.length">{{ labels.awards }}</div>
        <div class="cert-list" v-if="resume.awards?.length">
          <div v-for="(aw, i) in resume.awards" :key="'aw-' + i" class="cert-item">
            <strong>{{ aw.title }}</strong>
            <div>{{ aw.detail }} {{ aw.year ? `· ${aw.year}` : '' }}</div>
          </div>
        </div>

        <div class="pill-bar" v-if="resume.references?.length">{{ labels.references }}</div>
        <div class="cert-list" v-if="resume.references?.length">
          <div v-for="(refItem, i) in resume.references" :key="'ref-' + i" class="cert-item">
            <strong>{{ refItem.name }}</strong>
            <div>{{ refItem.role }}{{ refItem.contact ? ` · ${refItem.contact}` : '' }}</div>
          </div>
        </div>
      </section>

      <aside class="right-col">
        <div class="contact-box">
          <div v-if="resume.location">{{ resume.location }}</div>
          <div v-if="resume.phone">{{ resume.phone }}</div>
          <div v-if="resume.email">{{ resume.email }}</div>
          <div v-if="resume.linkedin">{{ resume.linkedin }}</div>
        </div>

        <p class="summary" v-if="resume.summary">{{ resume.summary }}</p>

        <section
          v-if="ratedLanguages.length"
          class="side-sec"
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
          class="side-sec"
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

        <section v-if="hasHobbies" class="side-sec">
          <h3>{{ labels.hobbies }}</h3>
          <ul class="side-list">
            <li v-for="(h, i) in resume.hobbies" :key="'hb-' + i">{{ h }}</li>
          </ul>
        </section>
      </aside>
    </div>
  </article>
</template>

<style scoped>
.cv-sheet {
  width: 210mm;
  min-height: 297mm;
  background: #f6f5f8;
  color: #1f2937;
  overflow: hidden;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}
.cv-sheet.km-font {
  font-family: 'Kantumruy Pro', 'Noto Sans Khmer', 'Segoe UI', sans-serif;
}
.layout {
  display: grid;
  grid-template-columns: 65% 35%;
  min-height: 297mm;
}
.left-col {
  padding: 26px 0 28px;
}
.banner {
  background: #964ec2;
  color: #fff;
  padding: 16px 20px 16px 16px;
  border-radius: 0 999px 999px 0;
  display: flex;
  align-items: center;
  gap: 16px;
  margin-right: 15px;
  position: relative;
  z-index: 2;
}
.avatar {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #c084fc;
}
.banner h1 {
  margin: 0;
  font-size: 15px;
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif !important;
}
.banner .role {
  font-size: 14px;
  opacity: 0.95;
}
.pill-bar {
  margin: 24px 26px 14px 0;
  background: #964ec2;
  color: #fff;
  font-weight: 700;
  font-size: 13px;
  padding: 8px 22px;
  border-radius: 0 999px 999px 0;
}
.timeline {
  padding: 0 24px 0 34px;
  border-left: 2px solid #c4b5fd;
  margin-left: 24px;
}
.tl-item {
  position: relative;
  margin-bottom: 16px;
  break-inside: avoid;
}
.dot {
  position: absolute;
  left: -40px;
  top: 4px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #964ec2;
}
.tl-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 12.5px;
}
.tl-head strong,
.sub,
.cert-item strong {
  color: #8b3fc0;
}
.period {
  font-size: 11.5px;
  color: #374151;
  text-align: right;
  white-space: nowrap;
}
ul {
  margin: 6px 0 0;
  padding-left: 16px;
  font-size: 11.8px;
  line-height: 1.5;
}
.cert-list {
  padding: 0 24px;
  font-size: 12px;
}
.cert-item {
  margin-bottom: 10px;
  break-inside: avoid;
}
.right-col {
  background: #ebe4fb;
  padding: 28px 22px;
}
.contact-box {
  color: #3b0764;
  font-size: 11.5px;
  line-height: 1.65;
  margin-top: 86px;
  margin-bottom: 24px;
  word-break: break-word;
}
.summary {
  color: #8b3fc0;
  font-weight: 700;
  font-size: 13px;
  line-height: 1.55;
}
.side-sec {
  margin-top: 18px;
}
.side-divider {
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(139, 63, 192, 0.25);
}
.right-col h3 {
  color: #8b3fc0;
  margin: 0 0 10px;
  font-size: 14px;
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
  color: #1f2937;
}
.rate-line-track {
  height: 5px;
  border-radius: 999px;
  border: 1px solid #a855f7;
  background: rgba(255, 255, 255, 0.65);
  overflow: hidden;
}
.rate-line-fill {
  height: 100%;
  background: #964ec2;
  border-radius: 999px;
}
.rate-stars {
  display: flex;
  gap: 2px;
  font-size: 13px;
  line-height: 1;
}
.star {
  color: rgba(139, 63, 192, 0.22);
}
.star.filled {
  color: #d97706;
}
.side-list {
  margin: 0;
  padding-left: 16px;
  font-size: 12px;
  line-height: 1.65;
  color: #1f2937;
}

@media print {
  .cv-sheet {
    box-shadow: none;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>