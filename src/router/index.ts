import { createRouter, createWebHistory } from "@ionic/vue-router";
import GoalsListPage from "../views/GoalsListPage.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: GoalsListPage,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
