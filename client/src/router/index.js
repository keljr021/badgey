import { createWebHistory, createRouter } from 'vue-router'

import Home from '@/modules/home/home.vue'
import Login from '@/modules/login/login.vue'

import Dashboard from '@/modules/dashboard/dashboard.vue'
import Profile from '@/modules/profile/profile.vue'
import CreateBadge from './../pages/CreateBadge.vue'
import ManageBadge from '@/modules/badge/manage/manage.vue'
import RedeemBadge from '@/modules/badge/redeem/redeem.vue'
import ClaimBadge from '@/modules/badge/redeem/claim.vue'
import Settings from '@/modules/settings/Settings.vue'

import About from '@/modules/about/About.vue'
import Terms from '@/modules/terms/terms.vue'
import Privacy from '@/modules/privacy/Privacy.vue'
import Release from '@/modules/release/Release.vue'
import Contact from '@/modules/contact/Contact.vue'
import Admin from '@/modules/admin/Admin.vue'

import PageNotFound from './../pages/PageNotFound.vue'


const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/login', name: 'login', component: Login },
  { path: '/dashboard', name: 'dashboard', component: Dashboard },
  { path: '/settings', name: 'settings', component: Settings },

  { path: '/badges', 
    children: [
      {
        path: 'create',
        name: 'create',
        component: CreateBadge
      },
      {
        path: 'manage',
        name: 'manage',
        component: ManageBadge
      },
      {
        path: 'redeem',
        name: 'redeem',
        component: RedeemBadge
      },
  ]},

  { path: '/profile/:id', 
    name: 'profile',
    component: Profile
  },
  { path: '/claim/:badgeId', name: 'claim', component: ClaimBadge },

  { path: '/about', name: 'about', component: About },
  { path: '/terms', name: 'terms', component: Terms },
  { path: '/privacy', name: 'privacy', component: Privacy },
  { path: '/release', name: 'release', component: Release },
  { path: '/contact', name: 'contact', component: Contact },
  { path: '/admin', name: 'admin', component: Admin },
  { path: '/notFound', name: 'notFound', component: PageNotFound},
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})