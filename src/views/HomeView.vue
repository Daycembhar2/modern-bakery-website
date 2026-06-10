<template>
  <div class="home-view">
    <!-- Hero Section Dynamique -->
    <section class="hero" :style="{ '--hero-bg': `url(${bgHero})` }">
      <div class="hero-content">
        <h1 class="animate-fade-up">{{ titre }}</h1>
        <p class="hero-subtitle animate-fade-up delay-1">
          L'art de la pâtisserie traditionnelle revisitée avec passion.
        </p>
        <div class="cta-group animate-fade-up delay-2">
          <router-link to="/menu" class="btn-primary">Voir le Menu</router-link>
          <router-link to="/contact" class="btn-secondary">Nous trouver</router-link>
        </div>
      </div>
    </section>

    <div class="container">
      <!-- Démonstration des Directives Vue -->
      <section class="features-section">
        
        <!-- v-if / v-else demonstration -->
        <div class="welcome-card" v-if="userStore.isConnected">
          <h2>Ravi de vous revoir !</h2>
          <p>Profitez de -10% sur votre commande aujourd'hui.</p>
        </div>
        <div class="welcome-card promo" v-else>
          <h2>Offre de Bienvenue</h2>
          <p>Connectez-vous pour accéder à nos offres exclusives !</p>
        </div>

        <!-- Parent -> Child & Child -> Parent Communication -->
        <div class="order-demo-section">
          <h2 class="section-title">Commande Rapide</h2>
          <p class="section-desc">Démonstration de la communication Parent-Enfant</p>
          
          <div class="order-layout">
            <OrderForm 
              :titre="'Lamaset Faracha'" 
              :produits="bestSellers" 
              @submit-order="handleOrderSubmission"
            />
            
            <!-- Feedback visuel dynamique -->
            <div class="last-order-preview" :class="{ 'active': lastOrder }">
              <div v-if="lastOrder">
                <h3>✅ Commande Confirmée</h3>
                <p><strong>Client:</strong> {{ lastOrder.nom }}</p>
                <p><strong>Article:</strong> {{ lastOrder.produit }} (x{{ lastOrder.quantite }})</p>
                <small>Données reçues de l'enfant via 'emit'</small>
              </div>
              <div v-else class="empty-state">
                <p>En attente de commande...</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Indicateur de panier global -->
        <div class="global-cart-indicator" v-if="cartStore.itemCount > 0">
          <span class="cart-icon">🛒</span>
          <span class="cart-count">{{ cartStore.itemCount }} articles</span>
          <span class="cart-total">{{ cartStore.total }} DT</span>
          <small>(Store global synchronisé)</small>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import OrderForm from '@/components/OrderForm.vue'

const bgHero = new URL('../assets/mamikarima.png', import.meta.url).href
const userStore = useUserStore()
const cartStore = useCartStore()
const titre = ref('Bienvenue chez 🦋 لمسات فراشة🦋')
const lastOrder = ref(null)

// Sous-ensemble de produits pour la démo "Best Sellers" passé en props
const bestSellers = ref([
  { nom: 'Mille Feuille', prix: '6 Dt' },
  { nom: 'Opera', prix: '40 Dt' },
  { nom: 'Croissant aux ammandes', prix: '3.5 Dt' },
  { nom: 'Tarte au Citron', prix: '25 Dt' },
  { nom: 'Eclair Caramel', prix: '5 Dt' },
  { nom: 'Foret Noir', prix: '40 Dt' }
])

// Gestion de la commande
const handleOrderSubmission = (orderData) => {
  lastOrder.value = orderData
  
  // Afficher un message de confirmation
  alert(`Commande confirmée pour ${orderData.nom} ! Rendez-vous dans le Menu pour voir l'historique.`)
  
  // Scroll vers le bas pour voir la confirmation
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
  
  // Réinitialiser après 5 secondes
  setTimeout(() => {
    lastOrder.value = null
  }, 5000)
}

// Initialisation
onMounted(() => {
  console.log('🏠 HomeView monté - Formulaire de commande actif')
})
</script>

<style scoped>
.home-view {
  min-height: 100vh;
}

/* Hero Styles */
.hero {
  height: 80vh;
  background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), var(--hero-bg);
  background-size: cover;
  background-position: center;
  background-attachment: fixed; /* Effet Parallaxe */
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  margin-bottom: 4rem;
}

.hero h1 {
  font-size: 4rem;
  color: white;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 2.5rem;
  font-weight: 300;
}

.cta-group {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
}

.btn-primary, .btn-secondary {
  padding: 1rem 2.5rem;
  border-radius: 50px;
  font-weight: bold;
  text-decoration: none;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 0.9rem;
}

.btn-primary {
  background-color: #d63384;
  color: white;
  box-shadow: 0 4px 15px rgba(214, 51, 132, 0.4);
}

.btn-secondary {
  background-color: white;
  color: #d63384;
  border: 2px solid #d63384;
}

.btn-primary:hover, .btn-secondary:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0,0,0,0.2);
}

.btn-secondary:hover {
  background-color: #d63384;
  color: white;
}

/* Animations */
.animate-fade-up {
  animation: fadeUp 0.8s ease-out forwards;
  opacity: 0;
  transform: translateY(20px);
}

.delay-1 { animation-delay: 0.2s; }
.delay-2 { animation-delay: 0.4s; }

@keyframes fadeUp {
  to { opacity: 1; transform: translateY(0); }
}

/* Content Sections */
.features-section {
  padding: 2rem 0 5rem;
}

.welcome-card {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  margin-bottom: 4rem;
  border-top: 4px solid #d63384;
}

.welcome-card.promo {
  border-top-color: #ffd700;
  background: #fffdf5;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: #d63384;
}

.section-desc {
  text-align: center;
  color: #777;
  margin-bottom: 3rem;
}

.order-layout {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 2rem;
  align-items: start;
}

@media (max-width: 768px) {
  .hero h1 { font-size: 2.5rem; }
  .order-layout { grid-template-columns: 1fr; }
}

.last-order-preview {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.5s ease;
  border: 2px dashed #e2e8f0;
}

.last-order-preview.active {
  border: 2px solid #28a745;
  background: #f0fff4;
}

.empty-state {
  color: #999;
  font-style: italic;
}

.global-cart-indicator {
  background: linear-gradient(135deg, #d63384, #ff8e53);
  color: white;
  padding: 1rem 2rem;
  border-radius: 15px;
  margin-top: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  font-weight: bold;
  box-shadow: 0 5px 15px rgba(214, 51, 132, 0.3);
  animation: float 3s ease-in-out infinite;
}

.cart-icon {
  font-size: 1.5rem;
}

.cart-count, .cart-total {
  background: white;
  color: #d63384;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
}

.global-cart-indicator small {
  font-size: 0.7rem;
  opacity: 0.9;
  margin-left: 0.5rem;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}
</style>