<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

const STORAGE_KEY = 'resume_studio_multi_v1';
const router = useRouter();

const searchQuery = ref('');
const templateFilter = ref('all');
const sortBy = ref('edited');
const resumes = ref([]);
const fileInputRef = ref(null);

const defaultPhoto =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
      <rect width="240" height="240" fill="#eef2ff"/>
      <text x="120" y="142" text-anchor="middle" font-size="72" font-family="sans-serif" font-weight="700" fill="#4338ca">PD</text>
    </svg>`
  );

function seedResumes() {
  return [
    {
      id: 'cv-1',
      title: 'Frontend Developer – Phanit Dev',
      fullName: 'Phanit Dev',
      jobTitle: 'Frontend Developer',
      template: 'golden11',
      updatedLabel: 'just now',
      updatedHours: 0,
      photo: defaultPhoto,
      skills: [{ name: 'Vue 3' }, { name: 'TypeScript' }],
      experiences: [{ role: 'Frontend Dev' }],
      educations: [{ degree: 'B.Sc.' }],
      summary: 'Building clean web apps.',
      email: 'phanit@example.com',
      phone: '+855 12 345 678',
    },
    {
      id: 'cv-2',
      title: 'Senior Backend .NET – Phanit Dev',
      fullName: 'Phanit Dev',
      jobTitle: 'Senior Backend Developer',
      template: 'golden2',
      updatedLabel: '2 h ago',
      updatedHours: 2,
      photo: defaultPhoto,
      skills: [{ name: 'ASP.NET Core' }],
      experiences: [{ role: 'Backend Dev' }],
      educations: [{ degree: 'B.Sc.' }],
      summary: 'API & SQL Server architecture.',
      email: 'phanit@example.com',
      phone: '+855 12 345 678',
    },
    {
      id: 'cv-3',
      title: 'Full-Stack Resume – Phanit Dev',
      fullName: 'Phanit Dev',
      jobTitle: 'Full-Stack Developer',
      template: 'golden3',
      updatedLabel: '1 day ago',
      updatedHours: 24,
      photo: defaultPhoto,
      skills: [{ name: 'Vue' }, { name: 'C#' }],
      experiences: [{ role: 'Full-Stack' }],
      educations: [{ degree: 'B.Sc.' }],
      summary: 'End-to-end product delivery.',
      email: 'phanit@example.com',
      phone: '+855 12 345 678',
    },
  ];
}

function calcStrength(r) {
  let score = 0;
  if (r.fullName?.trim()) score += 15;
  if (r.jobTitle?.trim()) score += 15;
  if (r.email?.trim() && r.phone?.trim()) score += 15;
  if ((r.summary || '').trim().length > 10) score += 15;
  if (r.experiences?.length) score += 15;
  if (r.educations?.length) score += 10;
  if (r.skills?.length) score += 15;
  return Math.min(100, score);
}

const templateOptions = computed(() => {
  const set = new Set(resumes.value.map((r) => r.template || 'golden11'));
  return ['all', ...Array.from(set)];
});

const avgStrength = computed(() => {
  if (!resumes.value.length) return 0;
  const total = resumes.value.reduce((acc, item) => acc + calcStrength(item), 0);
  return Math.round(total / resumes.value.length);
});

const filteredResumes = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  const list = resumes.value.filter((r) => {
    const matchTpl =
      templateFilter.value === 'all' || (r.template || 'golden11') === templateFilter.value;
    const matchQuery =
      !q ||
      (r.title || '').toLowerCase().includes(q) ||
      (r.fullName || '').toLowerCase().includes(q) ||
      (r.template || '').toLowerCase().includes(q);
    return matchTpl && matchQuery;
  });
  return [...list].sort((a, b) =>
    sortBy.value === 'title'
      ? (a.title || '').localeCompare(b.title || '')
      : (a.updatedHours ?? 0) - (b.updatedHours ?? 0)
  );
});

function saveStorage() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...raw,
        resumes: resumes.value,
        activeId: resumes.value[0]?.id || '',
      })
    );
  } catch {
    // ignore storage errors
  }
}

function createNewResume() {
  const id = `cv-${Date.now()}`;
  const created = {
    ...seedResumes()[0],
    id,
    title: `Untitled Resume – ${resumes.value.length + 1}`,
    updatedLabel: 'just now',
    updatedHours: 0,
  };
  resumes.value.unshift(created);
  saveStorage();
  router.push(`/builder/${id}`);
}

function editResume(id) {
  router.push(`/builder/${id}`);
}

function duplicateResume(item) {
  const copy = {
    ...JSON.parse(JSON.stringify(item)),
    id: `cv-${Date.now()}`,
    title: `${item.title} (Copy)`,
    updatedLabel: 'just now',
    updatedHours: 0,
  };
  resumes.value.unshift(copy);
}

function deleteResume(id) {
  resumes.value = resumes.value.filter((r) => r.id !== id);
}

function exportJson() {
  const blob = new Blob([JSON.stringify(resumes.value, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `resumes-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function triggerImportJson() {
  fileInputRef.value?.click();
}

async function handleImportJson(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed) && parsed.length) {
      resumes.value = parsed;
      saveStorage();
    }
  } catch {
    // ignore invalid json
  } finally {
    event.target.value = '';
  }
}

onMounted(() => {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (Array.isArray(raw?.resumes) && raw.resumes.length) {
      resumes.value = raw.resumes;
      return;
    }
  } catch {
    // ignore invalid json
  }
  resumes.value = seedResumes();
});

watch(resumes, saveStorage, { deep: true });
</script>

<template>
  <section class="dash-page">
    <!-- Luminous Aurora Glows -->
    <div class="aurora-orb orb-violet" aria-hidden="true"></div>
    <div class="aurora-orb orb-cyan" aria-hidden="true"></div>
    <div class="aurora-orb orb-rose" aria-hidden="true"></div>

    <div class="dash-wrap">
      <!-- Header -->
      <div class="dash-top">
        <div>
          <div class="eyebrow">
            <span class="live-dot"></span>
            A4 Resume Studio
          </div>
          <h1 class="dash-title">My resumes</h1>
          <p class="dash-sub">Synced with LocalStorage ({{ resumes.length }} saved).</p>
        </div>

        <div class="header-actions">
          <button type="button" class="btn-soft" @click="triggerImportJson">Import JSON</button>
          <button type="button" class="btn-soft" @click="exportJson">Export JSON</button>
          <button type="button" class="btn-primary" @click="createNewResume">
            + Create Resume
          </button>
          <input
            ref="fileInputRef"
            type="file"
            accept="application/json"
            class="sr-only"
            @change="handleImportJson"
          />
        </div>
      </div>

      <!-- KPI Cards -->
      <div class="kpi-row">
        <div class="kpi-card glow-border">
          <span class="kpi-label">TOTAL RESUMES</span>
          <strong class="kpi-val">{{ resumes.length }}</strong>
          <span class="kpi-hint">Active local drafts</span>
        </div>
        <div class="kpi-card glow-border">
          <span class="kpi-label">LAST EDITED</span>
          <strong class="kpi-val">{{ resumes[0]?.updatedLabel || 'just now' }}</strong>
          <span class="kpi-hint">Auto-saved to browser</span>
        </div>
        <div class="kpi-card glow-border">
          <span class="kpi-label">AVG. STRENGTH</span>
          <strong class="kpi-val accent">{{ avgStrength }}%</strong>
          <div class="kpi-mini-bar">
            <i :style="{ width: `${avgStrength}%` }"></i>
          </div>
        </div>
      </div>

      <!-- Toolbar -->
      <div class="toolbar">
        <input
          v-model="searchQuery"
          type="search"
          class="search-box"
          placeholder="Search by title, name, or template..."
        />

        <div class="toolbar-right">
          <div class="chip-group" role="tablist" aria-label="Template filter">
            <button
              v-for="tpl in templateOptions"
              :key="tpl"
              type="button"
              class="filter-chip"
              :class="{ active: templateFilter === tpl }"
              @click="templateFilter = tpl"
            >
              {{ tpl === 'all' ? 'All' : tpl }}
            </button>
          </div>

          <select v-model="sortBy" class="sort-box">
            <option value="edited">Sort: Last edited</option>
            <option value="title">Sort: Title</option>
          </select>
        </div>
      </div>

      <!-- Grid -->
      <div v-if="filteredResumes.length" class="cards-grid">
        <article
          v-for="(item, idx) in filteredResumes"
          :key="item.id"
          class="cv-card"
          :style="{ '--delay': `${Math.min(idx, 8) * 55}ms` }"
        >
          <div class="cv-preview-frame" @click="editResume(item.id)">
            <div class="cv-sheet">
              <div class="cv-head">
                <img :src="item.photo || defaultPhoto" alt="avatar" class="cv-avatar" />
                <div>
                  <div class="cv-name">{{ item.fullName || 'Phanit Dev' }}</div>
                  <div class="cv-role">{{ item.jobTitle || 'Frontend Developer' }}</div>
                </div>
              </div>
              <div class="cv-body-preview">
                <p class="cv-summary">{{ item.summary || 'Clean modern resume template.' }}</p>
                <div class="cv-bars">
                  <span></span>
                  <span class="w-80"></span>
                  <span class="w-60"></span>
                </div>
              </div>
            </div>
            <span class="open-hint">Open in Studio →</span>
          </div>

          <div class="cv-meta">
            <div class="cv-title-row">
              <h2 :title="item.title">{{ item.title }}</h2>
              <span class="tpl-badge">{{ item.template || 'golden11' }}</span>
            </div>

            <div class="cv-status-row">
              <span>{{ item.updatedLabel || 'saved' }}</span>
              <span class="pct">{{ calcStrength(item) }}% complete</span>
            </div>

            <div class="bar-track">
              <div class="bar-fill" :style="{ width: `${calcStrength(item)}%` }"></div>
            </div>

            <div class="cv-actions">
              <button type="button" class="btn-edit" @click="editResume(item.id)">Edit</button>
              <button type="button" class="btn-ghost" @click="duplicateResume(item)">Duplicate</button>
              <button type="button" class="btn-trash" title="Delete" @click="deleteResume(item.id)">
                🗑
              </button>
            </div>
          </div>
        </article>
      </div>

      <div v-else class="empty-state">
        <p>No resumes match your current filter.</p>
        <button
          type="button"
          class="btn-ghost"
          @click="
            searchQuery = '';
            templateFilter = 'all';
          "
        >
          Reset filters
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes cardRise {
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.98);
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

@keyframes floatOrb {
  0%, 100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(18px, -16px, 0) scale(1.06);
  }
}

/* .dash-page {
  position: relative;
  flex: 1 1 auto;
  min-height: 100vh;
  overflow-x: hidden;
  color: #0f172a;
  background:
    radial-gradient(1100px circle at 8% -10%, rgba(230, 222, 248, 0.24), transparent 56%),
    radial-gradient(920px circle at 92% 2%, rgba(42, 187, 209, 0.22), transparent 54%),
    radial-gradient(760px circle at 52% 100%, rgba(225, 56, 143, 0.14), transparent 60%),
    linear-gradient(180deg, #fafbff 0%, #f1f5f9 100%);
}

.aurora-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(84px);
  pointer-events: none;
  z-index: 0;
  animation: floatOrb 11s ease-in-out infinite;
}

.orb-violet {
  width: 380px;
  height: 380px;
  top: -110px;
  left: -90px;
  background: rgba(124, 58, 237, 0.24);
}

.orb-cyan {
  width: 360px;
  height: 360px;
  top: 40px;
  right: -110px;
  background: rgba(20, 184, 166, 0.24);
  animation-delay: -3.5s;
}

.orb-rose {
  width: 300px;
  height: 300px;
  bottom: 40px;
  left: 38%;
  background: rgba(99, 102, 241, 0.18);
  animation-delay: -7s;
} */
.dash-page {
  position: relative;
  flex: 1 1 auto;
  min-height: 100vh;
  overflow-x: hidden;
  color: #0f172a !important;
  background-color: #f8faff !important;
  background-image:
    radial-gradient(920px circle at 10% -6%, rgba(124, 58, 237, 0.22), transparent 56%),
    radial-gradient(780px circle at 92% 4%, rgba(20, 184, 166, 0.22), transparent 54%),
    linear-gradient(180deg, #f8faff 0%, #f1f5f9 100%) !important;
}

.aurora-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(85px);
  pointer-events: none;
  z-index: 0;
}

.orb-violet {
  width: 420px;
  height: 420px;
  top: -110px;
  left: -100px;
  background: rgba(139, 92, 246, 0.24);
}

.orb-cyan {
  width: 400px;
  height: 400px;
  top: 20px;
  right: -110px;
  background: rgba(45, 212, 191, 0.22);
}

.orb-rose {
  display: none;
}

.dash-wrap {
  position: relative;
  z-index: 1;
  max-width: 1240px;
  margin: 0 auto;
  padding: 32px 24px 76px;
}

.dash-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 26px;
  flex-wrap: wrap;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
  font-weight: 700;
  color: #5b21b6;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(124, 58, 237, 0.22);
  padding: 4px 11px;
  border-radius: 999px;
  margin-bottom: 8px;
  box-shadow: 0 6px 18px -10px rgba(109, 40, 217, 0.35);
}

.live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.2);
}

.dash-title {
  margin: 0;
  font-size: 34px;
  font-weight: 800;
  letter-spacing: -0.025em;
  background: linear-gradient(135deg, #0f172a 25%, #5b21b6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.dash-sub {
  margin: 4px 0 0;
  font-size: 13.5px;
  color: #475569;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}

.btn-soft {
  background: rgba(255, 255, 255, 0.88);
  color: #0f172a;
  border: 1px solid rgba(15, 23, 42, 0.12);
  border-radius: 12px;
  padding: 10px 14px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 20px -12px rgba(15, 23, 42, 0.18);
  transition: transform 0.18s ease, border-color 0.18s ease, background 0.18s ease;
}

.btn-soft:hover {
  transform: translateY(-2px);
  background: #ffffff;
  border-color: rgba(124, 58, 237, 0.35);
}

.btn-primary {
  background: linear-gradient(135deg, #7c3aed, #5b21b6);
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 11px 20px;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 14px 30px -8px rgba(109, 40, 217, 0.5);
  transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  filter: brightness(1.06);
  box-shadow: 0 18px 36px -8px rgba(109, 40, 217, 0.6);
}

.kpi-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 22px;
}

.kpi-card {
  position: relative;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  padding: 20px 22px;
  backdrop-filter: blur(14px);
  box-shadow:
    0 14px 32px -18px rgba(76, 29, 149, 0.22),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.kpi-card:hover {
  transform: translateY(-3px);
  box-shadow:
    0 20px 38px -18px rgba(76, 29, 149, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.kpi-label {
  display: block;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.9px;
  color: #64748b;
}

.kpi-val {
  display: block;
  margin-top: 8px;
  font-size: 32px;
  font-weight: 800;
  color: #0f172a;
}

.kpi-val.accent {
  color: #5b21b6;
}

.kpi-hint {
  display: block;
  margin-top: 4px;
  font-size: 12px;
  color: #64748b;
}

.kpi-mini-bar {
  margin-top: 8px;
  height: 5px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}

.kpi-mini-bar i {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, #7c3aed, #10b981);
  border-radius: 999px;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.toolbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.chip-group {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(15, 23, 42, 0.08);
  backdrop-filter: blur(10px);
}

.filter-chip {
  border: none;
  background: transparent;
  color: #475569;
  font-size: 12px;
  font-weight: 700;
  padding: 6px 11px;
  border-radius: 9px;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease;
}

.filter-chip.active {
  background: #7c3aed;
  color: #ffffff;
  box-shadow: 0 6px 16px -6px rgba(109, 40, 217, 0.55);
}

.search-box,
.sort-box {
  background: rgba(255, 255, 255, 0.92);
  color: #0f172a;
  border: 1px solid rgba(15, 23, 42, 0.12);
  border-radius: 12px;
  padding: 11px 14px;
  font-size: 13.5px;
  box-shadow: 0 8px 20px -14px rgba(15, 23, 42, 0.18);
  outline: none;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

.search-box::placeholder {
  color: #94a3b8;
}

.search-box:focus,
.sort-box:focus {
  border-color: rgba(124, 58, 237, 0.55);
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.16);
}

.search-box {
  width: 340px;
  max-width: 100%;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.cv-card {
  position: relative;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.95);
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 16px 34px -20px rgba(76, 29, 149, 0.24);
  animation: cardRise 0.45s cubic-bezier(0.22, 1, 0.36, 1) var(--delay, 0ms) both;
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.26s ease,
    box-shadow 0.26s ease;
}

.cv-card::after {
  content: '';
  position: absolute;
  inset: 0;
  width: 42%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.72), transparent);
  opacity: 0;
  pointer-events: none;
}

.cv-card:hover {
  transform: translateY(-6px);
  border-color: rgba(124, 58, 237, 0.42);
  box-shadow: 0 26px 50px -18px rgba(76, 29, 149, 0.34);
}

.cv-card:hover::after {
  opacity: 1;
  animation: sheenMove 0.8s ease forwards;
}

.cv-preview-frame {
  position: relative;
  padding: 16px;
  cursor: pointer;
  background:
    radial-gradient(circle at 80% 10%, rgba(139, 92, 246, 0.14), transparent 55%),
    linear-gradient(180deg, #f8faff 0%, #eef2ff 100%);
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
}

.open-hint {
  position: absolute;
  right: 24px;
  bottom: 24px;
  font-size: 11.5px;
  font-weight: 700;
  color: #ffffff;
  background: rgba(15, 23, 42, 0.82);
  backdrop-filter: blur(6px);
  padding: 5px 10px;
  border-radius: 999px;
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.cv-preview-frame:hover .open-hint {
  opacity: 1;
  transform: translateY(0);
}

.cv-sheet {
  height: 176px;
  background: #ffffff;
  color: #0f172a;
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border: 1px solid rgba(15, 23, 42, 0.06);
  box-shadow: 0 10px 24px -14px rgba(15, 23, 42, 0.18);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.cv-card:hover .cv-sheet {
  transform: scale(1.025);
}

.cv-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.cv-avatar {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  object-fit: cover;
  border: 1px solid #cbd5e1;
}

.cv-name {
  font-size: 13.5px;
  font-weight: 800;
  color: #0f172a;
}

.cv-role {
  font-size: 11.5px;
  color: #475569;
}

.cv-summary {
  margin: 0 0 8px;
  font-size: 11px;
  color: #334155;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.cv-bars {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.cv-bars span {
  height: 5px;
  border-radius: 999px;
  background: #e2e8f0;
}

.cv-bars .w-80 {
  width: 80%;
}

.cv-bars .w-60 {
  width: 60%;
}

.cv-meta {
  padding: 16px 18px 18px;
}

.cv-title-row,
.cv-status-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.cv-title-row h2 {
  margin: 0;
  font-size: 15.5px;
  font-weight: 700;
  color: #0f172a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tpl-badge {
  font-size: 11px;
  font-weight: 700;
  color: #5b21b6;
  background: rgba(124, 58, 237, 0.1);
  border: 1px solid rgba(124, 58, 237, 0.22);
  padding: 3px 9px;
  border-radius: 999px;
  flex-shrink: 0;
}

.cv-status-row {
  margin-top: 8px;
  font-size: 12px;
  color: #64748b;
}

.pct {
  color: #059669;
  font-weight: 700;
}

.bar-track {
  height: 6px;
  background: #e2e8f0;
  border-radius: 999px;
  overflow: hidden;
  margin: 10px 0 14px;
}

.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #7c3aed, #10b981);
  transition: width 0.4s ease;
}

.cv-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-edit {
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
  color: #fff;
  border: none;
  border-radius: 9px;
  padding: 7px 14px;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 18px -8px rgba(109, 40, 217, 0.55);
  transition: transform 0.18s ease, filter 0.18s ease;
}

.btn-edit:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
}

.btn-ghost {
  background: #f1f5f9;
  color: #0f172a;
  border: 1px solid rgba(15, 23, 42, 0.12);
  border-radius: 9px;
  padding: 7px 12px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s ease, border-color 0.18s ease;
}

.btn-ghost:hover {
  background: #e2e8f0;
  border-color: rgba(15, 23, 42, 0.2);
}

.btn-trash {
  margin-left: auto;
  background: transparent;
  color: #64748b;
  border: none;
  font-size: 15px;
  cursor: pointer;
  padding: 6px 8px;
  border-radius: 8px;
  transition: background 0.18s ease, color 0.18s ease;
}

.btn-trash:hover {
  background: rgba(239, 68, 68, 0.12);
  color: #dc2626;
}

.empty-state {
  background: rgba(255, 255, 255, 0.85);
  border: 1px dashed rgba(15, 23, 42, 0.16);
  border-radius: 20px;
  padding: 44px 24px;
  text-align: center;
  color: #475569;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

@media (max-width: 1024px) {
  .cards-grid,
  .kpi-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .cards-grid,
  .kpi-row {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cv-card,
  .cv-card::after,
  .cv-sheet,
  .aurora-orb {
    animation: none !important;
    transition: none !important;
  }
}
</style>