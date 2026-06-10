import { createRouter, createWebHistory } from "vue-router"
import HomeView from "../views/HomeView.vue"
import MenuView from "../views/MenuView.vue"
import ContactView from "../views/ContactView.vue"
import LoginView from "../views/LoginView.vue"
import CartView from "../views/CartView.vue"
import SignupView from "../views/SignupView.vue" // Ajouter cette importation

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/menu",
      name: "menu",
      component: MenuView,
    },
    {
      path: "/contact",
      name: "contact",
      component: ContactView,
    },
    {
      path: "/login",
      name: "login",
      component: LoginView,
    },
    {
      path: "/cart",
      name: "cart", 
      component: CartView,
    },
    {
      path: "/signup", 
      name: "signup",
      component: SignupView,
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth",
      }
    }
    return { top: 0 }
  },
})

export default router