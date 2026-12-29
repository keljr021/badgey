import { createWebHistory, createRouter } from 'vue-router'

import Home from '@/modules/home/home.vue'
import ChangePassword from '@/modules/changePassword/changePassword.vue';

import Dashboard from '@/modules/dashboard/dashboard.vue'
import Followers from '@/modules/followers/followers.vue'
import Profile from '@/modules/profile/profile.vue'
import CreateBadge from '@/modules/badge/create/create.vue'
import ManageBadge from '@/modules/badge/manage/manage.vue'
import RedeemBadge from '@/modules/badge/redeem/redeem.vue'
import ClaimBadge from '@/modules/badge/redeem/claim.vue'
import Settings from '@/modules/settings/settings.vue'

import About from '@/modules/about/about.vue'
import Terms from '@/modules/terms/terms.vue'
import Privacy from '@/modules/privacy/privacy.vue'
import Release from '@/modules/release/release.vue'
import Contact from '@/modules/contact/contact.vue'
import Admin from '@/modules/admin/admin.vue'

import PageNotFound from '@/modules/404/notFound.vue'


const routes = [
  { path: '/', name: 'home', component: Home,
    children: [
      {
        path: 'login',
        name: 'login',
        component: Home,
      },
      {
        path: 'login/claimBadge/:badgeId',
        name: 'loginClaim',
        component: Home,
      },
      {
        path: 'expired',
        name: 'expired',
        component: Home,
      },
      {
        path: 'register',
        name: 'register',
        component: Home,
      }
    ]
   },
  { path: '/login', name: 'login', component: Home,  },
  { path: '/changePassword/:id', name: 'changePassword', component: ChangePassword, },
  { path: '/dashboard', name: 'dashboard', component: Dashboard },
  { path: '/followers', name: 'followers', component: Followers },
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
  { 
    path: '/admin', 
    name: 'admin',
    component: Admin,
    children: [
      {
        path: ':table',
        component: Admin,
      }

    ] 
  },
  { path: '/notFound', name: 'notFound', component: PageNotFound},
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})