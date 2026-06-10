<template>
  <header class="header" :class="{ 'scrolled': isScrolled }">
    <div class="logo-container">
      <img :src="logo" alt="Logo Pâtisserie لمسات فراشة" class="logo-img" />
      <div class="logo-text">
        <h1>Lamsat Faracha</h1>
        <span class="tagline">Pâtisserie Fine</span>
      </div>
    </div>

    <nav class="nav" :class="{ 'mobile-open': isMobileMenuOpen }">
      <ul>
        <li><router-link to="/" active-class="active-link">Accueil</router-link></li>
        <li><router-link to="/menu" active-class="active-link">Menu</router-link></li>
        <li><router-link to="/contact" active-class="active-link">Contact</router-link></li>
      </ul>
    </nav>

    <div class="header-actions">
      <div v-if="userStore.isConnected" class="user-welcome">
        <span class="status-dot online"></span>
        <span>Bonjour</span>
        <button @click="handleLogout">Déconnexion</button>
      </div>
      <div v-else class="auth-buttons">
  <router-link to="/login" class="btn-login-nav">
    Connexion
  </router-link>
  <router-link to="/signup" class="btn-signup-nav">
    Inscription
  </router-link>
</div>
      
      <!-- Icône Panier -->
      <div class="header-cart">
        <router-link to="/cart" class="cart-link">
          <span class="cart-icon">🛒</span>
          <span v-if="cartStore.itemCount > 0" class="cart-badge">{{ cartStore.itemCount }}</span>
        </router-link>
      </div>
      
      <!-- Bouton mobile -->
      <button class="mobile-toggle" @click="isMobileMenuOpen = !isMobileMenuOpen">
        ☰
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import logo from '../assets/lmm.jpg'
import { useRouter } from 'vue-router'
const router = useRouter()

const userStore = useUserStore()
const cartStore = useCartStore()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const handleLogout = () => {
  userStore.logout() // Appelle la méthode logout du store
  router.push('/login') // Redirige vers la page de connexion
}
const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 5%;
  background-color: #ffd6e8;
  color: #d63384;
  position: sticky;
  top: 0;
  z-index: 1000;
  transition: all 0.3s ease;
  border-bottom: 1px solid transparent;
}

.header.scrolled {
  padding: 0.5rem 5%;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
  border-bottom: 1px solid #eee;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logo-img {
  width: 50px;
  height: 50px;
  object-fit: contain;
  border-radius: 5px;
}

.logo-text h1 {
  font-size: 1.5rem;
  margin: 0;
  color: var(--color-primary);
}

.tagline {
  font-size: 0.9rem;
  color: #d63384;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.nav ul {
  display: flex;
  list-style: none;
  gap: 2.5rem;
  margin: 0;
  padding: 0;
}

.nav a {
  text-decoration: none;
  color: #d63384;
  font-weight: 500;
  font-size: 1.05rem;
  position: relative;
  transition: color 0.3s ease;
}

.nav a::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -5px;
  left: 0;
  background-color: #d63384;
  transition: width 0.3s ease;
}

.nav a:hover::after, .nav a.active-link::after {
  width: 100%;
}

.nav a:hover, .nav a.active-link {
  color: #b02a6b;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.btn-login-nav {
  padding: 0.5rem 1.5rem;
  border: 2px solid #d63384;
  color: #d63384;
  text-decoration: none;
  border-radius: 25px;
  font-weight: bold;
  transition: all 0.3s ease;
}

.btn-login-nav:hover {
  background-color: #d63384;
  color: white;
}

.user-welcome {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 0.9rem;
  color: #d63384;
}

.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.status-dot.online {
  background-color: #28a745;
  box-shadow: 0 0 5px #28a745;
}

.btn-logout {
  background: none;
  border: none;
  color: #666;
  text-decoration: underline;
  font-size: 0.8rem;
  padding: 0;
  cursor: pointer;
}

.mobile-toggle {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #d63384;
}

.header-cart {
  position: relative;
  margin-right: 0.5rem;
}

.cart-link {
  text-decoration: none;
  color: #d63384;
  font-size: 1.5rem;
  position: relative;
  display: block;
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #ff6b6b;
  color: white;
  font-size: 0.7rem;
  min-width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  padding: 0 3px;
}

@media (max-width: 768px) {
  .mobile-toggle {
    display: block;
  }

  .nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    padding: 1rem;
    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
    clip-path: polygon(0 0, 100% 0, 100% 0, 0 0);
    transition: clip-path 0.4s ease;
  }

  .nav.mobile-open {
    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
  }

  .nav ul {
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }
}.auth-buttons {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}

.btn-signup-nav {
  padding: 0.5rem 1.5rem;
  background: #d63384;
  color: white;
  text-decoration: none;
  border-radius: 25px;
  font-weight: bold;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.btn-signup-nav:hover {
  background: #b02a6b;
  transform: translateY(-2px);
}
</style>