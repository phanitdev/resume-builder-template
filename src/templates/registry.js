import BlueVioletGradientTemplate from './BlueVioletGradientTemplate.vue';
import Golden9 from './Golden9.vue';
import Golden10 from './Golden10.vue';
import Golden11 from './Golden11.vue';
import IndigoBandSidebarTemplate from './IndigoBandSidebarTemplate.vue';
import MinimalExecutiveTemplate from './MinimalExecutiveTemplate.vue';
import ModernSidebarTemplate from './ModernSidebarTemplate.vue';
import NavyWaveSidebarTemplate from './NavyWaveSidebarTemplate.vue';
import PeachCardGridTemplate from './PeachCardGridTemplate.vue';
import PurpleRibbonTimelineTemplate from './PurpleRibbonTimelineTemplate.vue';
import RibbonTealTemplate from './RibbonTealTemplate.vue';

export const RESUME_TEMPLATES = [
  { id: 'golden11', name: 'Golden 11 (Wave Blue)', component: Golden11 },
  { id: 'executive', name: 'Minimal Executive', component: MinimalExecutiveTemplate },
  { id: 'bv-gradient', name: 'Blue Violet Gradient', component: BlueVioletGradientTemplate },
  { id: 'modern-sidebar', name: 'Modern Sidebar', component: ModernSidebarTemplate },
  { id: 'purple-ribbon', name: 'Purple Ribbon Timeline', component: PurpleRibbonTimelineTemplate },
  { id: 'peach-grid', name: 'Peach Card Grid', component: PeachCardGridTemplate },
  { id: 'golden9', name: 'Golden 9', component: Golden9 },
  { id: 'golden10', name: 'Golden 10', component: Golden10 },
  { id: 'indigo-band', name: 'Indigo Band Sidebar', component: IndigoBandSidebarTemplate },
  { id: 'navy-wave', name: 'Navy Wave Sidebar', component: NavyWaveSidebarTemplate },
  { id: 'ribbon-teal', name: 'Ribbon Teal', component: RibbonTealTemplate },
];