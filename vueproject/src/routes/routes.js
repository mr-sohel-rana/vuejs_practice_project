 import HomePaga from "../pages/HomePaga.vue";
import About from "../pages/About.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "Home",    
    component: HomePaga,
  },
  {
    path: "/about",
    name: "About",   
    component: About,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
