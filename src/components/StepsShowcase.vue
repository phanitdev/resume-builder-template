<script setup>
import { computed, markRaw, onBeforeUnmount, onMounted, ref } from 'vue';
import ModernSidebarTemplate from '../templates/ModernSidebarTemplate.vue';
import Golden11 from '../templates/Golden11.vue';
import MinimalExecutiveTemplate from '../templates/MinimalExecutiveTemplate.vue';
import RibbonTealTemplate from '../templates/RibbonTealTemplate.vue';

const props = defineProps({
  lang: {
    type: String,
    default: 'en',
  },
  autoSlide: {
    type: Boolean,
    default: true,
  },
  intervalMs: {
    type: Number,
    default: 3800,
  },
});

const emit = defineEmits(['use-template', 'open-dashboard']);

const isKhmer = computed(() => props.lang === 'km');
const activeStep = ref(0);
const splitPos = ref(54);
const activeCardIndex = ref(0);
const isPaused = ref(false);
const previewError = ref('');
let timerId = null;

const defaultPhoto =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
      <rect width="240" height="240" fill="#cbd5e1"/>
      <text x="120" y="142" text-anchor="middle" font-size="72" font-family="sans-serif" font-weight="700" fill="#0f172a">JD</text>
    </svg>`
  );

const sampleResumeData = {
  id: 'preview-sample',
  title: 'Frontend Developer – JOHN Dev',
  template: 'golden2',
  updatedLabel: 'just now',
  updatedHours: 0,
  fullName: 'JOHN DEV',
  firstName: 'JOHN',
  lastName: 'Dev',
  jobTitle: 'Frontend Developer',
  email: 'john.dev@example.com',
  phone: '+855 12 345 678',
  location: 'Phnom Penh, Cambodia',
  linkedin: 'johndev.dev',
  photo: defaultPhoto,
  summary:
    'Passionate frontend developer with 4+ years of experience building clean, accessible web apps for Cambodian businesses. A strong team player who loves learning new tools.',
  skills: [
    { name: 'Vue.js', level: 5 },
    { name: 'JavaScript', level: 5 },
    { name: 'HTML & CSS', level: 4 },
    { name: 'Node.js', level: 3 },
  ],
  skillRateStyle: 'line',
  languages: [
    { name: 'Khmer – Native', level: 5 },
    { name: 'English – Fluent', level: 4 },
    { name: 'French – Basic', level: 2 },
  ],
  languageRateStyle: 'line',
  experiences: [
    {
      role: 'Senior Frontend Developer',
      company: 'Angkor Tech',
      period: '2022 – Present',
      bulletsText:
        'Lead a team of 4 developers.\nBuilt Vue.js dashboards for banking clients.\nImproved page load speed by 40%.',
    },
    {
      role: 'Web Developer',
      company: 'Mekong Digital',
      period: '2020 – 2022',
      bulletsText: 'Built responsive websites for local SMEs.',
    },
  ],
  projects: [
    {
      name: 'Khmer Resume Studio',
      tech: 'Vue 3, Vite, CSS',
      summary: 'Bilingual Khmer & English resume builder with print-ready A4 PDF export.',
    },
  ],
  educations: [
    {
      degree: 'B.Sc. Computer Science',
      year: '2016 – 2020',
      school: 'Royal University of Phnom Penh',
    },
    {
      degree: 'High School Diploma',
      year: '2013 – 2016',
      school: 'Sisowath High School',
    },
  ],
  hobbies: ['Reading', 'UI Design', 'Photography'],
  awards: [],
  references: [],
};

const templateSlides = [
  {
    id: 'golden2',
    name: 'Golden 2',
    subtitle: 'Dark Sidebar · A4',
    component: markRaw(ModernSidebarTemplate),
  },
  {
    id: 'golden11',
    name: 'Golden 11',
    subtitle: 'Wave Blue · A4',
    component: markRaw(Golden11),
  },
  {
    id: 'golden3',
    name: 'Golden 3',
    subtitle: 'Executive · Clean',
    component: markRaw(MinimalExecutiveTemplate),
  },
  {
    id: 'golden1',
    name: 'Golden 1',
    subtitle: 'Ribbon Teal · Modern',
    component: markRaw(RibbonTealTemplate),
  },
];

const steps = computed(() =>
  isKhmer.value
    ? [
        { num: '01', title: 'ជ្រើសរើស Template', desc: 'Auto Slide គំរូ A4 ពេញទំហំ ដូច Golden-2 ជាមួយទិន្នន័យផ្ទាល់។' },
        { num: '02', title: 'បំពេញ & ប្រៀបធៀប', desc: 'អូសបន្ទាត់ Notes vs A4 ដើម្បីមើលការផ្លាស់ប្ដូរ។' },
        { num: '03', title: 'Export PDF ឬ JSON', desc: 'បោះពុម្ពខ្នាត A4 ស្អាត ឬរក្សាទុកក្នុង LocalStorage។' },
      ]
    : [
        { num: '01', title: 'Pick a Template', desc: 'Auto-sliding full-scale A4 previews like Golden-2.' },
        { num: '02', title: 'Compare & Refine', desc: 'Drag the split handle from raw notes to A4 sheet.' },
        { num: '03', title: 'Export & Print', desc: 'Save print-ready A4 PDF or JSON backup.' },
      ]
);

const currentSlide = computed(() => templateSlides[activeCardIndex.value] || templateSlides[0]);

function selectStep(index) {
  activeStep.value = index;
  previewError.value = '';
}

function goToSlide(index) {
  activeCardIndex.value = (index + templateSlides.length) % templateSlides.length;
  previewError.value = '';
}

function prevTemplate() {
  goToSlide(activeCardIndex.value - 1);
}

function nextTemplate() {
  goToSlide(activeCardIndex.value + 1);
}

function startAutoSlide() {
  stopAutoSlide();
  if (!props.autoSlide) return;
  timerId = window.setInterval(() => {
    if (!isPaused.value && activeStep.value !== 1) {
      nextTemplate();
    }
  }, props.intervalMs);
}

function stopAutoSlide() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

onMounted(startAutoSlide);
onBeforeUnmount(stopAutoSlide);
</script>

<template>
  <section
    class="steps-showcase"
    :class="{ 'km-ui': isKhmer }"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
  >
    <div class="showcase-head">
      <div>
        <span class="eyebrow">{{ isKhmer ? 'ដំណើរការ ៣ ជំហាន' : '3 Simple Steps' }}</span>
        <h2>{{ isKhmer ? 'មើល Template ធំ និង Auto Slide' : 'Live Template Stage & Auto Slide' }}</h2>
      </div>

      <div class="step-tabs" role="tablist">
        <button
          v-for="(step, idx) in steps"
          :key="step.num"
          type="button"
          class="step-tab"
          :class="{ active: activeStep === idx }"
          @click="selectStep(idx)"
        >
          <span>{{ step.num }}</span>
          <strong>{{ step.title }}</strong>
        </button>
      </div>
    </div>

    <div class="showcase-grid">
      <div class="step-list">
        <article
          v-for="(step, idx) in steps"
          :key="step.num"
          class="step-item"
          :class="{ active: activeStep === idx }"
          @click="selectStep(idx)"
        >
          <div class="step-badge">{{ step.num }}</div>
          <div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.desc }}</p>
          </div>
        </article>

        <div class="stage-cta">
          <button
            type="button"
            class="btn-use"
            @click="emit('use-template', currentSlide.id)"
          >
            {{ isKhmer ? 'ប្រើគំរូនេះ' : 'Use template' }} · {{ currentSlide.name }}
          </button>
          <button type="button" class="btn-link" @click="emit('open-dashboard')">
            {{ isKhmer ? 'បើក Dashboard' : 'Open Dashboard' }} →
          </button>
        </div>
      </div>

      <div class="stage-card">
        <div class="stage-topbar">
          <div class="mode-pills">
            <button
              type="button"
              :class="{ active: activeStep !== 1 }"
              @click="activeStep = 0"
            >
              {{ isKhmer ? 'Auto Slide គំរូ' : 'Template Auto Slide' }}
            </button>
            <button
              type="button"
              :class="{ active: activeStep === 1 }"
              @click="activeStep = 1"
            >
              {{ isKhmer ? 'Notes vs A4' : 'Notes vs A4' }}
            </button>
          </div>

          <div v-if="activeStep !== 1" class="slide-controls">
            <span class="slide-pill">
              {{ currentSlide.name }} · {{ isPaused ? (isKhmer ? 'ផ្អាក' : 'Paused') : 'Auto' }}
            </span>
            <button type="button" @click="prevTemplate" aria-label="Previous">‹</button>
            <button type="button" @click="nextTemplate" aria-label="Next">›</button>
          </div>
        </div>

        <div v-if="activeStep !== 1" class="slide-viewport">
          <Transition name="slide-fade" mode="out-in">
            <div
              :key="currentSlide.id"
              class="template-frame"
              @click="emit('use-template', currentSlide.id)"
            >
              <div v-if="previewError" class="preview-fallback">{{ previewError }}</div>
              <div v-else class="a4-scaler">
                <component
                  :is="currentSlide.component"
                  :data="sampleResumeData"
                  :resume="sampleResumeData"
                  :lang="lang"
                />
              </div>
            </div>
          </Transition>

          <div class="slide-dots">
            <button
              v-for="(slide, idx) in templateSlides"
              :key="slide.id"
              type="button"
              class="dot-btn"
              :class="{ active: idx === activeCardIndex }"
              @click="goToSlide(idx)"
            >
              {{ slide.name }}
            </button>
          </div>
        </div>

        <div v-else class="split-stage">
          <div class="split-box">
            <div class="layer layer-finished">
              <div class="sheet-tag">Golden 2 · A4</div>
              <div class="a4-scaler split-scaler">
                <component
                  :is="templateSlides[0].component"
                  :data="sampleResumeData"
                  :resume="sampleResumeData"
                  :lang="lang"
                />
              </div>
            </div>

            <div
              class="layer layer-notes"
              :style="{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }"
            >
              <div class="sheet-tag muted">Plain Notes</div>
              <pre>name: JOHN DEV
role: Frontend Developer
contact: +855 12 345 678 · john.dev@example.com
languages: Khmer (Native), English (Fluent)
skills: Vue.js, JavaScript, HTML & CSS, Node.js
experience:
  - Senior Frontend Developer @ Angkor Tech (2022–Present)
  - Web Developer @ Mekong Digital (2020–2022)</pre>
            </div>

            <div class="split-divider" :style="{ left: `${splitPos}%` }">
              <span>⇄</span>
            </div>
          </div>

          <input
            v-model.number="splitPos"
            type="range"
            min="12"
            max="88"
            class="split-slider"
            aria-label="Compare notes and finished A4"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.steps-showcase {
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(124, 58, 237, 0.14);
  border-radius: 24px;
  padding: 28px;
  color: #0f172a;
  box-shadow: 0 20px 44px -24px rgba(76, 29, 149, 0.22);
}

.showcase-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.eyebrow {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 800;
  color: #5b21b6;
  background: rgba(124, 58, 237, 0.1);
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 6px;
}

.showcase-head h2 {
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  color: #0f172a;
}

.step-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.step-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 13px;
  border-radius: 12px;
  border: 1px solid rgba(15, 23, 42, 0.1);
  background: rgba(255, 255, 255, 0.92);
  color: #334155;
  cursor: pointer;
  transition: all 0.22s ease;
}

.step-tab.active {
  background: #7c3aed;
  color: #fff;
  border-color: #7c3aed;
  box-shadow: 0 10px 22px -10px rgba(109, 40, 217, 0.6);
}

.showcase-grid {
  display: grid;
  grid-template-columns: 0.72fr 1.28fr;
  gap: 24px;
  align-items: start;
}

.step-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.step-item {
  display: flex;
  gap: 14px;
  padding: 16px;
  border-radius: 16px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: rgba(255, 255, 255, 0.78);
  cursor: pointer;
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.step-item.active {
  background: #ffffff;
  border-color: rgba(124, 58, 237, 0.45);
  transform: translateX(6px);
  box-shadow: 0 14px 28px -18px rgba(109, 40, 217, 0.35);
}

.step-badge {
  flex: 0 0 auto;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 13px;
  color: #5b21b6;
  background: rgba(124, 58, 237, 0.12);
}

.step-item h3 {
  margin: 0 0 4px;
  font-size: 15.5px;
  color: #0f172a;
}

.step-item p {
  margin: 0;
  font-size: 13px;
  color: #475569;
  line-height: 1.55;
}

.stage-cta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
  flex-wrap: wrap;
}

.btn-use {
  background: linear-gradient(135deg, #7c3aed, #5b21b6);
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 11px 18px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.btn-link {
  background: transparent;
  border: none;
  color: #5b21b6;
  font-weight: 700;
  cursor: pointer;
}

.stage-card {
  background: linear-gradient(180deg, #f8faff 0%, #eef2ff 100%);
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 20px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stage-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.mode-pills {
  display: flex;
  gap: 6px;
  background: rgba(255, 255, 255, 0.8);
  padding: 4px;
  border-radius: 10px;
}

.mode-pills button {
  border: none;
  background: transparent;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
  color: #475569;
  cursor: pointer;
}

.mode-pills button.active {
  background: #0f172a;
  color: #fff;
}

.slide-controls {
  display: flex;
  align-items: center;
  gap: 6px;
}

.slide-pill {
  font-size: 11.5px;
  font-weight: 700;
  color: #5b21b6;
  background: rgba(124, 58, 237, 0.12);
  padding: 5px 10px;
  border-radius: 999px;
}

.slide-controls button {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  border: 1px solid rgba(15, 23, 42, 0.12);
  background: #fff;
  font-weight: 800;
  cursor: pointer;
}

.slide-viewport {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.template-frame {
  height: 520px;
  border-radius: 16px;
  background: #0b1220;
  padding: 18px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  overflow: hidden;
  cursor: pointer;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
}

.preview-fallback {
  color: #e2e8f0;
  font-size: 14px;
  padding: 24px;
}

.a4-scaler {
  width: 794px;
  transform: scale(0.62);
  transform-origin: top center;
  pointer-events: none;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.45);
}

.slide-dots {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.dot-btn {
  border: 1px solid rgba(15, 23, 42, 0.12);
  background: #fff;
  color: #334155;
  font-size: 12px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.dot-btn.active {
  background: #7c3aed;
  border-color: #7c3aed;
  color: #fff;
}

.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(28px);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(-28px);
}

.split-stage {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.split-box {
  position: relative;
  height: 520px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(15, 23, 42, 0.12);
}

.layer {
  position: absolute;
  inset: 0;
}

.layer-finished {
  background: #0b1220;
  padding: 18px;
  display: flex;
  justify-content: center;
}

.split-scaler {
  transform: scale(0.62);
}

.layer-notes {
  background: #f8fafc;
  color: #0f172a;
  padding: 28px;
}

.sheet-tag {
  position: relative;
  z-index: 3;
  display: inline-block;
  font-size: 11px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 999px;
  background: #ede9fe;
  color: #5b21b6;
  margin-bottom: 12px;
}

.sheet-tag.muted {
  background: #cbd5e1;
  color: #0f172a;
}

.layer-notes pre {
  margin: 0;
  font-size: 13px;
  line-height: 1.7;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  white-space: pre-wrap;
}

.split-divider {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #7c3aed;
  transform: translateX(-50%);
  pointer-events: none;
  z-index: 4;
}

.split-divider span {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: #7c3aed;
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 13px;
  box-shadow: 0 8px 20px rgba(109, 40, 217, 0.45);
}

.split-slider {
  width: 100%;
  accent-color: #7c3aed;
  cursor: ew-resize;
}

@media (max-width: 1040px) {
  .showcase-grid {
    grid-template-columns: 1fr;
  }
  .a4-scaler {
    transform: scale(0.48);
  }
  .template-frame,
  .split-box {
    height: 410px;
  }
}

@media (max-width: 640px) {
  .a4-scaler {
    transform: scale(0.36);
  }
  .template-frame,
  .split-box {
    height: 310px;
  }
}
</style>