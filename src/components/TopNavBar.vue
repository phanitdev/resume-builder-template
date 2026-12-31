<script setup>
defineProps({
  activeRoute: { type: String, default: 'dashboard' }, // 'home' | 'dashboard' | 'builder'
  userName: { type: String, default: 'Phanit Dev' },
  userInitials: { type: String, default: 'DEV' },
});

const emit = defineEmits(['navigate', 'new-resume', 'sign-out']);
</script>

<template>
  <header class="top-nav-wrap no-print">
    <nav class="nav-pill-group" aria-label="Primary navigation">
      <button
        type="button"
        class="nav-link"
        :class="{ active: activeRoute === 'home' }"
        @click="emit('navigate', 'home')"
      >
        Home
      </button>

      <button
        type="button"
        class="nav-link"
        :class="{ active: activeRoute === 'dashboard' }"
        @click="emit('navigate', 'dashboard')"
      >
        Dashboard
      </button>

      <button
        type="button"
        class="btn-new-resume"
        @click="emit('new-resume')"
      >
        + Create Resume
      </button>

      <div class="user-chip">
        <span class="user-avatar">{{ userInitials }}</span>
        <span class="user-name">{{ userName }}</span>
      </div>

      <button
        type="button"
        class="btn-signout"
        @click="emit('sign-out')"
      >
        Sign out
      </button>
    </nav>
  </header>
</template>

<style scoped>
.top-nav-wrap {
  display: flex;
  justify-content: flex-end;
  padding: 14px 20px;
}

.nav-pill-group {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px;
  border-radius: 16px;
  background: rgba(15, 19, 32, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.18);
  backdrop-filter: blur(10px);
}

.nav-link {
  background: transparent;
  color: #cbd5e1;
  border: 1px solid transparent;
  border-radius: 11px;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.15s ease;
}

.nav-link:hover {
  color: #f8fafc;
  background: rgba(255, 255, 255, 0.06);
}

.nav-link.active {
  background: #22283a;
  color: #ffffff;
  border-color: rgba(148, 163, 184, 0.25);
}

.btn-new-resume {
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
  color: #ffffff;
  border: none;
  border-radius: 11px;
  padding: 8px 15px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(109, 40, 217, 0.35);
}

.user-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #171c2c;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 12px;
  padding: 5px 12px 5px 6px;
}

.user-avatar {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: #1d4ed8;
  color: #e0f2fe;
  font-size: 10px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.user-name {
  font-size: 13px;
  font-weight: 600;
  color: #f1f5f9;
}

.btn-signout {
  background: #121624;
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 11px;
  padding: 8px 13px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
</style>