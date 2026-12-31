<script setup>
import { reactive, ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import HomePage from './pages/HomePage.vue';
import RibbonTealTemplate from './templates/RibbonTealTemplate.vue';
import ModernSidebarTemplate from './templates/ModernSidebarTemplate.vue';
import MinimalExecutiveTemplate from './templates/MinimalExecutiveTemplate.vue';
import BlueVioletGradientTemplate from './templates/BlueVioletGradientTemplate.vue';
import IndigoBandSidebarTemplate from './templates/IndigoBandSidebarTemplate.vue';
import NavyWaveSidebarTemplate from './templates/NavyWaveSidebarTemplate.vue';
import PeachCardGridTemplate from './templates/PeachCardGridTemplate.vue';
import PurpleRibbonTimelineTemplate from './templates/PurpleRibbonTimelineTemplate.vue';
import Golden9 from './templates/Golden9.vue';
import Golden10 from './templates/Golden10.vue';
import Golden11 from './templates/Golden11.vue';

import { english } from './Languages/English/english.js';
import { khmer } from './Languages/Khmer/khmer.js';
import enFlag from './assets/images/en-flag.png';
import khFlag from './assets/images/kh-flag.png';

const STORAGE_KEY = 'resume_studio_multi_v1';
const LANG_KEY = 'resume_studio_lang';

const dictionaries = {
  en: english,
  km: khmer,
};

const lang = ref('en');
const showLangMenu = ref(false);
const t = computed(() => dictionaries[lang.value] || english);

// Prevent duplicate "++ New resume"
const newResumeLabel = computed(() => {
  const raw = (t.value.newResume || 'Create Resume').trim();
  return raw.startsWith('+') ? raw : `+ ${raw}`;
});

function setLang(code) {
  lang.value = code;
  showLangMenu.value = false;
  localStorage.setItem(LANG_KEY, code);
}

watch(
  lang,
  (val) => {
    document.documentElement.dataset.lang = val;
    document.documentElement.lang = val;
  },
  { immediate: true }
);

const defaultPhoto =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
      <rect width="240" height="240" fill="#cbd5e1"/>
      <text x="120" y="142" text-anchor="middle" font-size="72" font-family="sans-serif" font-weight="700" fill="#1e293b">JD</text>
    </svg>`
  );

function normalizeRatedItems(list, fallbackLevels = []) {
  if (!Array.isArray(list)) return [];
  return list.map((entry, idx) => {
    if (typeof entry === 'string') {
      const level = fallbackLevels[idx] ?? Math.max(1, Math.min(5, 5 - Math.floor(idx / 2)));
      return { name: entry, level };
    }
    return {
      name: String(entry?.name ?? entry?.label ?? ''),
      level: Math.max(1, Math.min(5, Number(entry?.level ?? entry?.stars ?? 4) || 4)),
    };
  });
}

function makeSampleResume(title = 'Frontend Developer – JOHN Dev', template = 'golden1') {
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
    title,
    template,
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
      { name: 'UI Design', level: 3 },
    ],
    skillRateStyle: 'line',
    languages: [
      { name: 'Khmer – Native', level: 5 },
      { name: 'English – Fluent', level: 4 },
      { name: 'French – Basic', level: 2 },
    ],
    languageRateStyle: 'line',
    hobbies: ['Reading', 'UI Design', 'Photography'],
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
    awards: [
      {
        title: 'Best Web App – Cambodia ICT Awards',
        year: '2023',
        detail: 'Recognised for a mobile banking dashboard.',
      },
    ],
    references: [
      {
        name: 'King Stone',
        role: 'CTO, Angkor Tech',
        contact: '+855 98 765 432 · sophea@angkortech.com',
      },
    ],
  };
}

const resumes = ref([
  makeSampleResume('Frontend Developer – JOHN Dev', 'golden1'),
  makeSampleResume('Senior Web Development – JOHN Dev', 'golden2'),
  makeSampleResume('Full-Stack Resume – JOHN Dev', 'golden3'),
]);

const activeId = ref(resumes.value[0].id);
const activePage = ref('dashboard'); // 'home' | 'dashboard' | 'builder'
const activeNav = ref('my-resumes');
const zoom = ref(1);

// Dashboard filters
const searchQuery = ref('');
const sortBy = ref('edited');

const openSections = reactive({
  personal: false,
  experience: false,
  projects: false,
  education: false,
  skills: false,
  languages: false,
  awards: false,
  references: false,
  hobbies: false,
});

const templateOrder = [
  { id: 'golden1', label: 'Golden-1' },
  { id: 'golden2', label: 'Golden-2' },
  { id: 'golden3', label: 'Golden-3' },
  { id: 'golden4', label: 'Golden-4' },
  { id: 'golden5', label: 'Golden-5' },
  { id: 'golden6', label: 'Golden-6' },
  { id: 'golden7', label: 'Golden-7' },
  { id: 'golden8', label: 'Golden-8' },
  { id: 'golden9', label: 'Golden-9' },
  { id: 'golden10', label: 'Golden10' },
  { id: 'golden11', label: 'Golden11' },
];

const templateMap = {
  golden1: RibbonTealTemplate,
  golden2: ModernSidebarTemplate,
  golden3: MinimalExecutiveTemplate,
  golden4: BlueVioletGradientTemplate,
  golden5: IndigoBandSidebarTemplate,
  golden6: NavyWaveSidebarTemplate,
  golden7: PeachCardGridTemplate,
  golden8: PurpleRibbonTimelineTemplate,
  golden9: Golden9,
  golden10: Golden10,
  golden11: Golden11,
};

const activeResume = computed(
  () => resumes.value.find((r) => r.id === activeId.value) || resumes.value[0]
);

const currentTemplateComponent = computed(
  () => templateMap[activeResume.value.template] || RibbonTealTemplate
);

function syncPageFromUrl() {
  const path = window.location.pathname || '/';
  if (path.startsWith('/builder')) {
    const id = path.split('/')[2];
    if (id && resumes.value.some((r) => r.id === id)) {
      activeId.value = id;
    }
    activePage.value = 'builder';
  } else if (path === '/pages/home' || path === '/home') {
    activePage.value = 'home';
    if (path !== '/pages/home') {
      window.history.replaceState({}, '', '/pages/home');
    }
  } else {
    activePage.value = 'dashboard';
    if (path !== '/pages/dashboard') {
      window.history.replaceState({}, '', '/pages/dashboard');
    }
  }
}

function goHome() {
  activePage.value = 'home';
  window.history.pushState({}, '', '/pages/home');
}

function openDashboard() {
  activePage.value = 'dashboard';
  activeNav.value = 'my-resumes';
  window.history.pushState({}, '', '/pages/dashboard');
}

function openBuilder(id) {
  if (id) activeId.value = id;
  activePage.value = 'builder';
  activeNav.value = 'my-resumes';
  window.history.pushState({}, '', `/builder/${activeId.value}`);
}

function useTemplateFromHome(tplId) {
  if (templateMap[tplId]) {
    activeResume.value.template = tplId;
  }
  openBuilder(activeId.value);
}

function calcStrength(r) {
  let score = 0;
  if (r.fullName?.trim()) score += 12;
  if (r.jobTitle?.trim()) score += 12;
  if (r.email?.trim() && r.phone?.trim()) score += 12;
  if (r.summary?.trim().length > 15) score += 12;
  if (r.experiences?.length) score += 14;
  if (r.projects?.length) score += 8;
  if (r.educations?.length) score += 10;
  if (r.skills?.length) score += 8;
  if (r.languages?.length) score += 5;
  if (r.awards?.length || r.references?.length || r.hobbies?.length) score += 5;
  return Math.min(100, score);
}

const strengthPercent = computed(() => calcStrength(activeResume.value));

const avgStrength = computed(() => {
  if (!resumes.value.length) return 0;
  const total = resumes.value.reduce((acc, r) => acc + calcStrength(r), 0);
  return Math.round(total / resumes.value.length);
});

const filteredResumes = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  const list = resumes.value.filter((r) => {
    if (!q) return true;
    return (
      (r.title || '').toLowerCase().includes(q) ||
      (r.fullName || '').toLowerCase().includes(q) ||
      (r.template || '').toLowerCase().includes(q)
    );
  });

  return [...list].sort((a, b) => {
    if (sortBy.value === 'title') {
      return (a.title || '').localeCompare(b.title || '');
    }
    return (a.updatedHours ?? 0) - (b.updatedHours ?? 0);
  });
});

const newHobby = ref('');
const importInput = ref(null);

const starOptions = [
  { value: 5, text: '★★★★★' },
  { value: 4, text: '★★★★☆' },
  { value: 3, text: '★★★☆☆' },
  { value: 2, text: '★★☆☆☆' },
  { value: 1, text: '★☆☆☆☆' },
];

function ensureCollections(item) {
  item.skills = normalizeRatedItems(item.skills, [5, 5, 4, 3, 3]);
  item.languages = normalizeRatedItems(item.languages, [5, 4, 2]);
  item.hobbies ??= [];
  item.experiences ??= [];
  item.projects ??= [];
  item.educations ??= [];
  item.awards ??= [];
  item.references ??= [];
  item.updatedLabel ??= 'saved';
  item.updatedHours ??= 24;
  item.skillRateStyle = item.skillRateStyle === 'star' ? 'star' : 'line';
  item.languageRateStyle = item.languageRateStyle === 'star' ? 'star' : 'line';
  if (!templateMap[item.template]) {
    item.template = 'golden1';
  }
  return item;
}

function syncNameParts() {
  const parts = (activeResume.value.fullName || '').trim().split(/\s+/);
  activeResume.value.firstName = parts[0] || '';
  activeResume.value.lastName = parts.slice(1).join(' ');
}

function toggleSection(key) {
  openSections[key] = !openSections[key];
}

function createNewResume() {
  const item = makeSampleResume('Untitled Resume – JOHN Dev', 'golden11');
  item.fullName = 'JOHN DEV';
  item.firstName = 'JOHN';
  item.lastName = 'DEV';
  item.updatedLabel = 'just now';
  item.updatedHours = 0;
  resumes.value.unshift(item);
  activeId.value = item.id;
  activePage.value = 'builder';
  activeNav.value = 'my-resumes';
  openSections.personal = true;
  window.history.pushState({}, '', `/builder/${item.id}`);
}

function duplicateResume(item) {
  const copy = ensureCollections({
    ...JSON.parse(JSON.stringify(item)),
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
    title: `${item.title} (Copy)`,
    updatedLabel: 'just now',
    updatedHours: 0,
  });
  resumes.value.unshift(copy);
  activeId.value = copy.id;
}

function deleteResume(id) {
  if (resumes.value.length <= 1) {
    resetToSampleData();
    return;
  }
  resumes.value = resumes.value.filter((r) => r.id !== id);
  if (activeId.value === id) {
    activeId.value = resumes.value[0].id;
  }
}

function resetToSampleData() {
  const tpl = templateMap[activeResume.value.template]
    ? activeResume.value.template
    : 'golden1';
  const fresh = makeSampleResume('Frontend Developer – JOHN Dev', tpl);
  fresh.id = activeResume.value.id;
  const idx = resumes.value.findIndex((r) => r.id === activeResume.value.id);
  if (idx !== -1) resumes.value[idx] = fresh;
}

function cycleTemplate(delta) {
  const idx = templateOrder.findIndex((t) => t.id === activeResume.value.template);
  const safeIdx = idx === -1 ? 0 : idx;
  const next = (safeIdx + delta + templateOrder.length) % templateOrder.length;
  activeResume.value.template = templateOrder[next].id;
}

function changeZoom(delta) {
  zoom.value = Math.min(1.3, Math.max(0.6, Math.round((zoom.value + delta) * 100) / 100));
}

function onPhotoChange(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') activeResume.value.photo = reader.result;
  };
  reader.readAsDataURL(file);
}

function addSkillRow() {
  activeResume.value.skills.push({ name: '', level: 4 });
}

function addLanguageRow() {
  activeResume.value.languages.push({ name: '', level: 4 });
}

function addHobby() {
  const val = newHobby.value.trim();
  if (!val) return;
  activeResume.value.hobbies.push(val);
  newHobby.value = '';
}

function removeAt(list, idx) {
  list.splice(idx, 1);
}

function addExperience() {
  activeResume.value.experiences.push({
    role: 'Job Title',
    company: 'Company Name',
    period: '2024 – Present',
    bulletsText: 'Key responsibility or achievement',
  });
  openSections.experience = true;
}

function addProject() {
  activeResume.value.projects.push({
    name: 'Project Name',
    tech: 'Vue 3, .NET',
    summary: 'Short project description.',
  });
  openSections.projects = true;
}

function addEducation() {
  activeResume.value.educations.push({
    degree: 'Degree Name',
    year: '2024',
    school: 'University Name',
  });
  openSections.education = true;
}

function addAward() {
  activeResume.value.awards.push({
    title: 'Award Title',
    year: '2025',
    detail: 'Short description.',
  });
  openSections.awards = true;
}

function addReference() {
  activeResume.value.references.push({
    name: 'Reference Name',
    role: 'Position, Company',
    contact: '+855 12 000 000 · email@example.com',
  });
  openSections.references = true;
}

function exportJson() {
  const blob = new Blob([JSON.stringify(activeResume.value, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${(activeResume.value.title || 'resume').toLowerCase().replace(/\s+/g, '-')}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function triggerImport() {
  importInput.value?.click();
}

function importJson(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || '{}'));
      const item = ensureCollections({
        ...makeSampleResume('Imported Resume – JOHN Dev', 'golden1'),
        ...parsed,
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        updatedLabel: 'just now',
        updatedHours: 0,
      });
      resumes.value.unshift(item);
      activeId.value = item.id;
    } catch {
      alert('Invalid JSON file');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}

function printResume() {
  window.print();
}

function signOut() {
  goHome();
}

onMounted(() => {
  const savedLang = localStorage.getItem(LANG_KEY);
  if (savedLang === 'km' || savedLang === 'en') {
    lang.value = savedLang;
  }

  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.resumes) && parsed.resumes.length) {
        resumes.value = parsed.resumes.map(ensureCollections);
        activeId.value = parsed.activeId || resumes.value[0].id;
      }
    } catch {
      // ignore invalid JSON
    }
  }

  syncPageFromUrl();
  window.addEventListener('popstate', syncPageFromUrl);
});

onBeforeUnmount(() => {
  window.removeEventListener('popstate', syncPageFromUrl);
});

watch(
  [resumes, activeId],
  () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ resumes: resumes.value, activeId: activeId.value })
    );
  },
  { deep: true }
);
</script>

<template>
  <div class="app-shell" :class="{ 'km-ui': lang === 'km' }">
    <!-- Shared Top Pill Navigation -->
    <header class="global-topbar no-print">
    <button
      type="button"
      class="brand-pill"
      @click="goHome"
      title="Go to Home"
    >
      <span class="brand-mark">CV</span>
      <span class="brand-copy">
        <strong>Khmer &amp; English Resume Builder</strong>
        <small>A4 Studio</small>
      </span>
    </button>

    <div class="pill-nav">
      <button
        type="button"
        class="pill-btn"
        :class="{ active: activePage === 'home' }"
        @click="goHome"
      >
        Home
      </button>

      <button
        type="button"
        class="pill-btn"
        :class="{ active: activePage === 'dashboard' }"
        @click="openDashboard"
      >
        Dashboard
      </button>

      <button type="button" class="pill-new" @click="createNewResume">
        {{ newResumeLabel }}
      </button>

      <div class="user-pill">
        <span class="user-badge">DEV</span>
        <span>Phanit Dev</span>
      </div>

      <button type="button" class="pill-signout" @click="signOut">
        Sign out
      </button>
    </div>
  </header>

    <!-- HOME PAGE (/pages/home) -->
    <HomePage
      v-if="activePage === 'home'"
      :lang="lang"
      :saved-count="resumes.length"
      @open-dashboard="openDashboard"
      @new-resume="createNewResume"
      @use-template="useTemplateFromHome"
    />

    <!-- DASHBOARD PAGE (/pages/dashboard) -->
    <section v-else-if="activePage === 'dashboard'" class="dashboard-page">
      <div class="dash-inner">
        <div class="dash-header">
          <div>
            <h1>{{ t.myResumes || 'My resumes' }}</h1>
            <p class="dash-sub">Synced with LocalStorage ({{ resumes.length }} saved).</p>
          </div>
          <button type="button" class="pill-new" @click="createNewResume">
            {{ newResumeLabel }}
          </button>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">TOTAL RESUMES</div>
            <div class="kpi-value">{{ resumes.length }}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">LAST EDITED</div>
            <div class="kpi-value">{{ resumes[0]?.updatedLabel || 'just now' }}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">AVG. STRENGTH</div>
            <div class="kpi-value">{{ avgStrength }}%</div>
          </div>
        </div>

        <div class="dash-toolbar">
          <input
            v-model="searchQuery"
            class="search-input"
            placeholder="Search by title, name, or template..."
          />
          <select v-model="sortBy" class="sort-select">
            <option value="edited">Sort: Last edited</option>
            <option value="title">Sort: Title</option>
          </select>
        </div>

        <div class="resume-grid">
          <article
            v-for="(item, idx) in filteredResumes"
            :key="item.id"
            class="resume-card"
            :style="{ '--delay': `${Math.min(idx, 8) * 55}ms` }"
          >
            <div class="card-preview">
              <div class="mini-sheet">
                <div class="mini-top">
                  <img :src="item.photo || defaultPhoto" alt="avatar" class="mini-avatar" />
                  <div>
                    <div class="mini-name">{{ item.fullName || 'JOHN DEV' }}</div>
                    <div class="mini-role">{{ item.jobTitle || 'Frontend Developer' }}</div>
                  </div>
                </div>
                <p class="mini-summary">
                  {{ item.summary || 'Modern bilingual resume template ready for PDF export.' }}
                </p>
                <div class="mini-lines">
                  <span></span>
                  <span class="short"></span>
                  <span></span>
                </div>
              </div>
            </div>

            <div class="card-meta">
              <div class="card-title-row">
                <h3 :title="item.title">{{ item.title }}</h3>
                <span class="tpl-pill">{{ item.template }}</span>
              </div>

              <div class="card-sub-row">
                <span>{{ item.updatedLabel || 'saved' }}</span>
                <span class="pct">{{ calcStrength(item) }}% complete</span>
              </div>

              <div class="progress-track">
                <div class="progress-fill" :style="{ width: calcStrength(item) + '%' }"></div>
              </div>

              <div class="card-actions">
                <button type="button" class="btn-edit" @click="openBuilder(item.id)">Edit</button>
                <button type="button" class="btn-dup" @click="duplicateResume(item)">Duplicate</button>
                <button type="button" class="btn-del" @click="deleteResume(item.id)" title="Delete">
                  🗑
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- BUILDER PAGE -->
    <div v-else class="studio-layout">
      <aside class="nav-rail no-print">
        <button class="btn-new" @click="createNewResume">{{ newResumeLabel }}</button>

        <nav class="nav-menu">
          <button
            class="nav-item"
            :class="{ active: activeNav === 'my-resumes' }"
            @click="openDashboard"
          >
            <span>📄 {{ t.myResumes }}</span>
            <span class="badge">{{ resumes.length }}</span>
          </button>
          <button
            class="nav-item"
            :class="{ active: activeNav === 'templates' }"
            @click="activeNav = 'templates'"
          >
            <span>⊞ {{ t.templates }}</span>
          </button>
        </nav>

        <div v-if="activeNav === 'templates'" class="template-picker-rail">
          <button
            v-for="tpl in templateOrder"
            :key="tpl.id"
            class="recent-card"
            :class="{ selected: activeResume.template === tpl.id }"
            @click="activeResume.template = tpl.id"
          >
            <strong>{{ tpl.label }}</strong>
            <small>Template layout</small>
          </button>
        </div>

        <div v-else class="recent-section">
          <div class="rail-label">{{ t.recent }}</div>
          <button
            v-for="item in resumes"
            :key="item.id"
            class="recent-card"
            :class="{ selected: item.id === activeId }"
            @click="activeId = item.id"
          >
            <strong>{{ item.title }}</strong>
            <small>{{ item.template }} · {{ item.updatedLabel || 'saved' }}</small>
          </button>
        </div>

        <div class="rail-footer">
          <span class="dot"></span> {{ t.localSynced }}
        </div>
      </aside>

      <aside class="editor-col no-print">
        <div class="editor-topbar">
          <button class="back-link" @click="openDashboard">← {{ t.myResumes }}</button>
          <span class="synced-pill">{{ t.synced }}</span>
        </div>

        <div class="utility-row">
          <label class="title-field">
            {{ t.resumeTitle }}
            <input v-model="activeResume.title" />
          </label>
          <div class="io-actions">
            <button class="mini-btn" @click="exportJson">{{ t.exportBtn }}</button>
            <button class="mini-btn" @click="triggerImport">{{ t.importBtn }}</button>
            <input ref="importInput" type="file" accept="application/json" hidden @change="importJson" />
          </div>
        </div>

        <div class="strength-box">
          <div class="strength-head">
            <span>{{ t.strength }}</span>
            <strong>{{ strengthPercent }}%</strong>
          </div>
          <div class="strength-track">
            <div class="strength-fill" :style="{ width: strengthPercent + '%' }"></div>
          </div>
        </div>

        <section class="acc-card">
          <button class="acc-header" @click="toggleSection('personal')">
            <span class="acc-title"><i class="ico">👤</i> {{ t.personalInfo }}</span>
            <span class="chev">{{ openSections.personal ? '⌃' : '⌄' }}</span>
          </button>
          <div v-if="openSections.personal" class="acc-body">
            <div class="photo-row">
              <img :src="activeResume.photo" alt="Photo" class="avatar-preview" />
              <label class="upload-pill">
                {{ t.uploadPhoto }}
                <input type="file" accept="image/*" hidden @change="onPhotoChange" />
              </label>
            </div>
            <label>{{ t.fullName }} <input v-model="activeResume.fullName" @input="syncNameParts" /></label>
            <label>{{ t.jobTitle }} <input v-model="activeResume.jobTitle" /></label>
            <div class="grid-2">
              <label>{{ t.email }} <input v-model="activeResume.email" /></label>
              <label>{{ t.phone }} <input v-model="activeResume.phone" /></label>
            </div>
            <div class="grid-2">
              <label>{{ t.address }} <input v-model="activeResume.location" /></label>
              <label>{{ t.website }} <input v-model="activeResume.linkedin" /></label>
            </div>
            <label>{{ t.aboutMe }} <textarea rows="4" v-model="activeResume.summary" /></label>
          </div>
        </section>

        <section class="acc-card">
          <button class="acc-header" @click="toggleSection('experience')">
            <span class="acc-title">
              <i class="ico">💼</i> {{ t.experience }}
              <span class="count-pill">{{ activeResume.experiences.length }}</span>
            </span>
            <span class="chev">{{ openSections.experience ? '⌃' : '⌄' }}</span>
          </button>
          <div v-if="openSections.experience" class="acc-body">
            <div v-for="(exp, i) in activeResume.experiences" :key="i" class="item-box">
              <div class="item-top">
                <strong>#{{ i + 1 }}</strong>
                <button class="del-btn" @click="removeAt(activeResume.experiences, i)">{{ t.remove }}</button>
              </div>
              <label>{{ t.role }} <input v-model="exp.role" /></label>
              <div class="grid-2">
                <label>{{ t.company }} <input v-model="exp.company" /></label>
                <label>{{ t.period }} <input v-model="exp.period" /></label>
              </div>
              <label>{{ t.bullets }} <textarea rows="3" v-model="exp.bulletsText" /></label>
            </div>
            <button class="add-full-btn" @click="addExperience">{{ t.addExp }}</button>
          </div>
        </section>

        <section class="acc-card">
          <button class="acc-header" @click="toggleSection('projects')">
            <span class="acc-title">
              <i class="ico">&lt;/&gt;</i> {{ t.projects }}
              <span class="count-pill">{{ activeResume.projects.length }}</span>
            </span>
            <span class="chev">{{ openSections.projects ? '⌃' : '⌄' }}</span>
          </button>
          <div v-if="openSections.projects" class="acc-body">
            <div v-for="(prj, i) in activeResume.projects" :key="i" class="item-box">
              <div class="item-top">
                <strong>#{{ i + 1 }}</strong>
                <button class="del-btn" @click="removeAt(activeResume.projects, i)">{{ t.remove }}</button>
              </div>
              <label>{{ t.projectName }} <input v-model="prj.name" /></label>
              <label>{{ t.techStack }} <input v-model="prj.tech" /></label>
              <label>{{ t.description }} <textarea rows="2" v-model="prj.summary" /></label>
            </div>
            <button class="add-full-btn" @click="addProject">{{ t.addProject }}</button>
          </div>
        </section>

        <section class="acc-card">
          <button class="acc-header" @click="toggleSection('education')">
            <span class="acc-title">
              <i class="ico">🎓</i> {{ t.education }}
              <span class="count-pill">{{ activeResume.educations.length }}</span>
            </span>
            <span class="chev">{{ openSections.education ? '⌃' : '⌄' }}</span>
          </button>
          <div v-if="openSections.education" class="acc-body">
            <div v-for="(edu, i) in activeResume.educations" :key="i" class="item-box">
              <div class="item-top">
                <strong>#{{ i + 1 }}</strong>
                <button class="del-btn" @click="removeAt(activeResume.educations, i)">{{ t.remove }}</button>
              </div>
              <label>{{ t.degree }} <input v-model="edu.degree" /></label>
              <div class="grid-2">
                <label>{{ t.school }} <input v-model="edu.school" /></label>
                <label>{{ t.year }} <input v-model="edu.year" /></label>
              </div>
            </div>
            <button class="add-full-btn" @click="addEducation">{{ t.addEdu }}</button>
          </div>
        </section>

        <section class="acc-card">
          <button class="acc-header" @click="toggleSection('skills')">
            <span class="acc-title">
              <i class="ico">★</i> {{ t.skills }}
              <span class="count-pill">{{ activeResume.skills.length }}</span>
            </span>
            <span class="chev">{{ openSections.skills ? '⌃' : '⌄' }}</span>
          </button>
          <div v-if="openSections.skills" class="acc-body">
            <div class="style-bar">
              <span>{{ lang === 'km' ? 'ទម្រង់បង្ហាញ' : 'Rate style' }}</span>
              <select v-model="activeResume.skillRateStyle" class="style-select">
                <option value="line">{{ lang === 'km' ? 'បន្ទាត់ (Line)' : 'Line' }}</option>
                <option value="star">{{ lang === 'km' ? 'ផ្កាយ (Star)' : 'Star' }}</option>
              </select>
            </div>

            <div class="rated-rows">
              <div v-for="(sk, i) in activeResume.skills" :key="'sk-' + i" class="rated-row">
                <input
                  v-model="sk.name"
                  class="rated-name-input"
                  :placeholder="t.skillPh || 'Skill name...'"
                />
                <select v-model.number="sk.level" class="rated-stars-select" aria-label="Skill level">
                  <option v-for="opt in starOptions" :key="opt.value" :value="opt.value">
                    {{ opt.text }}
                  </option>
                </select>
                <button
                  type="button"
                  class="rated-remove-btn"
                  @click="removeAt(activeResume.skills, i)"
                  aria-label="Remove skill"
                >
                  ×
                </button>
              </div>
            </div>

            <button type="button" class="add-full-btn" @click="addSkillRow">
              + {{ lang === 'km' ? 'បន្ថែមជំនាញ' : 'Add skill' }}
            </button>
          </div>
        </section>

        <section class="acc-card">
          <button class="acc-header" @click="toggleSection('languages')">
            <span class="acc-title">
              <i class="ico">文A</i> {{ t.languages }}
              <span class="count-pill">{{ activeResume.languages.length }}</span>
            </span>
            <span class="chev">{{ openSections.languages ? '⌃' : '⌄' }}</span>
          </button>
          <div v-if="openSections.languages" class="acc-body">
            <div class="style-bar">
              <span>{{ lang === 'km' ? 'ទម្រង់បង្ហាញ' : 'Rate style' }}</span>
              <select v-model="activeResume.languageRateStyle" class="style-select">
                <option value="line">{{ lang === 'km' ? 'បន្ទាត់ (Line)' : 'Line' }}</option>
                <option value="star">{{ lang === 'km' ? 'ផ្កាយ (Star)' : 'Star' }}</option>
              </select>
            </div>

            <div class="rated-rows">
              <div v-for="(lg, i) in activeResume.languages" :key="'lg-' + i" class="rated-row">
                <input
                  v-model="lg.name"
                  class="rated-name-input"
                  :placeholder="t.langPh || 'Language...'"
                />
                <select v-model.number="lg.level" class="rated-stars-select" aria-label="Language level">
                  <option v-for="opt in starOptions" :key="opt.value" :value="opt.value">
                    {{ opt.text }}
                  </option>
                </select>
                <button
                  type="button"
                  class="rated-remove-btn"
                  @click="removeAt(activeResume.languages, i)"
                  aria-label="Remove language"
                >
                  ×
                </button>
              </div>
            </div>

            <button type="button" class="add-full-btn" @click="addLanguageRow">
              + {{ lang === 'km' ? 'បន្ថែមភាសា' : 'Add language' }}
            </button>
          </div>
        </section>

        <section class="acc-card">
          <button class="acc-header" @click="toggleSection('awards')">
            <span class="acc-title">
              <i class="ico">🏆</i> {{ t.awards }}
              <span class="count-pill">{{ activeResume.awards.length }}</span>
            </span>
            <span class="chev">{{ openSections.awards ? '⌃' : '⌄' }}</span>
          </button>
          <div v-if="openSections.awards" class="acc-body">
            <div v-for="(aw, i) in activeResume.awards" :key="i" class="item-box">
              <div class="item-top">
                <strong>#{{ i + 1 }}</strong>
                <button class="del-btn" @click="removeAt(activeResume.awards, i)">{{ t.remove }}</button>
              </div>
              <label>{{ t.title }} <input v-model="aw.title" /></label>
              <label>{{ t.year }} <input v-model="aw.year" /></label>
              <label>{{ t.detail }} <textarea rows="2" v-model="aw.detail" /></label>
            </div>
            <button class="add-full-btn" @click="addAward">{{ t.addAward }}</button>
          </div>
        </section>

        <section class="acc-card">
          <button class="acc-header" @click="toggleSection('references')">
            <span class="acc-title">
              <i class="ico">👥</i> {{ t.references }}
              <span class="count-pill">{{ activeResume.references.length }}</span>
            </span>
            <span class="chev">{{ openSections.references ? '⌃' : '⌄' }}</span>
          </button>
          <div v-if="openSections.references" class="acc-body">
            <div v-for="(refItem, i) in activeResume.references" :key="i" class="item-box">
              <div class="item-top">
                <strong>#{{ i + 1 }}</strong>
                <button class="del-btn" @click="removeAt(activeResume.references, i)">{{ t.remove }}</button>
              </div>
              <label>{{ t.name }} <input v-model="refItem.name" /></label>
              <label>{{ t.role }} / {{ t.company }} <input v-model="refItem.role" /></label>
              <label>{{ t.contact }} <input v-model="refItem.contact" /></label>
            </div>
            <button class="add-full-btn" @click="addReference">{{ t.addRef }}</button>
          </div>
        </section>

        <section class="acc-card">
          <button class="acc-header" @click="toggleSection('hobbies')">
            <span class="acc-title">
              <i class="ico">♥</i> {{ t.hobbies }}
              <span class="count-pill">{{ activeResume.hobbies.length }}</span>
            </span>
            <span class="chev">{{ openSections.hobbies ? '⌃' : '⌄' }}</span>
          </button>
          <div v-if="openSections.hobbies" class="acc-body">
            <div class="row">
              <input v-model="newHobby" :placeholder="t.hobbyPh" @keyup.enter="addHobby" />
              <button class="mini-btn" @click="addHobby">{{ t.add }}</button>
            </div>
            <div class="chips">
              <span v-for="(h, i) in activeResume.hobbies" :key="i" class="chip">
                {{ h }} <button @click="removeAt(activeResume.hobbies, i)">×</button>
              </span>
            </div>
          </div>
        </section>

        <button class="reset-sample-btn" @click="resetToSampleData">{{ t.resetSample }}</button>
      </aside>

      <main class="stage-col">
        <header class="stage-bar no-print">
          <div class="switcher">
            <button class="icon-btn" @click="cycleTemplate(-1)">‹</button>
            <select v-model="activeResume.template">
              <option v-for="tpl in templateOrder" :key="tpl.id" :value="tpl.id">{{ tpl.label }}</option>
            </select>
            <button class="icon-btn" @click="cycleTemplate(1)">›</button>
          </div>

          <div class="stage-actions">
            <div class="zoom-box">
              <button class="icon-btn" @click="changeZoom(-0.1)">−</button>
              <span>{{ Math.round(zoom * 100) }}%</span>
              <button class="icon-btn" @click="changeZoom(0.1)">+</button>
            </div>
            <button class="btn-pdf" @click="printResume">{{ t.pdfBtn }}</button>

            <div class="lang-dropdown">
              <button class="lang-trigger" @click="showLangMenu = !showLangMenu">
                <img :src="lang === 'km' ? khFlag : enFlag" alt="flag" class="flag-ico" />
                <span>{{ lang === 'km' ? 'ភាសាខ្មែរ' : 'English' }}</span>
                <span class="chev">⌄</span>
              </button>

              <div v-if="showLangMenu" class="lang-menu">
                <button @click="setLang('km')">
                  <img :src="khFlag" alt="KH" class="flag-ico" /> ភាសាខ្មែរ
                </button>
                <button @click="setLang('en')">
                  <img :src="enFlag" alt="EN" class="flag-ico" /> English
                </button>
              </div>
            </div>
          </div>
        </header>

        <div class="stage-scroll">
          <div class="sheet-wrap" :style="{ transform: `scale(${zoom})` }">
            <component
              :is="currentTemplateComponent"
              :resume="activeResume"
              :t="t"
              :lang="lang"
              class="preview-target"
            />
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
*,
*::before,
*::after {
  box-sizing: border-box;
}

@keyframes cardRise {
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes sheenMove {
  0% {
    transform: translateX(-140%) skewX(-20deg);
  }
  100% {
    transform: translateX(260%) skewX(-20deg);
  }
}

.app-shell {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  background: radial-gradient(circle at 12% 14%, rgba(124, 58, 237, 0.22), transparent 44%),
    radial-gradient(circle at 88% 85%, rgba(236, 72, 153, 0.14), transparent 48%),
    linear-gradient(155deg, #090b12 0%, #111424 55%, #171226 100%);
  color: #e5e7eb;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}

.app-shell.km-ui {
  font-family: 'Khmer OS Battambang', 'Kantumruy Pro', 'Noto Sans Khmer', sans-serif;
}

.app-shell.km-ui :deep(.acc-header),
.app-shell.km-ui :deep(.acc-title) {
  font-family: 'Khmer OS Muol Light', 'Kantumruy Pro', serif !important;
  font-size: 12px !important;
  font-weight: 400 !important;
  line-height: 1.95 !important;
  letter-spacing: 0 !important;
}

/* Global Top Pill Bar */
.global-topbar {
  flex: 0 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  padding: 12px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(80, 142, 153, 0.85);
  backdrop-filter: blur(10px);
}

.brand-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px 6px 8px;
  border-radius: 16px;
  background: #121624;
  border: 1px solid rgba(148, 163, 184, 0.22);
  color: #f8fafc;
  cursor: pointer;
  text-align: left;
  transition: transform 0.16s ease, border-color 0.16s ease, background 0.16s ease;
}

.brand-pill:hover {
  transform: translateY(-1px);
  border-color: rgba(167, 139, 250, 0.55);
  background: #171d30;
}

.brand-mark {
  width: 28px;
  height: 28px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
  color: #fff;
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  box-shadow: 0 6px 16px rgba(109, 40, 217, 0.32);
}

.brand-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand-copy strong {
  font-size: 13.5px;
  font-weight: 700;
  color: #f8fafc;
}

.brand-copy small {
  font-size: 10.5px;
  color: #94a3b8;
}

.pill-nav {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px;
  border-radius: 16px;
  background: #121624;
  border: 1px solid rgba(148, 163, 184, 0.2);
}

.pill-btn {
  background: transparent;
  color: #cbd5e1;
  border: 1px solid transparent;
  border-radius: 11px;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.16s ease;
}

.pill-btn:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.06);
}

.pill-btn.active {
  background: #232a3d;
  color: #ffffff;
  border-color: rgba(148, 163, 184, 0.28);
}

.pill-new {
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  color: #fff;
  border: none;
  border-radius: 11px;
  padding: 9px 15px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(109, 40, 217, 0.32);
  transition: transform 0.16s ease, filter 0.16s ease;
}

.pill-new:hover {
  transform: translateY(-1px);
  filter: brightness(1.08);
}

.user-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #171d2f;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 12px;
  padding: 5px 12px 5px 6px;
  font-size: 13px;
  font-weight: 600;
}

.user-badge {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: #1d4ed8;
  color: #eff6ff;
  font-size: 10px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.pill-signout {
  background: #0f1320;
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 11px;
  padding: 8px 13px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.16s ease;
}

.pill-signout:hover {
  background: #1a2136;
  border-color: rgba(148, 163, 184, 0.38);
}

@media (max-width: 820px) {
  .global-topbar {
    justify-content: center;
  }

  .pill-nav {
    flex-wrap: wrap;
    justify-content: center;
  }
}

/* Dashboard Page */
.dashboard-page {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 28px 24px 56px;
}

.dash-inner {
  max-width: 1240px;
  margin: 0 auto;
}

.dash-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 22px;
}

.dash-header h1 {
  margin: 0;
  font-size: 32px;
  font-weight: 800;
}

.dash-sub {
  margin: 4px 0 0;
  color: #94a3b8;
  font-size: 13px;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 18px;
}

.kpi-card {
  background: rgba(19, 24, 41, 0.88);
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 16px;
  padding: 20px;
}

.kpi-label {
  font-size: 11px;
  letter-spacing: 1px;
  color: #94a3b8;
}

.kpi-value {
  font-size: 28px;
  font-weight: 800;
  margin-top: 8px;
}

.dash-toolbar {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.search-input,
.sort-select {
  background: #131829;
  color: #f8fafc;
  border: 1px solid rgba(148, 163, 184, 0.24);
  border-radius: 11px;
  padding: 10px 14px;
  font-size: 13px;
}

.search-input {
  width: 380px;
  max-width: 100%;
}

.resume-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.resume-card {
  position: relative;
  background: rgba(19, 24, 41, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 16px;
  overflow: hidden;
  animation: cardRise 0.45s cubic-bezier(0.22, 1, 0.36, 1) var(--delay, 0ms) both;
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.26s ease,
    box-shadow 0.26s ease;
}

.resume-card::after {
  content: '';
  position: absolute;
  inset: 0;
  width: 42%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  opacity: 0;
  pointer-events: none;
}

.resume-card:hover {
  transform: translateY(-7px);
  border-color: rgba(167, 139, 250, 0.65);
  box-shadow: 0 22px 44px rgba(2, 6, 23, 0.65), 0 0 0 1px rgba(139, 92, 246, 0.22);
}

.resume-card:hover::after {
  opacity: 1;
  animation: sheenMove 0.78s ease forwards;
}

.card-preview {
  padding: 16px;
  background: #0d111d;
}

.mini-sheet {
  height: 176px;
  background: #ffffff;
  color: #0f172a;
  border-radius: 10px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.resume-card:hover .mini-sheet {
  transform: scale(1.03);
}

.mini-top {
  display: flex;
  gap: 10px;
  align-items: center;
}

.mini-avatar {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  object-fit: cover;
  border: 1px solid #cbd5e1;
}

.mini-name {
  font-weight: 800;
  font-size: 13px;
}

.mini-role {
  font-size: 11px;
  color: #475569;
}

.mini-summary {
  margin: 6px 0;
  font-size: 10.5px;
  color: #334155;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.mini-lines {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.mini-lines span {
  height: 5px;
  border-radius: 999px;
  background: #e2e8f0;
}

.mini-lines span.short {
  width: 65%;
}

.card-meta {
  padding: 16px;
}

.card-title-row,
.card-sub-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.card-title-row h3 {
  margin: 0;
  font-size: 15.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tpl-pill {
  font-size: 11px;
  background: rgba(139, 92, 246, 0.2);
  color: #c4b5fd;
  border: 1px solid rgba(167, 139, 250, 0.32);
  padding: 3px 9px;
  border-radius: 999px;
  flex-shrink: 0;
}

.card-sub-row {
  margin-top: 8px;
  font-size: 12px;
  color: #94a3b8;
}

.pct {
  color: #34d399;
  font-weight: 700;
}

.card-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-edit {
  background: #7c3aed;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 7px 14px;
  font-weight: 600;
  cursor: pointer;
}

.btn-dup {
  background: #1e253b;
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 8px;
  padding: 7px 12px;
  cursor: pointer;
}

.btn-del {
  margin-left: auto;
  background: transparent;
  color: #94a3b8;
  border: none;
  cursor: pointer;
}

/* Builder Layout */
.studio-layout {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: 220px minmax(360px, 440px) minmax(0, 1fr);
  width: 100%;
  overflow: hidden;
}

.nav-rail,
.editor-col,
.stage-col {
  min-height: 0;
  height: 100%;
}

.nav-rail {
  background: linear-gradient(180deg, rgba(16, 14, 28, 0.96) 0%, rgba(27, 16, 36, 0.96) 100%);
  border-right: 1px solid rgba(244, 114, 182, 0.16);
  padding: 14px 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
}

.btn-new {
  width: 100%;
  background: #7c5dfa;
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 11px 14px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
}

.nav-menu {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: transparent;
  color: #9ca3af;
  border: none;
  border-radius: 8px;
  padding: 9px 10px;
  font-size: 13px;
  cursor: pointer;
}

.nav-item.active {
  background: #171e2d;
  color: #f9fafb;
}

.badge {
  background: #232d42;
  color: #cbd5e1;
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 999px;
}

.rail-label {
  font-size: 10px;
  letter-spacing: 1px;
  color: #6b7280;
  margin: 4px 4px 8px;
}

.recent-section,
.template-picker-rail {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.recent-card {
  text-align: left;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 8px;
  padding: 8px 10px;
  color: #cbd5e1;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.recent-card.selected {
  background: rgba(124, 93, 250, 0.2);
  border-color: rgba(167, 139, 250, 0.45);
  color: #fff;
}

.rail-footer {
  margin-top: auto;
  font-size: 11.5px;
  color: #34d399;
  display: flex;
  align-items: center;
  gap: 6px;
}

.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #34d399;
}

/* Editor Column with Fixed Scrollbar */
.editor-col {
  background: #101322;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  padding: 14px;
  overflow-y: auto;
  scrollbar-gutter: stable;
  scrollbar-width: thin;
  scrollbar-color: rgba(167, 139, 250, 0.7) rgba(15, 23, 42, 0.55);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.editor-col > * {
  flex-shrink: 0;
}

.editor-col::-webkit-scrollbar {
  width: 8px;
}

.editor-col::-webkit-scrollbar-track {
  background: rgba(15, 23, 42, 0.55);
  border-radius: 999px;
}

.editor-col::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #8b5cf6, #10b981);
  border-radius: 999px;
}

.editor-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.back-link {
  background: transparent;
  border: none;
  color: #cbd5e1;
  cursor: pointer;
  font-size: 12.5px;
}

.synced-pill {
  font-size: 11px;
  color: #34d399;
  background: rgba(16, 185, 129, 0.14);
  padding: 3px 8px;
  border-radius: 999px;
}

.utility-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.title-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11.5px;
  color: #94a3b8;
}

.io-actions {
  display: flex;
  gap: 8px;
}

.mini-btn {
  background: #1e2438;
  color: #f8fafc;
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 7px;
  padding: 6px 10px;
  font-size: 12px;
  cursor: pointer;
}

.strength-box {
  background: #161b2e;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 10px;
  padding: 10px 12px;
}

.strength-head {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  margin-bottom: 6px;
}

.progress-track,
.strength-track {
  height: 6px;
  background: #1e293b;
  border-radius: 999px;
  overflow: hidden;
  margin: 8px 0 12px;
}

.progress-fill,
.strength-fill {
  height: 100%;
  background: linear-gradient(90deg, #8b5cf6, #10b981);
}

.acc-card {
  flex-shrink: 0;
  background: #161b2e;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 10px;
}

.acc-header {
  width: 100%;
  min-height: 44px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: transparent;
  color: #f8fafc;
  border: none;
  padding: 10px 12px;
  cursor: pointer;
}

.acc-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
}

.count-pill {
  font-size: 11px;
  background: rgba(139, 92, 246, 0.25);
  padding: 1px 7px;
  border-radius: 999px;
}

.acc-body {
  padding: 0 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.acc-body label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11.5px;
  color: #cbd5e1;
}

.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.photo-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar-preview {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.upload-pill {
  background: #1e293b;
  border: 1px dashed rgba(148, 163, 184, 0.4);
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 12px;
  cursor: pointer;
}

.item-box {
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 8px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.item-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.del-btn {
  background: transparent;
  color: #f87171;
  border: none;
  cursor: pointer;
  font-size: 12px;
}

.add-full-btn,
.reset-sample-btn {
  width: 100%;
  background: #1e253b;
  color: #f8fafc;
  border: 1px solid rgba(148, 163, 184, 0.24);
  border-radius: 8px;
  padding: 8px;
  font-size: 12.5px;
  cursor: pointer;
}

.style-bar,
.rated-row,
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
}

.rated-name-input {
  flex: 1;
}

.rated-stars-select {
  width: 96px;
}

.rated-remove-btn {
  width: 30px;
  background: #3f1d24;
  color: #fca5a5;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.chip {
  background: #1e293b;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 11.5px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.chip button {
  background: transparent;
  border: none;
  color: #cbd5e1;
  cursor: pointer;
}

/* Preview Stage */
.stage-col {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.stage-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  gap: 10px;
  flex-wrap: wrap;
}

.switcher,
.stage-actions,
.zoom-box {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-btn {
  background: #1e253b;
  color: #f8fafc;
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 8px;
  padding: 6px 10px;
  cursor: pointer;
}

.btn-pdf {
  background: #7c3aed;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 7px 14px;
  font-weight: 700;
  cursor: pointer;
}

.lang-dropdown {
  position: relative;
}

.lang-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #1e253b;
  color: #f8fafc;
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 8px;
  padding: 6px 10px;
  cursor: pointer;
}

.flag-ico {
  width: 18px;
  height: 12px;
  object-fit: cover;
  border-radius: 2px;
}

.lang-menu {
  position: absolute;
  right: 0;
  top: 110%;
  background: #161b2e;
  border: 1px solid rgba(148, 163, 184, 0.3);
  border-radius: 8px;
  padding: 4px;
  display: flex;
  flex-direction: column;
  z-index: 20;
}

.lang-menu button {
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  color: #f8fafc;
  border: none;
  padding: 7px 12px;
  cursor: pointer;
  white-space: nowrap;
}

.stage-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 16px 24px 36px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.sheet-wrap {
  transform-origin: top center;
}

input,
textarea,
select {
  background: #0d111d;
  color: #f8fafc;
  border: 1px solid rgba(148, 163, 184, 0.24);
  border-radius: 7px;
  padding: 7px 9px;
  font-size: 12.5px;
}

@media (max-width: 1024px) {
  .resume-grid,
  .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .studio-layout {
    grid-template-columns: 1fr;
    height: auto;
    overflow: visible;
  }
}

@media (max-width: 680px) {
  .resume-grid,
  .kpi-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .resume-card,
  .resume-card::after,
  .mini-sheet {
    animation: none !important;
    transition: none !important;
  }
}

@media print {
  .no-print {
    display: none !important;
  }
  .app-shell,
  .studio-layout,
  .stage-col,
  .stage-scroll {
    display: block;
    padding: 0;
    margin: 0;
    background: #fff;
    height: auto;
    overflow: visible;
  }
  .sheet-wrap {
    transform: none !important;
  }
}
</style>