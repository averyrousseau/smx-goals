import { createRouter, createWebHistory } from "@ionic/vue-router";
import GoalsListPage from "@/views/GoalsListPage.vue";
import AddGoalPage from "@/views/AddGoalPage.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: GoalsListPage,
  },
  {
    path: "/add-goal",
    name: "Add Goal",
    component: AddGoalPage
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
