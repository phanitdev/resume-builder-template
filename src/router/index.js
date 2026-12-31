import { createRouter, createWebHistory } from 'vue-router';
import DashboardPage from '../pages/DashboardPage.vue';
import HomePage from '../pages/HomePage.vue';
import ResumeBuilderDashboard from '../ResumeBuilderDashboard.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/pages/dashboard' },
    { path: '/pages/dashboard', name: 'dashboard', component: DashboardPage },
    { path: '/dashboard', redirect: '/pages/dashboard' },
    { path: '/pages/home', name: 'home', component: HomePage },
    { path: '/home', redirect: '/pages/home' },
    { path: '/builder/:id?', name: 'builder', component: ResumeBuilderDashboard, props: true },
  ],
});

export default router;