<script setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const search = ref('');
const sortBy = ref('edited');

const resumes = ref([
  {
    id: '1',
    title: 'Frontend Developer – S...',
    template: 'Studio',
    editedText: 'Edited 6 h ago',
    editedHours: 6,
    strength: 100,
  },
  {
    id: '2',
    title: 'Senior Web Develop...',
    template: 'Corporate',
    editedText: 'Edited 5 days ago',
    editedHours: 120,
    strength: 100,
  },
  {
    id: '3',
    title: 'Frontend Developer – So...',
    template: 'Halo',
    editedText: 'Edited 7 days ago',
    editedHours: 168,
    strength: 100,
  },
]);

const avgStrength = computed(() => {
  if (!resumes.value.length) return 0;
  const sum = resumes.value.reduce((acc, r) => acc + Number(r.strength || 0), 0);
  return Math.round(sum / resumes.value.length);
});

const filteredResumes = computed(() => {
  const q = search.value.trim().toLowerCase();
  const list = resumes.value.filter(
    (r) =>
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.template.toLowerCase().includes(q)
  );

  return [...list].sort((a, b) =>
    sortBy.value === 'title'
      ? a.title.localeCompare(b.title)
      : a.editedHours - b.editedHours
  );
});

function editResume(id) {
  router.push(`/builder/${id}`);
}

function duplicateResume(item) {
  resumes.value.unshift({
    ...item,
    id: String(Date.now()),
    title: `${item.title} (Copy)`,
    editedText: 'Edited just now',
    editedHours: 0,
  });
}

function deleteResume(id) {
  resumes.value = resumes.value.filter((r) => r.id !== id);
}
</script>

<template>
  <section class="dashboard-page">
    <div class="page-head">
      <div>
        <h1>My resumes</h1>
        <p>Synced with your account.</p>
      </div>
      <button type="button" class="btn-purple" @click="router.push({ path: '/builder', query: { new: '1' } })">
        + Create Resume
      </button>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">TOTAL RESUMES</div>
        <div class="kpi-value">{{ resumes.length }}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">LAST EDITED</div>
        <div class="kpi-value">{{ resumes[0]?.editedText.replace('Edited ', '') || '-' }}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">AVG. STRENGTH</div>
        <div class="kpi-value">{{ avgStrength }}%</div>
      </div>
    </div>

    <div class="filter-bar">
      <input
        v-model="search"
        class="search-input"
        placeholder="Search by title, name, or template..."
      />
      <select v-model="sortBy" class="sort-select">
        <option value="edited">Sort: Last edited</option>
        <option value="title">Sort: Title</option>
      </select>
    </div>

    <div class="cards-grid">
      <article v-for="item in filteredResumes" :key="item.id" class="resume-card">
        <div class="thumb-box">
          <div class="thumb-mock">
            <strong>{{ item.title }}</strong>
            <span>{{ item.template }}</span>
          </div>
        </div>

        <div class="card-body">
          <div class="card-title-row">
            <h3>{{ item.title }}</h3>
            <span class="tpl-tag">{{ item.template }}</span>
          </div>

          <div class="meta-row">
            <span>{{ item.editedText }}</span>
            <span class="complete">{{ item.strength }}% complete</span>
          </div>

          <div class="progress-track">
            <div class="progress-fill" :style="{ width: item.strength + '%' }"></div>
          </div>

          <div class="card-actions">
            <button type="button" class="btn-edit" @click="editResume(item.id)">Edit</button>
            <button type="button" class="btn-dup" @click="duplicateResume(item)">Duplicate</button>
            <button type="button" class="btn-del" @click="deleteResume(item.id)">🗑</button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.dashboard-page {
  max-width: 1240px;
  margin: 0 auto;
  padding: 8px 24px 40px;
}
.page-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 22px;
}
.page-head h1 {
  margin: 0;
  font-size: 32px;
}
.page-head p {
  margin: 4px 0 0;
  color: #94a3b8;
}
.btn-purple {
  background: #7c3aed;
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 11px 18px;
  font-weight: 700;
  cursor: pointer;
}
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 18px;
}
.kpi-card {
  background: #141926;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 14px;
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
.filter-bar {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}
.search-input,
.sort-select {
  background: #141926;
  color: #f8fafc;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 10px;
  padding: 10px 14px;
}
.search-input {
  width: 360px;
  max-width: 100%;
}
.cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.resume-card {
  background: #141926;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 14px;
  overflow: hidden;
}
.thumb-box {
  padding: 16px;
  background: #0e1320;
}
.thumb-mock {
  height: 170px;
  background: #ffffff;
  color: #0f172a;
  border-radius: 8px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.card-body {
  padding: 16px;
}
.card-title-row,
.meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.card-title-row h3 {
  margin: 0;
  font-size: 16px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.tpl-tag {
  font-size: 11px;
  background: rgba(99, 102, 241, 0.22);
  color: #c7d2fe;
  padding: 3px 9px;
  border-radius: 999px;
}
.meta-row {
  margin-top: 8px;
  font-size: 12px;
  color: #94a3b8;
}
.complete {
  color: #34d399;
  font-weight: 700;
}
.progress-track {
  height: 5px;
  background: #1e293b;
  border-radius: 999px;
  overflow: hidden;
  margin: 10px 0 14px;
}
.progress-fill {
  height: 100%;
  background: #10b981;
}
.card-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.btn-edit {
  background: #6d28d9;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 7px 14px;
  font-weight: 600;
  cursor: pointer;
}
.btn-dup {
  background: #1e2436;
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
</style>