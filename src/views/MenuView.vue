<template>
  <div class="menu-page">
    <!-- Hero Section -->
    <section class="menu-hero">
      <div class="hero-content">
        <h1>Notre Menu Gourmand</h1>
        <p class="hero-subtitle">Découvrez nos créations artisanales faites avec amour</p>
        
        <!-- Indicateur de connexion élégant -->
        <div class="auth-status" :class="{ 'is-connected': userStore.isConnected }">
          <div class="status-dot"></div>
          <span class="status-text">
            {{ userStore.isConnected ? 'Connecté • Prêt à commander' : 'Non connecté • Connectez-vous pour commander' }}
          </span>
          <router-link v-if="!userStore.isConnected" to="/login" class="status-action">
            Se connecter →
          </router-link>
        </div>
      </div>
    </section>

    <!-- Section Communication entre Frères -->
    <section class="communication-section">
      <div class="container">
        <div class="section-header">
          <div class="section-icon">🔄</div>
          <h2>Communication entre Composants</h2>
          <p class="section-description">
            Découvrez comment trois composants indépendants communiquent entre eux via leur composant parent
          </p>
        </div>

        <!-- Les trois frères -->
        <div class="brothers-container">
          <!-- Frère 1 : Sélection -->
          <div class="brother-card" :class="{ 'disabled': !userStore.isConnected }">
            <div class="brother-header">
              <div class="brother-number">01</div>
              <div class="brother-title">
                <h3>Sélection</h3>
                <p class="brother-subtitle">Choisir les produits</p>
              </div>
              <div class="brother-icon">🛍️</div>
            </div>
            
            <div class="brother-body">
              <div v-if="!userStore.isConnected" class="auth-overlay">
                <div class="lock-badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C9.23858 2 7 4.23858 7 7V10H6C4.89543 10 4 10.8954 4 12V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V12C20 10.8954 19.1046 10 18 10H17V7C17 4.23858 14.7614 2 12 2ZM15 10H9V7C9 5.34315 10.3431 4 12 4C13.6569 4 15 5.34315 15 7V10Z" fill="#6B7280"/>
                  </svg>
                  <span>Connexion requise</span>
                </div>
              </div>
              
              <div class="product-selection-list">
                <div v-for="product in demoProducts" :key="product.id" class="selection-item">
                  <div class="product-preview">
                    <img :src="product.image" :alt="product.name" class="product-thumb">
                    <div class="product-details">
                      <h4>{{ product.name }}</h4>
                      <span class="product-price">{{ product.price }} DT</span>
                    </div>
                  </div>
                  
                  <div class="selection-actions">
                    <button 
                      @click="selectProduct(product)"
                      class="select-button"
                      :class="{ 'disabled': !userStore.isConnected }"
                    >
                      <span class="button-text">Sélectionner</span>
                      <span class="button-icon">+</span>
                    </button>
                    
                    <div class="quantity-selector">
                      <button 
                        @click="adjustProductQty(product.id, -1)"
                        :disabled="!userStore.isConnected || getProductQuantity(product.id) === 0"
                        class="qty-button minus"
                      >
                        −
                      </button>
                      <span class="quantity-display">
                        {{ getProductQuantity(product.id) }}
                      </span>
                      <button 
                        @click="adjustProductQty(product.id, 1)"
                        :disabled="!userStore.isConnected"
                        class="qty-button plus"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="brother-footer">
              <span class="footer-label">Émetteur :</span>
              <span class="footer-value">select-product, adjust-quantity</span>
            </div>
          </div>

          <!-- Frère 2 : Panier -->
          <div class="brother-card" :class="{ 'disabled': !userStore.isConnected }">
            <div class="brother-header">
              <div class="brother-number">02</div>
              <div class="brother-title">
                <h3>Panier</h3>
                <p class="brother-subtitle">Votre sélection</p>
              </div>
              <div class="brother-icon">🛒</div>
            </div>
            
            <div class="brother-body">
              <div v-if="!userStore.isConnected" class="auth-overlay">
                <div class="lock-badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C9.23858 2 7 4.23858 7 7V10H6C4.89543 10 4 10.8954 4 12V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V12C20 10.8954 19.1046 10 18 10H17V7C17 4.23858 14.7614 2 12 2ZM15 10H9V7C9 5.34315 10.3431 4 12 4C13.6569 4 15 5.34315 15 7V10Z" fill="#6B7280"/>
                  </svg>
                  <span>Connexion requise</span>
                </div>
              </div>
              
              <div v-if="userStore.isConnected">
                <div v-if="cartItems.length === 0" class="empty-state">
                  <div class="empty-icon">📭</div>
                  <h4>Votre panier est vide</h4>
                  <p>Sélectionnez des produits pour les voir apparaître ici</p>
                </div>
                
                <div v-else>
                  <div class="cart-items">
                    <div v-for="item in cartItems" :key="item.id" class="cart-item">
                      <div class="item-info">
                        <span class="item-name">{{ item.name }}</span>
                        <span class="item-quantity">× {{ item.quantity }}</span>
                      </div>
                      <span class="item-price">{{ (item.price * item.quantity).toFixed(1) }} DT</span>
                    </div>
                  </div>
                  
                  <div class="cart-summary">
                    <div class="summary-row">
                      <span>Sous-total</span>
                      <span>{{ cartSubtotal.toFixed(1) }} DT</span>
                    </div>
                    <div class="summary-row delivery">
                      <span>Livraison</span>
                      <span>{{ deliveryCost }} DT</span>
                    </div>
                    <div class="summary-row total">
                      <span>Total</span>
                      <span class="total-amount">{{ cartTotal.toFixed(1) }} DT</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="brother-footer">
              <span class="footer-label">Récepteur :</span>
              <span class="footer-value">cart-items, cart-total</span>
            </div>
          </div>

          <!-- Frère 3 : Paiement -->
          <div class="brother-card" :class="{ 'disabled': !userStore.isConnected }">
            <div class="brother-header">
              <div class="brother-number">03</div>
              <div class="brother-title">
                <h3>Paiement</h3>
                <p class="brother-subtitle">Finaliser la commande</p>
              </div>
              <div class="brother-icon">💳</div>
            </div>
            
            <div class="brother-body">
              <div v-if="!userStore.isConnected" class="auth-overlay">
                <div class="lock-badge">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C9.23858 2 7 4.23858 7 7V10H6C4.89543 10 4 10.8954 4 12V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V12C20 10.8954 19.1046 10 18 10H17V7C17 4.23858 14.7614 2 12 2ZM15 10H9V7C9 5.34315 10.3431 4 12 4C13.6569 4 15 5.34315 15 7V10Z" fill="#6B7280"/>
                  </svg>
                  <span>Connexion requise</span>
                </div>
              </div>
              
              <div v-if="userStore.isConnected">
                <div class="delivery-options">
                  <div class="option-card" :class="{ 'selected': paymentMethod === 'pickup' }">
                    <label class="option-content">
                      <input 
                        type="radio" 
                        v-model="paymentMethod" 
                        value="pickup"
                        @change="updatePaymentMethod"
                        class="option-radio"
                      >
                      <div class="option-icon">🏪</div>
                      <div class="option-details">
                        <h5>Retrait en boutique</h5>
                        <p>Récupérez votre commande directement</p>
                        <span class="option-price">Sans frais</span>
                      </div>
                    </label>
                  </div>
                  
                  <div class="option-card" :class="{ 'selected': paymentMethod === 'delivery' }">
                    <label class="option-content">
                      <input 
                        type="radio" 
                        v-model="paymentMethod" 
                        value="delivery"
                        @change="updatePaymentMethod"
                        class="option-radio"
                      >
                      <div class="option-icon">🚚</div>
                      <div class="option-details">
                        <h5>Livraison à domicile</h5>
                        <p>Nous livrons chez vous</p>
                        <span class="option-price">+7 DT</span>
                      </div>
                    </label>
                  </div>
                </div>
                
                <div class="order-summary">
                  <h4>Récapitulatif</h4>
                  <div class="summary-details">
                    <div class="detail-row">
                      <span>Articles</span>
                      <span>{{ totalItems }} produit(s)</span>
                    </div>
                    <div class="detail-row">
                      <span>Sous-total</span>
                      <span>{{ cartSubtotal.toFixed(1) }} DT</span>
                    </div>
                    <div v-if="paymentMethod === 'delivery'" class="detail-row">
                      <span>Livraison</span>
                      <span>+7 DT</span>
                    </div>
                    <div class="detail-row total">
                      <span>Total à payer</span>
                      <span class="final-total">{{ cartTotal.toFixed(1) }} DT</span>
                    </div>
                  </div>
                  
                  <button 
                    @click="confirmOrder"
                    :disabled="!userStore.isConnected || cartItems.length === 0"
                    class="confirm-button"
                  >
                    <span class="button-label">Confirmer la commande</span>
                    <span class="button-price">{{ cartTotal.toFixed(1) }} DT</span>
                  </button>
                </div>
              </div>
            </div>
            
            <div class="brother-footer">
              <span class="footer-label">Émetteur :</span>
              <span class="footer-value">payment-method-change, confirm-order</span>
            </div>
          </div>
        </div>

        <!-- Journal de communication -->
        <div class="communication-log">
          <div class="log-header">
            <div class="log-title">
              <h3>📡 Journal de Communication</h3>
              <p>Suivez les échanges entre les composants en temps réel</p>
            </div>
            <button 
              @click="clearLog" 
              class="clear-button"
              :disabled="!userStore.isConnected"
            >
              Effacer
            </button>
          </div>
          
          <div class="log-container">
            <div class="log-entries">
              <div v-if="communicationLog.length === 0" class="log-empty">
                <div class="empty-message">
                  {{ userStore.isConnected ? 'Aucune communication enregistrée' : 'Connectez-vous pour activer le journal' }}
                </div>
              </div>
              
              <div v-else>
                <div 
                  v-for="(log, index) in communicationLog" 
                  :key="index" 
                  class="log-entry"
                  :class="log.type"
                >
                  <div class="log-time">{{ log.time }}</div>
                  <div class="log-message">{{ log.message }}</div>
                  <div class="log-direction">
                    <span class="direction-from">{{ log.from }}</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 8H14M14 8L8 2M14 8L8 14" stroke="#9CA3AF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span class="direction-to">{{ log.to }}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="log-stats">
              <div class="stat-card">
                <span class="stat-label">Messages</span>
                <span class="stat-value">{{ communicationLog.length }}</span>
              </div>
              <div class="stat-card">
                <span class="stat-label">Articles</span>
                <span class="stat-value">{{ totalItems }}</span>
              </div>
              <div class="stat-card">
                <span class="stat-label">Total</span>
                <span class="stat-value">{{ cartTotal.toFixed(1) }} DT</span>
              </div>
              <div class="stat-card status">
                <span class="stat-label">Statut</span>
                <span class="stat-value" :class="{ 'connected': userStore.isConnected }">
                  {{ userStore.isConnected ? '✅ Connecté' : '🔒 Non connecté' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section Catalogue -->
    <section class="catalog-section">
      <div class="container">
        <div class="section-header">
          <div class="section-icon">🎂</div>
          <h2>Notre Catalogue</h2>
          <p class="section-description">
            Explorez notre sélection complète de pâtisseries artisanales
          </p>
        </div>
        
        <div class="catalog-filters">
          <div class="filter-buttons">
            <button 
              v-for="category in categories" 
              :key="category.id"
              :class="{ 'active': activeCategory === category.id }"
              @click="setActiveCategory(category.id)"
              class="filter-button"
              :disabled="!userStore.isConnected"
            >
              {{ category.name }}
            </button>
          </div>
          
          <div v-if="!userStore.isConnected" class="auth-notice">
            <div class="notice-content">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="notice-icon">
                <path d="M12 2C9.23858 2 7 4.23858 7 7V10H6C4.89543 10 4 10.8954 4 12V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V12C20 10.8954 19.1046 10 18 10H17V7C17 4.23858 14.7614 2 12 2ZM15 10H9V7C9 5.34315 10.3431 4 12 4C13.6569 4 15 5.34315 15 7V10Z" fill="#D63384"/>
              </svg>
              <div class="notice-text">
                <p><strong>Connexion requise</strong></p>
                <p>Connectez-vous pour sélectionner des produits et passer commande</p>
              </div>
              <router-link to="/login" class="notice-action">
                Se connecter
              </router-link>
            </div>
          </div>
        </div>
        
        <div class="products-grid">
          <div 
            v-for="product in filteredProducts" 
            :key="product.id" 
            class="product-card"
            :class="{ 'selected': getProductQuantity(product.id) > 0 }"
          >
            <div class="product-image">
              <img :src="product.image" :alt="product.name">
              <div class="product-badges">
                <span class="price-badge">{{ product.price }} DT</span>
                <span v-if="product.popular" class="popular-badge">Populaire</span>
              </div>
              <div v-if="getProductQuantity(product.id) > 0" class="quantity-indicator">
                {{ getProductQuantity(product.id) }} sélectionné(s)
              </div>
            </div>
            
            <div class="product-content">
              <div class="product-header">
                <h3>{{ product.name }}</h3>
                <span class="product-category">{{ getCategoryLabel(product.category) }}</span>
              </div>
              
              <p class="product-description">{{ product.description }}</p>
              
              <div class="product-actions">
                <button 
                  @click="addToCart(product)"
                  class="action-button primary"
                  :class="{ 'disabled': !userStore.isConnected }"
                >
                  {{ userStore.isConnected ? 'Ajouter au panier' : 'Connexion requise' }}
                </button>
                
                <div v-if="userStore.isConnected" class="quantity-controls">
                  <button 
                    @click="adjustProductQty(product.id, -1)"
                    :disabled="getProductQuantity(product.id) === 0"
                    class="control-button minus"
                  >
                    −
                  </button>
                  <span class="control-count">{{ getProductQuantity(product.id) }}</span>
                  <button 
                    @click="adjustProductQty(product.id, 1)"
                    class="control-button plus"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section Informative -->
    <section class="info-section">
      <div class="container">
        <div class="info-grid">
          <div class="info-card">
            <div class="info-icon">🔄</div>
            <h3>Communication entre Frères</h3>
            <p>Trois composants Vue.js communiquent via des événements et des props, illustrant l'architecture de communication parent-enfant.</p>
          </div>
          
          <div class="info-card">
            <div class="info-icon">🔐</div>
            <h3>Authentification Requise</h3>
            <p>La connexion est nécessaire pour activer les fonctionnalités de sélection, de panier et de commande.</p>
          </div>
          
          <div class="info-card">
            <div class="info-icon">📱</div>
            <h3>Interface Moderne</h3>
            <p>Design épuré avec une expérience utilisateur optimale sur tous les appareils.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { useOrdersStore } from '@/stores/orders'
import { useCartStore } from '@/stores/cart' // <-- Ajouter cette importation
// Importer toutes les images nécessaires
import foret from '@/assets/Foret.jpg'
import caramel from '@/assets/mini_caramel.jpg'
import Mille_feuille from '@/assets/Mille_feuille.png'
import opera from '@/assets/Opera.jpg' // ou '/placeholder.jpg' temporairement
import tarte_citron from '@/assets/Tarte.png' // ou '/placeholder.jpg'
import croissant from '@/assets/Croissant.jpg' // ou '/placeholder.jpg'

const userStore = useUserStore()
const ordersStore = useOrdersStore()
const cartStore = useCartStore()

// Données pour la démonstration avec les images correctes
const demoProducts = ref([
  { 
    id: 1, 
    name: 'Forêt Noire', 
    price: 40, 
    image: foret, // Utiliser l'import direct
    category: 'cake',
    description: 'Gâteau au chocolat et cerises'
  },
  { 
    id: 2, 
    name: 'Éclair Caramel', 
    price: 5, 
    image: caramel, // Utiliser l'import direct
    category: 'pastry',
    description: 'Éclair garni de crème caramel'
  },
  { 
    id: 3, 
    name: 'Mille-feuille', 
    price: 6, 
    image: Mille_feuille, // Utiliser l'import direct
    category: 'pastry',
    description: 'Feuilleté et crème pâtissière'
  },
  { 
    id: 4, 
    name: 'Opéra', 
    price: 40, 
    image: opera, // Changer pour votre image réelle
    category: 'cake',
    description: 'Gâteau au café et chocolat'
  },
  { 
    id: 5, 
    name: 'Tarte Citron Meringuée', 
    price: 25, 
    image: tarte_citron, // Changer pour votre image réelle
    category: 'tart',
    description: 'Tarte au citron et meringue'
  },
  { 
    id: 6, 
    name: 'Croissant aux Amandes', 
    price: 3.5, 
    image: croissant, // Changer pour votre image réelle
    category: 'viennoiserie',
    description: 'Croissant garni d\'amandes'
  }
])

// Références locales
const paymentMethod = ref('pickup')
const communicationLog = ref([])
const activeCategory = ref('all')

// Catégories
const categories = [
  { id: 'all', name: 'Tout' },
  { id: 'cake', name: 'Gâteaux' },
  { id: 'pastry', name: 'Pâtisseries' },
  { id: 'tart', name: 'Tartes' },
  { id: 'viennoiserie', name: 'Viennoiseries' }
]

// Fonctions pour le panier (utilisant maintenant le store cart)
const selectProduct = (product) => {
  if (!userStore.isConnected) {
    alert('Veuillez vous connecter pour ajouter des articles au panier')
    return
  }
  
  // Utiliser le store cart pour ajouter le produit
  cartStore.addItem({
    name: product.name,
    price: product.price,
    quantity: 1
  })
  
  // Ajouter au journal
  addToCommunicationLog({
    type: 'success',
    message: `Produit "${product.name}" ajouté au panier`,
    from: 'Sélection',
    to: 'Panier'
  })
}

const adjustProductQty = (productId, delta) => {
  if (!userStore.isConnected) return
  
  const product = demoProducts.value.find(p => p.id === productId)
  if (!product) return
  
  // Trouver l'index du produit dans le panier
  const cartIndex = cartStore.items.findIndex(item => item.name === product.name)
  
  if (delta > 0) {
    // Augmenter la quantité
    if (cartIndex !== -1) {
      // Produit déjà dans le panier
      cartStore.updateQuantity(cartIndex, cartStore.items[cartIndex].quantity + 1)
    } else {
      // Nouveau produit
      cartStore.addItem({
        name: product.name,
        price: product.price,
        quantity: 1
      })
    }
    
    addToCommunicationLog({
      type: 'info',
      message: `Quantité augmentée pour "${product.name}"`,
      from: 'Sélection',
      to: 'Panier'
    })
  } else {
    // Diminuer la quantité
    if (cartIndex !== -1 && cartStore.items[cartIndex].quantity > 1) {
      cartStore.updateQuantity(cartIndex, cartStore.items[cartIndex].quantity - 1)
      
      addToCommunicationLog({
        type: 'info',
        message: `Quantité diminuée pour "${product.name}"`,
        from: 'Sélection',
        to: 'Panier'
      })
    } else if (cartIndex !== -1) {
      cartStore.removeItem(cartIndex)
      
      addToCommunicationLog({
        type: 'warning',
        message: `Produit "${product.name}" retiré du panier`,
        from: 'Sélection',
        to: 'Panier'
      })
    }
  }
}

const getProductQuantity = (productId) => {
  const product = demoProducts.value.find(p => p.id === productId)
  if (!product) return 0
  
  const cartItem = cartStore.items.find(item => item.name === product.name)
  return cartItem ? cartItem.quantity : 0
}

// Fonctions pour la communication entre frères
const addToCommunicationLog = (log) => {
  const newLog = {
    ...log,
    time: new Date().toLocaleTimeString(),
    timestamp: Date.now()
  }
  
  communicationLog.value.unshift(newLog)
}

const clearLog = () => {
  communicationLog.value = []
}

const updatePaymentMethod = () => {
  addToCommunicationLog({
    type: 'info',
    message: `Mode de paiement changé: ${paymentMethod.value === 'pickup' ? 'Retrait en boutique' : 'Livraison à domicile'}`,
    from: 'Paiement',
    to: 'Panier'
  })
}

const confirmOrder = () => {
  if (cartStore.isEmpty || !userStore.isConnected) return
  
  const orderData = {
    items: [...cartStore.items],
    paymentMethod: paymentMethod.value,
    deliveryCost: paymentMethod.value === 'delivery' ? 7 : 0,
    subtotal: cartStore.subtotal,
    discount: cartStore.discountAmount,
    total: cartStore.total,
    date: new Date().toISOString()
  }
  
  // Ajouter à l'historique des commandes
  ordersStore.addOrder(orderData)
  
  addToCommunicationLog({
    type: 'success',
    message: `Commande confirmée pour ${cartStore.total.toFixed(2)} DT`,
    from: 'Paiement',
    to: 'Historique'
  })
  
  // Vider le panier
  cartStore.clearCart()
  
  alert(`Commande confirmée ! Total: ${orderData.total.toFixed(2)} DT`)
}

// Computed properties
const cartItems = computed(() => cartStore.items)
const cartSubtotal = computed(() => cartStore.subtotal)
const cartTotal = computed(() => {
  const delivery = paymentMethod.value === 'delivery' ? 7 : 0
  return cartStore.subtotal + delivery - cartStore.discountAmount
})
const totalItems = computed(() => cartStore.itemCount)

const deliveryCost = computed(() => {
  return paymentMethod.value === 'delivery' ? 7 : 0
})

// Filtrage des produits
const filteredProducts = computed(() => {
  if (activeCategory.value === 'all') return demoProducts.value
  return demoProducts.value.filter(product => product.category === activeCategory.value)
})

const getCategoryLabel = (categoryId) => {
  const category = categories.find(c => c.id === categoryId)
  return category ? category.name : categoryId
}

const setActiveCategory = (categoryId) => {
  activeCategory.value = categoryId
}

// Fonction pour ajouter au panier depuis la grille des produits
const addToCart = (product) => {
  if (!userStore.isConnected) {
    alert('Veuillez vous connecter pour ajouter des articles au panier')
    return
  }
  
  cartStore.addItem({
    name: product.name,
    price: product.price,
    quantity: 1
  })
  
  addToCommunicationLog({
    type: 'success',
    message: `Produit "${product.name}" ajouté au panier depuis le catalogue`,
    from: 'Catalogue',
    to: 'Panier'
  })
}

// Initialisation
onMounted(() => {
  console.log('MenuView monté - Store cart:', cartStore.items)
})
</script>

<style scoped>
.menu-page {
  min-height: 100vh;
  background: #fafafa;
}

/* Hero Section */
.menu-hero {
  background: linear-gradient(135deg, #d63384 0%, #ff8e53 100%);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
}

.hero-content h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  font-weight: 800;
}

.hero-subtitle {
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 2rem;
}

.auth-status {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.auth-status.is-connected {
  background: rgba(40, 167, 69, 0.2);
  border-color: rgba(40, 167, 69, 0.3);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ff6b6b;
}

.auth-status.is-connected .status-dot {
  background: #51cf66;
  animation: pulse 2s infinite;
}

.status-text {
  font-weight: 500;
  font-size: 0.9rem;
}

.status-action {
  color: white;
  font-weight: 600;
  text-decoration: none;
  font-size: 0.9rem;
  transition: opacity 0.3s;
}

.status-action:hover {
  opacity: 0.8;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* Section Communication */
.communication-section {
  padding: 4rem 2rem;
  background: white;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.section-header h2 {
  font-size: 2rem;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
}

.section-description {
  color: #666;
  font-size: 1rem;
  max-width: 600px;
  margin: 0 auto;
}

/* Brothers Container */
.brothers-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 3rem;
}

@media (max-width: 992px) {
  .brothers-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

/* Brother Card */
.brother-card {
  background: white;
  border-radius: 16px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
  transition: all 0.3s ease;
  position: relative;
}

.brother-card:hover:not(.disabled) {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
}

.brother-card.disabled {
  opacity: 0.7;
  filter: grayscale(0.2);
}

.brother-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-bottom: 1px solid #e5e7eb;
}

.brother-number {
  font-size: 0.875rem;
  font-weight: 600;
  color: #d63384;
  background: white;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #d63384;
}

.brother-title h3 {
  font-size: 1.25rem;
  color: #1a1a1a;
  margin-bottom: 0.25rem;
}

.brother-subtitle {
  font-size: 0.875rem;
  color: #666;
}

.brother-icon {
  font-size: 1.5rem;
}

.brother-body {
  padding: 1.5rem;
  min-height: 400px;
  position: relative;
}

.auth-overlay {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.lock-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  color: #6b7280;
}

.lock-badge span {
  font-weight: 500;
  font-size: 0.875rem;
}

/* Product Selection */
.product-selection-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.selection-item {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  background: #fafafa;
}

.product-preview {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.product-thumb {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  object-fit: cover;
}

.product-details h4 {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.25rem;
}

.product-price {
  font-size: 0.875rem;
  font-weight: 600;
  color: #d63384;
}

.selection-actions {
  display: flex;
  gap: 0.75rem;
}

.select-button {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  background: #d63384;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s;
}

.select-button:hover:not(.disabled) {
  background: #b02a6b;
}

.select-button.disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.button-text {
  font-size: 0.875rem;
}

.button-icon {
  font-size: 1.25rem;
  font-weight: 300;
}

.quantity-selector {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 0.25rem;
}

.qty-button {
  width: 28px;
  height: 28px;
  border: none;
  background: transparent;
  color: #6b7280;
  font-size: 1.25rem;
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.qty-button:hover:not(:disabled) {
  background: #f3f4f6;
  color: #d63384;
}

.qty-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.qty-button.plus {
  color: #d63384;
}

.quantity-display {
  min-width: 24px;
  text-align: center;
  font-weight: 600;
  color: #1a1a1a;
  font-size: 0.875rem;
}

/* Cart */
.empty-state {
  text-align: center;
  padding: 3rem 1rem;
  color: #6b7280;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.3;
}

.empty-state h4 {
  font-size: 1.125rem;
  margin-bottom: 0.5rem;
  color: #4b5563;
}

.empty-state p {
  font-size: 0.875rem;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  max-height: 200px;
  overflow-y: auto;
  padding-right: 0.5rem;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: #fafafa;
  border-radius: 8px;
}

.item-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.item-name {
  font-size: 0.875rem;
  font-weight: 500;
  color: #1a1a1a;
}

.item-quantity {
  font-size: 0.75rem;
  color: #6b7280;
}

.item-price {
  font-size: 0.875rem;
  font-weight: 600;
  color: #d63384;
}

.cart-summary {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 1.25rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  font-size: 0.875rem;
  color: #4b5563;
}

.summary-row.delivery {
  color: #6b7280;
}

.summary-row.total {
  border-top: 2px solid #e5e7eb;
  margin-top: 0.5rem;
  padding-top: 0.75rem;
  font-weight: 600;
  color: #1a1a1a;
  font-size: 1rem;
}

.total-amount {
  color: #d63384;
  font-size: 1.125rem;
}

/* Payment */
.delivery-options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.option-card {
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 1rem;
  transition: all 0.3s;
  cursor: pointer;
}

.option-card.selected {
  border-color: #d63384;
  background: #fff0f5;
}

.option-content {
  display: flex;
  align-items: center;
  gap: 1rem;
  cursor: pointer;
}

.option-radio {
  display: none;
}

.option-icon {
  font-size: 1.5rem;
}

.option-details {
  flex: 1;
}

.option-details h5 {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.25rem;
}

.option-details p {
  font-size: 0.75rem;
  color: #6b7280;
  margin-bottom: 0.25rem;
}

.option-price {
  font-size: 0.875rem;
  font-weight: 600;
  color: #d63384;
}

.order-summary {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 1.5rem;
}

.order-summary h4 {
  font-size: 1rem;
  color: #1a1a1a;
  margin-bottom: 1rem;
}

.summary-details {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.875rem;
  color: #4b5563;
}

.detail-row.total {
  border-top: 1px solid #e5e7eb;
  padding-top: 0.75rem;
  margin-top: 0.5rem;
  font-weight: 600;
  color: #1a1a1a;
  font-size: 1rem;
}

.final-total {
  color: #d63384;
  font-size: 1.125rem;
}

.confirm-button {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  background: linear-gradient(135deg, #d63384 0%, #ff8e53 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.confirm-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(214, 51, 132, 0.3);
}

.confirm-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.button-label {
  font-size: 1rem;
}

.button-price {
  font-size: 1.125rem;
  font-weight: 700;
}

.brother-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid #e5e7eb;
  background: #f8f9fa;
  display: flex;
  gap: 0.5rem;
}

.footer-label {
  font-size: 0.75rem;
  color: #6b7280;
}

.footer-value {
  font-size: 0.75rem;
  color: #1a1a1a;
  font-weight: 500;
}

/* Communication Log */
.communication-log {
  background: white;
  border-radius: 16px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
}

.log-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-bottom: 1px solid #e5e7eb;
}

.log-title h3 {
  font-size: 1.25rem;
  color: #1a1a1a;
  margin-bottom: 0.25rem;
}

.log-title p {
  font-size: 0.875rem;
  color: #666;
}

.clear-button {
  padding: 0.5rem 1rem;
  background: white;
  color: #dc3545;
  border: 1px solid #dc3545;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.clear-button:hover:not(:disabled) {
  background: #dc3545;
  color: white;
}

.clear-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.log-container {
  padding: 1.5rem;
}

.log-entries {
  max-height: 300px;
  overflow-y: auto;
  margin-bottom: 1.5rem;
  padding-right: 0.5rem;
}

.log-empty {
  text-align: center;
  padding: 3rem 1rem;
  color: #9ca3af;
}

.empty-message {
  font-size: 0.875rem;
}

.log-entry {
  display: grid;
  grid-template-columns: 80px 1fr 120px;
  gap: 1rem;
  padding: 1rem;
  margin-bottom: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #6c757d;
  font-size: 0.875rem;
  animation: slideIn 0.3s ease;
}

.log-entry.info {
  border-left-color: #17a2b8;
}

.log-entry.success {
  border-left-color: #28a745;
}

.log-entry.warning {
  border-left-color: #ffc107;
}

.log-time {
  color: #6b7280;
  font-size: 0.75rem;
  display: flex;
  align-items: center;
}

.log-message {
  color: #1a1a1a;
  display: flex;
  align-items: center;
}

.log-direction {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
}

.direction-from {
  background: #e8f5e9;
  color: #155724;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-weight: 500;
}

.direction-to {
  background: #d1ecf1;
  color: #0c5460;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-weight: 500;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.log-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}

.stat-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1rem;
  text-align: center;
}

.stat-card.status {
  border-color: #e5e7eb;
}

.stat-label {
  display: block;
  font-size: 0.75rem;
  color: #6b7280;
  margin-bottom: 0.5rem;
}

.stat-value {
  display: block;
  font-size: 1.125rem;
  font-weight: 600;
  color: #1a1a1a;
}

.stat-value.connected {
  color: #28a745;
}

/* Catalog Section */
.catalog-section {
  padding: 4rem 2rem;
  background: #f8f9fa;
}

.catalog-filters {
  margin-bottom: 2rem;
}

.filter-buttons {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.filter-button {
  padding: 0.5rem 1.5rem;
  background: white;
  color: #6b7280;
  border: 1px solid #e5e7eb;
  border-radius: 50px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.filter-button:hover:not(:disabled) {
  border-color: #d63384;
  color: #d63384;
}

.filter-button.active {
  background: #d63384;
  color: white;
  border-color: #d63384;
}

.filter-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.auth-notice {
  background: white;
  border: 2px solid #ffe6f2;
  border-radius: 12px;
  padding: 1rem;
}

.notice-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.notice-icon {
  flex-shrink: 0;
}

.notice-text {
  flex: 1;
}

.notice-text p {
  margin: 0;
  font-size: 0.875rem;
}

.notice-text p:first-child {
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.25rem;
}

.notice-text p:last-child {
  color: #6b7280;
}

.notice-action {
  padding: 0.5rem 1.5rem;
  background: #d63384;
  color: white;
  border-radius: 8px;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.3s;
}

.notice-action:hover {
  background: #b02a6b;
}

/* Products Grid */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.product-card {
  background: white;
  border-radius: 16px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
  transition: all 0.3s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
}

.product-card.selected {
  border-color: #d63384;
  background: #fff0f5;
}

.product-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-badges {
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: flex-end;
}

.price-badge {
  background: white;
  color: #d63384;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 700;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.popular-badge {
  background: #ffd700;
  color: #856404;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
}

.quantity-indicator {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  right: 1rem;
  background: rgba(214, 51, 132, 0.9);
  color: white;
  padding: 0.5rem;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 500;
  text-align: center;
}

.product-content {
  padding: 1.5rem;
}

.product-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.75rem;
}

.product-header h3 {
  font-size: 1.125rem;
  color: #1a1a1a;
  margin: 0;
}

.product-category {
  font-size: 0.75rem;
  color: #d63384;
  background: #ffe6f2;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-weight: 500;
}

.product-description {
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.5;
  margin-bottom: 1.5rem;
}

.product-actions {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}

.action-button {
  flex: 1;
  padding: 0.75rem;
  background: #d63384;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s;
}

.action-button:hover:not(.disabled) {
  background: #b02a6b;
}

.action-button.disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #f8f9fa;
  padding: 0.5rem;
  border-radius: 8px;
}

.control-button {
  width: 32px;
  height: 32px;
  border: 1px solid #e5e7eb;
  background: white;
  color: #6b7280;
  border-radius: 6px;
  font-size: 1.25rem;
  cursor: pointer;
  transition: all 0.2s;
}

.control-button:hover:not(:disabled) {
  border-color: #d63384;
  color: #d63384;
}

.control-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.control-button.plus {
  color: #d63384;
  border-color: #d63384;
}

.control-button.plus:hover {
  background: #d63384;
  color: white;
}

.control-count {
  min-width: 32px;
  text-align: center;
  font-weight: 600;
  color: #1a1a1a;
  font-size: 0.875rem;
}

/* Info Section */
.info-section {
  padding: 4rem 2rem;
  background: white;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

@media (max-width: 768px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
}

.info-card {
  text-align: center;
  padding: 2rem;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  transition: all 0.3s;
}

.info-card:hover {
  border-color: #d63384;
  box-shadow: 0 8px 24px rgba(214, 51, 132, 0.1);
}

.info-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.info-card h3 {
  font-size: 1.25rem;
  color: #1a1a1a;
  margin-bottom: 0.75rem;
}

.info-card p {
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.5;
  margin: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .menu-hero {
    padding: 3rem 1rem;
  }
  
  .hero-content h1 {
    font-size: 2rem;
  }
  
  .communication-section,
  .catalog-section,
  .info-section {
    padding: 3rem 1rem;
  }
  
  .log-stats {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>