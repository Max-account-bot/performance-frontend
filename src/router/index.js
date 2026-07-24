import { createRouter, createWebHistory } from 'vue-router'
import SubmitForm from '../views/SubmitForm.vue'
import Summary from '../views/Summary.vue'
import ApprovalList from '../views/ApprovalList.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/submit' },
    { path: '/submit', component: SubmitForm },
    { path: '/summary', component: Summary },
    { path: '/approval', component: ApprovalList }
  ]
})

export default router
