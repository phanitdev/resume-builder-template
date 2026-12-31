<script setup>
import { computed } from 'vue';

const props = defineProps({
  lang: {
    type: String,
    default: 'en',
  },
  savedCount: {
    type: Number,
    default: 0,
  },
});

const emit = defineEmits(['open-dashboard', 'new-resume', 'use-template']);

const isKhmer = computed(() => props.lang === 'km');

const copy = computed(() =>
  isKhmer.value
    ? {
        badge: 'ស្ទូឌីយោបង្កើត CV ពីរភាសា (ខ្មែរ / អង់គ្លេស)',
        heroTitle: 'បង្កើត CV ខ្នាត A4 យ៉ាងលឿន និងស្អាត',
        heroSub:
          'គាំទ្រ 11 Templates (រួមទាំង Golden11), ពុម្ពអក្សរខ្មែរត្រឹមត្រូវ, រក្សាទុកក្នុង LocalStorage, នាំចូល/នាំចេញ JSON និងបោះពុម្ព PDF។',
        ctaDashboard: 'ចូលទៅ Dashboard',
        ctaNew: '+ បង្កើត CV ថ្មី',
        statTemplates: 'គំរូ Templates',
        statSaved: 'CV បានរក្សាទុក',
        statExport: 'ទម្រង់នាំចេញ',
        stepsTitle: 'របៀបប្រើប្រាស់ ៣ ជំហាន',
        steps: [
          { num: '01', title: 'ជ្រើសរើស Template', desc: 'រើសគំរូ A4 ដែលសមនឹងការងាររបស់អ្នក។' },
          { num: '02', title: 'បំពេញព័ត៌មាន & ភាសា', desc: 'វាយអត្ថបទខ្មែរ ឬអង់គ្លេស ជាមួយ Live Preview។' },
          { num: '03', title: 'Export PDF ឬ JSON', desc: 'បោះពុម្ពខ្នាត A4 ស្អាត ឬរក្សាទុក Backup។' },
        ],
        featuresTitle: 'មុខងារសំខាន់ៗ',
        features: [
          {
            icon: '✦',
            title: 'ពុម្ពអក្សរខ្មែរស្អាត',
            desc: 'ប្រើ Khmer OS Muol Light សម្រាប់ចំណងជើង និង Battambang/Kantumruy សម្រាប់អត្ថបទ ដោយគ្មាន letter-spacing ខុស។',
          },
          {
            icon: '⚡',
            title: 'Live Preview & Ratings',
            desc: 'ប្ដូររវាង Line និង Star rating សម្រាប់ជំនាញ និងភាសា ព្រមទាំង Zoom មើលខ្នាត A4 ផ្ទាល់។',
          },
          {
            icon: '⇄',
            title: 'JSON & LocalStorage Sync',
            desc: 'រក្សាទុកស្វ័យប្រវត្តិក្នុង browser និងងាយស្រួល Export/Import ទិន្នន័យ CV ដោយមិនបាត់បង់។',
          },
        ],
        templatesTitle: 'គំរូពេញនិយម',
        openTemplate: 'ប្រើគំរូនេះ',
      }
    : {
        badge: 'Bilingual Khmer & English Resume Studio',
        heroTitle: 'Craft Print-Ready A4 Resumes in Minutes',
        heroSub:
          'Switch across 11 curated templates (including Golden11), tune skill & language ratings, sync with LocalStorage, and export clean JSON or PDF.',
        ctaDashboard: 'Open Dashboard',
        ctaNew: '+ Create Resume',
        statTemplates: 'Templates',
        statSaved: 'Saved Resumes',
        statExport: 'A4 PDF / JSON',
        stepsTitle: '3 Simple Steps',
        steps: [
          { num: '01', title: 'Pick a Template', desc: 'Choose an A4 layout tailored to your role.' },
          { num: '02', title: 'Customize & Rate', desc: 'Edit Khmer or English copy with live preview.' },
          { num: '03', title: 'Export & Print', desc: 'Save as crisp A4 PDF or JSON backup.' },
        ],
        featuresTitle: 'Built for Speed & Craft',
        features: [
          {
            icon: '✦',
            title: 'Bilingual Typography',
            desc: 'Dedicated Khmer and English font rules with zero uppercase or tracking regressions.',
          },
          {
            icon: '⚡',
            title: 'Live Studio Stage',
            desc: 'Persistent navigation rail, accordion sections, zoom controls, and instant template cycling.',
          },
          {
            icon: '⇄',
            title: 'LocalStorage + JSON I/O',
            desc: 'Automatic browser persistence with one-click JSON backup and restore.',
          },
        ],
        templatesTitle: 'Featured Templates',
        openTemplate: 'Use template',
      }
);

const featuredTemplates = [
  { id: 'golden11', name: 'Golden 11', tag: 'Wave Blue', accent: '#1d4ed8', soft: '#dbeafe' },
  { id: 'golden3', name: 'Golden 3', tag: 'Executive', accent: '#0f172a', soft: '#e2e8f0' },
  { id: 'golden1', name: 'Golden 1', tag: 'Ribbon Teal', accent: '#0d9488', soft: '#ccfbf1' },
];
</script>

<template>
  <section class="home-wrap" :class="{ 'km-ui': isKhmer }">
    <div class="ambient-glow glow-purple" aria-hidden="true"></div>
    <div class="ambient-glow glow-teal" aria-hidden="true"></div>

    <div class="home-inner">
      <!-- Hero -->
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="badge-pill">
            <i class="pulse-dot"></i>
            {{ copy.badge }}
          </span>
          <h1 class="hero-title">{{ copy.heroTitle }}</h1>
          <p class="hero-sub">{{ copy.heroSub }}</p>

          <div class="hero-actions">
            <button type="button" class="btn-primary" @click="emit('open-dashboard')">
              {{ copy.ctaDashboard }}
            </button>
            <button type="button" class="btn-secondary" @click="emit('new-resume')">
              {{ copy.ctaNew }}
            </button>
          </div>

          <div class="stats-row">
            <div class="stat-box">
              <strong>11</strong>
              <span>{{ copy.statTemplates }}</span>
            </div>
            <div class="stat-box">
              <strong>{{ savedCount }}</strong>
              <span>{{ copy.statSaved }}</span>
            </div>
            <div class="stat-box">
              <strong>A4</strong>
              <span>{{ copy.statExport }}</span>
            </div>
          </div>
        </div>

        <!-- Live Hero Mockup -->
        <div class="hero-preview-card" @click="emit('use-template', 'golden11')">
          <div class="preview-topbar">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
            <span class="preview-label">Golden11.vue · A4</span>
          </div>
          <div class="mock-sheet">
            <div class="mock-wave"></div>
            <div class="mock-header">
              <div class="mock-avatar">JD</div>
              <div>
                <div class="mock-name">JOHN DEV</div>
                <div class="mock-role">FULL-STACK DEVELOPER</div>
                <div class="mock-line w-90"></div>
                <div class="mock-line w-70"></div>
              </div>
            </div>
            <div class="mock-cols">
              <div class="mock-side">
                <div class="mock-pill">PROFILE</div>
                <div class="mock-line"></div>
                <div class="mock-pill">SKILLS</div>
                <div class="mock-bar"><i style="width: 90%"></i></div>
                <div class="mock-bar"><i style="width: 75%"></i></div>
              </div>
              <div class="mock-main">
                <div class="mock-pill">EXPERIENCE</div>
                <div class="mock-line w-80"></div>
                <div class="mock-line w-90"></div>
                <div class="mock-pill">EDUCATION</div>
                <div class="mock-line w-70"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick 3-Step Workflow -->
      <div class="section-block">
        <h2 class="section-title">{{ copy.stepsTitle }}</h2>
        <div class="steps-grid">
          <article
            v-for="(step, idx) in copy.steps"
            :key="step.num"
            class="step-card"
            :style="{ '--delay': `${idx * 70}ms` }"
          >
            <span class="step-num">{{ step.num }}</span>
            <div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.desc }}</p>
            </div>
          </article>
        </div>
      </div>

      <!-- Features -->
      <div class="section-block">
        <h2 class="section-title">{{ copy.featuresTitle }}</h2>
        <div class="feature-grid">
          <article
            v-for="(item, idx) in copy.features"
            :key="item.title"
            class="feature-card"
            :style="{ '--delay': `${idx * 70}ms` }"
          >
            <div class="feature-icon">{{ item.icon }}</div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>

      <!-- Featured Templates -->
      <div class="section-block">
        <div class="section-head-row">
          <h2 class="section-title">{{ copy.templatesTitle }}</h2>
          <button type="button" class="link-btn" @click="emit('open-dashboard')">
            {{ copy.ctaDashboard }} →
          </button>
        </div>

        <div class="template-grid">
          <article
            v-for="(tpl, idx) in featuredTemplates"
            :key="tpl.id"
            class="tpl-card"
            :style="{ '--delay': `${idx * 70}ms` }"
          >
            <div
              class="tpl-banner"
              :style="{ '--accent': tpl.accent, '--soft': tpl.soft }"
            >
              <span>{{ tpl.tag }}</span>
            </div>
            <div class="tpl-body">
              <h3>{{ tpl.name }}</h3>
              <button type="button" class="btn-use" @click="emit('use-template', tpl.id)">
                {{ copy.openTemplate }}
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes riseIn {
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes sheenSweep {
  0% {
    transform: translateX(-140%) skewX(-20deg);
  }
  100% {
    transform: translateX(260%) skewX(-20deg);
  }
}

@keyframes pulseDot {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.4);
    opacity: 0.65;
  }
}

.home-wrap {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 36px 24px 72px;
  color: #0f172a;
  background:
    radial-gradient(900px circle at 10% -6%, rgba(124, 58, 237, 0.16), transparent 55%),
    radial-gradient(760px circle at 92% 4%, rgba(20, 184, 166, 0.16), transparent 52%),
    radial-gradient(640px circle at 50% 100%, rgba(59, 130, 246, 0.12), transparent 60%),
    linear-gradient(180deg, #f8faff 0%, #f1f5f9 100%);
}

.ambient-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  pointer-events: none;
  z-index: 0;
}

.glow-purple {
  width: 340px;
  height: 340px;
  top: -80px;
  left: -80px;
  background: rgba(139, 92, 246, 0.18);
}

.glow-teal {
  width: 320px;
  height: 320px;
  top: 60px;
  right: -90px;
  background: rgba(45, 212, 191, 0.18);
}

.home-inner {
  position: relative;
  z-index: 1;
  max-width: 1240px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 32px;
  align-items: center;
}

.badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  color: #5b21b6;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(124, 58, 237, 0.24);
  box-shadow: 0 6px 18px -6px rgba(109, 40, 217, 0.18);
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #7c3aed;
  animation: pulseDot 2s ease-in-out infinite;
}

.hero-title {
  margin: 16px 0 12px;
  font-size: clamp(32px, 4.4vw, 50px);
  line-height: 1.14;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #0f172a;
}

.hero-sub {
  margin: 0 0 26px;
  font-size: 15.5px;
  line-height: 1.68;
  color: #475569;
  max-width: 58ch;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
}

.btn-primary {
  background: linear-gradient(135deg, #7c3aed, #5b21b6);
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 12px 22px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 14px 28px -8px rgba(109, 40, 217, 0.45);
  transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  filter: brightness(1.06);
  box-shadow: 0 18px 34px -8px rgba(109, 40, 217, 0.55);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.9);
  color: #0f172a;
  border: 1px solid rgba(15, 23, 42, 0.14);
  border-radius: 12px;
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 6px 18px -10px rgba(15, 23, 42, 0.15);
  transition: transform 0.18s ease, border-color 0.18s ease, background 0.18s ease;
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(124, 58, 237, 0.45);
  background: #ffffff;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  max-width: 480px;
}

.stat-box {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 16px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  box-shadow: 0 10px 26px -14px rgba(15, 23, 42, 0.12);
}

.stat-box strong {
  font-size: 24px;
  font-weight: 800;
  color: #5b21b6;
}

.stat-box span {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
}

/* Mockup Card */
.hero-preview-card {
  position: relative;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(124, 58, 237, 0.18);
  border-radius: 22px;
  padding: 14px;
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 24px 48px -20px rgba(76, 29, 149, 0.22);
  animation: riseIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
}

.hero-preview-card::after {
  content: '';
  position: absolute;
  inset: 0;
  width: 45%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.65), transparent);
  opacity: 0;
  pointer-events: none;
}

.hero-preview-card:hover {
  transform: translateY(-6px);
  border-color: rgba(124, 58, 237, 0.45);
  box-shadow: 0 30px 60px -20px rgba(76, 29, 149, 0.32);
}

.hero-preview-card:hover::after {
  opacity: 1;
  animation: sheenSweep 0.85s ease forwards;
}

.preview-topbar {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}
.dot.red { background: #ef4444; }
.dot.yellow { background: #f59e0b; }
.dot.green { background: #10b981; }

.preview-label {
  margin-left: auto;
  font-size: 11px;
  font-weight: 600;
  color: #64748b;
}

.mock-sheet {
  position: relative;
  background: #ffffff;
  color: #0f172a;
  border-radius: 14px;
  padding: 18px;
  overflow: hidden;
  border: 1px solid rgba(15, 23, 42, 0.06);
  box-shadow: 0 8px 24px -12px rgba(15, 23, 42, 0.14);
}

.mock-wave {
  position: absolute;
  top: -28px;
  left: -24px;
  width: 150px;
  height: 76px;
  background: linear-gradient(135deg, #1d4ed8, #93c5fd);
  border-bottom-right-radius: 90px;
}

.mock-header {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 12px;
  align-items: center;
  margin-bottom: 14px;
}

.mock-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #173766;
  color: #fff;
  font-weight: 800;
  display: grid;
  place-items: center;
  border: 3px solid #fff;
  box-shadow: 0 6px 14px rgba(23, 55, 102, 0.25);
}

.mock-name {
  font-weight: 800;
  font-size: 15px;
  color: #173766;
}

.mock-role {
  font-size: 10px;
  letter-spacing: 1px;
  color: #475569;
  margin-bottom: 6px;
}

.mock-cols {
  display: grid;
  grid-template-columns: 38% 1fr;
  gap: 12px;
}

.mock-side,
.mock-main {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.mock-pill {
  background: #e2e8f0;
  color: #173766;
  font-size: 9.5px;
  font-weight: 800;
  padding: 4px 8px;
  border-radius: 0 999px 999px 0;
  width: fit-content;
}

.mock-line {
  height: 6px;
  border-radius: 999px;
  background: #e2e8f0;
  width: 100%;
}
.mock-line.w-90 { width: 90%; }
.mock-line.w-80 { width: 80%; }
.mock-line.w-70 { width: 70%; }

.mock-bar {
  height: 6px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.mock-bar i {
  display: block;
  height: 100%;
  background: #1d63b8;
}

/* Sections & Cards */
.section-head-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.section-title {
  margin: 0 0 16px;
  font-size: 22px;
  font-weight: 800;
  color: #0f172a;
}

.section-head-row .section-title {
  margin-bottom: 0;
}

.link-btn {
  background: transparent;
  border: none;
  color: #6d28d9;
  font-weight: 700;
  cursor: pointer;
}

.link-btn:hover {
  text-decoration: underline;
}

.steps-grid,
.feature-grid,
.template-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.step-card,
.feature-card,
.tpl-card {
  position: relative;
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 12px 28px -16px rgba(15, 23, 42, 0.14);
  animation: riseIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) var(--delay, 0ms) both;
  transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
}

.step-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 20px;
}

.step-num {
  flex: 0 0 auto;
  font-size: 13px;
  font-weight: 800;
  color: #6d28d9;
  background: rgba(124, 58, 237, 0.1);
  border: 1px solid rgba(124, 58, 237, 0.2);
  padding: 6px 10px;
  border-radius: 10px;
}

.feature-card {
  padding: 22px;
}

.step-card:hover,
.feature-card:hover,
.tpl-card:hover {
  transform: translateY(-5px);
  border-color: rgba(124, 58, 237, 0.35);
  box-shadow: 0 20px 38px -16px rgba(76, 29, 149, 0.2);
}

.feature-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.18), rgba(20, 184, 166, 0.16));
  color: #5b21b6;
  font-weight: 800;
  font-size: 16px;
  margin-bottom: 14px;
}

.step-card h3,
.feature-card h3,
.tpl-body h3 {
  margin: 0 0 6px;
  font-size: 16px;
  color: #0f172a;
}

.step-card p,
.feature-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: #475569;
}

.tpl-banner {
  height: 98px;
  padding: 14px;
  display: flex;
  align-items: flex-start;
  background: linear-gradient(135deg, var(--accent), var(--soft));
}

.tpl-banner span {
  font-size: 11px;
  font-weight: 700;
  padding: 5px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.88);
  color: #0f172a;
}

.tpl-body {
  padding: 16px 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.btn-use {
  background: #f1f5f9;
  color: #0f172a;
  border: 1px solid rgba(15, 23, 42, 0.12);
  border-radius: 10px;
  padding: 8px 14px;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.btn-use:hover {
  background: #7c3aed;
  border-color: #7c3aed;
  color: #ffffff;
}

/* Khmer Typography */
.home-wrap.km-ui .hero-title,
.home-wrap.km-ui .section-title,
.home-wrap.km-ui .step-card h3,
.home-wrap.km-ui .feature-card h3,
.home-wrap.km-ui .tpl-body h3 {
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif;
  font-weight: 400;
  line-height: 1.85;
  letter-spacing: 0;
}

.home-wrap.km-ui .hero-sub,
.home-wrap.km-ui .step-card p,
.home-wrap.km-ui .feature-card p,
.home-wrap.km-ui .stat-box span {
  font-family: 'Khmer OS Battambang', 'Kantumruy Pro', sans-serif;
  letter-spacing: 0;
}

@media (max-width: 980px) {
  .hero-grid,
  .steps-grid,
  .feature-grid,
  .template-grid {
    grid-template-columns: 1fr;
  }
}
</style>