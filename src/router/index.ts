import { createRouter, createWebHistory } from 'vue-router'

const SITE_ORIGIN = 'https://f1.mhkarami97.ir'
const DEFAULT_TITLE = 'F1 ایران | داشبورد فارسی فرمول یک، جدول امتیازات و تقویم مسابقات'
const DEFAULT_DESC = 'داشبورد فارسی فرمول یک (F1 ایران)؛ جدول امتیازات رانندگان و تیم‌ها، تقویم مسابقات فصل، شمارش‌معکوس گرندپری بعدی، نتایج و آمار مسابقات بر اساس OpenF1.'

function setMetaAttr(selector: string, attr: string, value: string): void {
  const el = document.querySelector(selector)
  if (el && value) el.setAttribute(attr, value)
}

const router = createRouter({
  history: createWebHistory('/'),
  routes: [
    { path: '/', name: 'dashboard', component: () => import('@/views/DashboardView.vue'), meta: { title: DEFAULT_TITLE, description: DEFAULT_DESC } },
    { path: '/drivers', name: 'drivers', component: () => import('@/views/DriverStandingsView.vue'), meta: { title: 'جدول امتیازات رانندگان | F1 ایران', description: 'رده‌بندی کامل و امتیازات رانندگان فرمول یک در فصل جاری.' } },
    { path: '/drivers/:number', name: 'driver-profile', component: () => import('@/views/DriverProfileView.vue'), meta: { title: 'پروفایل راننده | F1 ایران', description: 'آمار فصل، امتیازات و اطلاعات راننده فرمول یک.' } },
    { path: '/teams', name: 'teams', component: () => import('@/views/ConstructorStandingsView.vue'), meta: { title: 'جدول امتیازات تیم‌ها | F1 ایران', description: 'جدول رده‌بندی سازندگان و امتیازات تیم‌های فرمول یک.' } },
    { path: '/teams/:name', name: 'team-profile', component: () => import('@/views/TeamProfileView.vue'), meta: { title: 'پروفایل تیم | F1 ایران', description: 'عملکرد فصل، رانندگان و امتیازات تیم فرمول یک.' } },
    { path: '/calendar', name: 'calendar', component: () => import('@/views/RaceCalendarView.vue'), meta: { title: 'تقویم مسابقات فرمول یک | F1 ایران', description: 'برنامه زمانی، پیست‌ها و نتایج گرندپری‌های فصل فرمول یک.' } },
    { path: '/race/:sessionKey', name: 'race-detail', component: () => import('@/views/RaceDetailView.vue'), meta: { title: 'جزئیات مسابقه | F1 ایران', description: 'نتایج مسابقه، گرید شروع، پیت‌استاپ‌ها، آب‌وهوا و کنترل مسابقه فرمول یک.' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.afterEach((to) => {
  if (typeof document === 'undefined') return
  const title = (to.meta?.title as string | undefined) || DEFAULT_TITLE
  const desc = (to.meta?.description as string | undefined) || DEFAULT_DESC
  const canonicalUrl = `${SITE_ORIGIN}${to.path === '/' ? '/' : to.path}`
  document.title = title
  setMetaAttr('meta[name="description"]', 'content', desc)
  setMetaAttr('link[rel="canonical"]', 'href', canonicalUrl)
  setMetaAttr('meta[property="og:title"]', 'content', title)
  setMetaAttr('meta[property="og:description"]', 'content', desc)
  setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl)
  setMetaAttr('meta[name="twitter:title"]', 'content', title)
  setMetaAttr('meta[name="twitter:description"]', 'content', desc)
})

export default router
