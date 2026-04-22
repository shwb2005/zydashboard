import { createRouter, createWebHashHistory } from "vue-router"

const zyDashboard = () => import("@/views/zyDashboard/index.vue")
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: "/",
      redirect: "/zyDashboard",
      component: zyDashboard,
    },
    {
      path: "/zyDashboard",
      component: zyDashboard,
    },

    {
      path: "/:pathMatch(.*)",
      redirect: "/",
    },
  ],
})

export default router
