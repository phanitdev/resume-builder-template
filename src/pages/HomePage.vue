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
  { id: 'golden11', name: 'Golden 11', tag: 'Wave Blue', accent: '#1d4ed8' },
  { id: 'golden3', name: 'Golden 3', tag: 'Executive', accent: '#0f172a' },
  { id: 'golden1', name: 'Golden 1', tag: 'Ribbon Teal', accent: '#0d9488' },
];
</script>

<template>
  <section class="home-wrap" :class="{ 'km-ui': isKhmer }">
    <div class="home-inner">
      <!-- Hero -->
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="badge-pill">{{ copy.badge }}</span>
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
            <div class="tpl-banner" :style="{ '--accent': tpl.accent }">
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

.home-wrap {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 32px 24px 68px;
  color: #f8fafc;
}

.home-inner {
  max-width: 1240px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 44px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 28px;
  align-items: center;
}

.badge-pill {
  display: inline-flex;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: #ddd6fe;
  /* background: rgba(139, 92, 246, 0.18); */
  border: 1px solid rgba(167, 139, 250, 0.35);
}

.hero-title {
  margin: 14px 0 12px;
  font-size: clamp(30px, 4.2vw, 48px);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.hero-sub {
  margin: 0 0 24px;
  font-size: 15px;
  line-height: 1.65;
  color: #94a3b8;
  max-width: 58ch;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 26px;
}

.btn-primary {
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 12px 26px rgba(109, 40, 217, 0.35);
  transition: transform 0.18s ease, filter 0.18s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  filter: brightness(1.08);
}

.btn-secondary {
  background: rgba(30, 41, 59, 0.85);
  color: #f8fafc;
  border: 1px solid rgba(148, 163, 184, 0.28);
  border-radius: 12px;
  padding: 12px 18px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.18s ease, border-color 0.18s ease;
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(167, 139, 250, 0.55);
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  max-width: 480px;
}

.stat-box {
  background: rgba(19, 24, 41, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 14px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.stat-box strong {
  font-size: 22px;
  font-weight: 800;
  color: #fff;
}

.stat-box span {
  font-size: 12px;
  color: #94a3b8;
}

/* Mockup Card */
.hero-preview-card {
  position: relative;
  background: rgba(17, 22, 38, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 20px;
  padding: 14px;
  cursor: pointer;
  overflow: hidden;
  animation: riseIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
}

.hero-preview-card::after {
  content: '';
  position: absolute;
  inset: 0;
  width: 45%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.12), transparent);
  opacity: 0;
  pointer-events: none;
}

.hero-preview-card:hover {
  transform: translateY(-6px);
  border-color: rgba(167, 139, 250, 0.65);
  box-shadow: 0 24px 48px rgba(2, 6, 23, 0.65);
}

.hero-preview-card:hover::after {
  opacity: 1;
  animation: sheenSweep 0.8s ease forwards;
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
.dot.red { background: #f87171; }
.dot.yellow { background: #fbbf24; }
.dot.green { background: #34d399; }

.preview-label {
  margin-left: auto;
  font-size: 11px;
  color: #94a3b8;
}

.mock-sheet {
  position: relative;
  background: #ffffff;
  color: #0f172a;
  border-radius: 12px;
  padding: 16px;
  overflow: hidden;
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
  font-weight: 700;
}

.section-head-row .section-title {
  margin-bottom: 0;
}

.link-btn {
  background: transparent;
  border: none;
  color: #c4b5fd;
  font-weight: 600;
  cursor: pointer;
}

.feature-grid,
.template-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.feature-card,
.tpl-card {
  position: relative;
  background: rgba(19, 24, 41, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 16px;
  overflow: hidden;
  animation: riseIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) var(--delay, 0ms) both;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.feature-card {
  padding: 20px;
}

.feature-card:hover,
.tpl-card:hover {
  transform: translateY(-6px);
  border-color: rgba(167, 139, 250, 0.6);
  box-shadow: 0 18px 36px rgba(2, 6, 23, 0.55);
}

.feature-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: rgba(139, 92, 246, 0.2);
  color: #c4b5fd;
  font-weight: 700;
  margin-bottom: 12px;
}

.feature-card h3,
.tpl-body h3 {
  margin: 0 0 6px;
  font-size: 16px;
}

.feature-card p {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: #94a3b8;
}

.tpl-banner {
  height: 92px;
  padding: 14px;
  display: flex;
  align-items: flex-start;
  background: linear-gradient(135deg, var(--accent), rgba(15, 23, 42, 0.92));
}

.tpl-banner span {
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  color: #fff;
}

.tpl-body {
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.btn-use {
  background: #1e253b;
  color: #f8fafc;
  border: 1px solid rgba(148, 163, 184, 0.28);
  border-radius: 9px;
  padding: 7px 12px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.btn-use:hover {
  background: #7c3aed;
  border-color: #7c3aed;
}

/* Khmer Typography */
.home-wrap.km-ui .hero-title,
.home-wrap.km-ui .section-title,
.home-wrap.km-ui .feature-card h3,
.home-wrap.km-ui .tpl-body h3 {
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif;
  font-weight: 400;
  line-height: 1.85;
  letter-spacing: 0;
}

.home-wrap.km-ui .hero-sub,
.home-wrap.km-ui .feature-card p,
.home-wrap.km-ui .stat-box span {
  font-family: 'Khmer OS Battambang', 'Kantumruy Pro', sans-serif;
  letter-spacing: 0;
}

@media (max-width: 980px) {
  .hero-grid,
  .feature-grid,
  .template-grid {
    grid-template-columns: 1fr;
  }
}
</style>