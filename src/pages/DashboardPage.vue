<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

const STORAGE_KEY = 'resume_studio_multi_v1';
const router = useRouter();

const searchQuery = ref('');
const sortBy = ref('edited');
const resumes = ref([]);

const defaultPhoto =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
      <rect width="240" height="240" fill="#e2e8f0"/>
      <text x="120" y="142" text-anchor="middle" font-size="72" font-family="sans-serif" font-weight="700" fill="#0f172a">PD</text>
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

const avgStrength = computed(() => {
  if (!resumes.value.length) return 0;
  const total = resumes.value.reduce((acc, item) => acc + calcStrength(item), 0);
  return Math.round(total / resumes.value.length);
});

const filteredResumes = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  const list = resumes.value.filter(
    (r) =>
      !q ||
      (r.title || '').toLowerCase().includes(q) ||
      (r.fullName || '').toLowerCase().includes(q) ||
      (r.template || '').toLowerCase().includes(q)
  );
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
  <section class="dash-wrap">
    <div class="dash-top">
      <div>
        <h1 class="dash-title">My resumes</h1>
        <p class="dash-sub">Synced with LocalStorage ({{ resumes.length }} saved).</p>
      </div>
      <button type="button" class="btn-primary" @click="createNewResume">
        + Create Resume
      </button>
    </div>

    <div class="kpi-row">
      <div class="kpi-card">
        <span class="kpi-label">TOTAL RESUMES</span>
        <strong class="kpi-val">{{ resumes.length }}</strong>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">LAST EDITED</span>
        <strong class="kpi-val">{{ resumes[0]?.updatedLabel || 'just now' }}</strong>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">AVG. STRENGTH</span>
        <strong class="kpi-val">{{ avgStrength }}%</strong>
      </div>
    </div>

    <div class="toolbar">
      <input
        v-model="searchQuery"
        type="search"
        class="search-box"
        placeholder="Search by title, name, or template..."
      />
      <select v-model="sortBy" class="sort-box">
        <option value="edited">Sort: Last edited</option>
        <option value="title">Sort: Title</option>
      </select>
    </div>

    <div class="cards-grid">
      <article
        v-for="(item, idx) in filteredResumes"
        :key="item.id"
        class="cv-card"
        :style="{ '--delay': `${Math.min(idx, 8) * 55}ms` }"
      >
        <div class="cv-preview-frame">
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

.dash-wrap {
  max-width: 1240px;
  margin: 0 auto;
  padding: 28px 24px 64px;
}

.dash-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 22px;
}

.dash-title {
  margin: 0;
  font-size: 32px;
  font-weight: 800;
  color: #f8fafc;
}

.dash-sub {
  margin: 4px 0 0;
  font-size: 13px;
  color: #94a3b8;
}

.btn-primary {
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 11px 18px;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(109, 40, 217, 0.35);
  transition: transform 0.18s ease, filter 0.18s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  filter: brightness(1.08);
}

.kpi-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 18px;
}

.kpi-card {
  background: rgba(20, 25, 42, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 16px;
  padding: 20px 22px;
  backdrop-filter: blur(10px);
}

.kpi-label {
  display: block;
  font-size: 11px;
  letter-spacing: 0.9px;
  color: #94a3b8;
}

.kpi-val {
  display: block;
  margin-top: 8px;
  font-size: 30px;
  font-weight: 800;
  color: #f8fafc;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 22px;
  flex-wrap: wrap;
}

.search-box,
.sort-box {
  background: rgba(18, 23, 38, 0.9);
  color: #f8fafc;
  border: 1px solid rgba(148, 163, 184, 0.24);
  border-radius: 12px;
  padding: 11px 14px;
  font-size: 13px;
}

.search-box {
  width: 380px;
  max-width: 100%;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.cv-card {
  position: relative;
  background: rgba(19, 24, 41, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 18px;
  overflow: hidden;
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
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  opacity: 0;
  pointer-events: none;
}

.cv-card:hover {
  transform: translateY(-7px);
  border-color: rgba(167, 139, 250, 0.65);
  box-shadow: 0 22px 44px rgba(2, 6, 23, 0.65), 0 0 0 1px rgba(139, 92, 246, 0.22);
}

.cv-card:hover::after {
  opacity: 1;
  animation: sheenMove 0.78s ease forwards;
}

.cv-preview-frame {
  padding: 16px;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.9), rgba(11, 15, 28, 0.95));
}

.cv-sheet {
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

.cv-card:hover .cv-sheet {
  transform: scale(1.03);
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
  padding: 16px;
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
  color: #f8fafc;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tpl-badge {
  font-size: 11px;
  color: #c4b5fd;
  background: rgba(139, 92, 246, 0.2);
  border: 1px solid rgba(167, 139, 250, 0.35);
  padding: 3px 9px;
  border-radius: 999px;
  flex-shrink: 0;
}

.cv-status-row {
  margin-top: 8px;
  font-size: 12px;
  color: #94a3b8;
}

.pct {
  color: #34d399;
  font-weight: 700;
}

.bar-track {
  height: 5px;
  background: #1e293b;
  border-radius: 999px;
  overflow: hidden;
  margin: 10px 0 14px;
}

.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #8b5cf6, #10b981);
  transition: width 0.4s ease;
}

.cv-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-edit {
  background: #7c3aed;
  color: #fff;
  border: none;
  border-radius: 9px;
  padding: 7px 14px;
  font-weight: 700;
  cursor: pointer;
}

.btn-ghost {
  background: #1e253b;
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.24);
  border-radius: 9px;
  padding: 7px 12px;
  cursor: pointer;
}

.btn-trash {
  margin-left: auto;
  background: transparent;
  color: #94a3b8;
  border: none;
  cursor: pointer;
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
  .cv-sheet {
    animation: none !important;
    transition: none !important;
  }
}
</style>