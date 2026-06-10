<template>
  <div class="cart-view container">
    <div class="cart-header">
      <h1>🛒 Votre Panier Gourmand</h1>
      <p class="cart-subtitle">Révisez vos délices avant de finaliser la commande</p>
    </div>

    <!-- Panier vide -->
    <div v-if="cartStore.isEmpty" class="empty-cart-message">
      <div class="empty-icon">📭</div>
      <h2>Votre panier est vide</h2>
      <p>Ajoutez des délicieuses pâtisseries depuis notre menu !</p>
      <router-link to="/menu" class="btn-browse-menu">
        Parcourir le Menu
      </router-link>
    </div>

    <!-- Panier avec articles -->
    <div v-else class="cart-content">
      <div class="cart-items-section">
        <h3>Vos Articles ({{ cartStore.itemCount }})</h3>
        
        <div class="cart-items">
          <div v-for="(item, index) in cartStore.items" :key="index" class="cart-item">
            <div class="item-details">
              <h4>{{ item.name }}</h4>
              <div class="item-price-unit">{{ item.price }} DT</div>
            </div>
            
            <div class="item-controls">
              <div class="quantity-control">
                <button @click="decreaseQuantity(index)" class="qty-btn">-</button>
                <span class="qty-display">{{ item.quantity }}</span>
                <button @click="increaseQuantity(index)" class="qty-btn">+</button>
              </div>
              
              <div class="item-total">
                {{ (item.price * item.quantity).toFixed(2) }} DT
              </div>
              
              <button @click="removeFromCart(index)" class="remove-btn">
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Résumé de commande -->
      <div class="order-summary">
        <h3>Récapitulatif</h3>
        
        <div class="summary-details">
          <div class="summary-row">
            <span>Sous-total</span>
            <span>{{ cartStore.subtotal.toFixed(2) }} DT</span>
          </div>
          
          <div class="summary-row" v-if="cartStore.discountAmount > 0">
            <span>Réduction</span>
            <span class="discount">-{{ cartStore.discountAmount.toFixed(2) }} DT</span>
          </div>
          
          <div class="summary-row">
            <span>Livraison</span>
            <span>{{ cartStore.deliveryCost }} DT</span>
          </div>
          
          <div class="summary-row total">
            <span>Total</span>
            <span class="total-amount">{{ cartStore.total.toFixed(2) }} DT</span>
          </div>
        </div>
        
        <button @click="proceedToCheckout" class="btn-checkout">
          Passer la commande ({{ cartStore.total.toFixed(2) }} DT)
        </button>
      </div>
    </div>

    <!-- Boutons d'action -->
    <div class="cart-actions">
      <router-link to="/menu" class="btn-continue">
        ← Continuer mes achats
      </router-link>
      
      <button 
        v-if="!cartStore.isEmpty"
        @click="clearCart" 
        class="btn-clear"
      >
        Vider le panier
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const increaseQuantity = (index) => {
  const item = cartStore.items[index]
  cartStore.updateQuantity(index, item.quantity + 1)
}

const decreaseQuantity = (index) => {
  const item = cartStore.items[index]
  if (item.quantity > 1) {
    cartStore.updateQuantity(index, item.quantity - 1)
  } else {
    cartStore.removeItem(index)
  }
}

const removeFromCart = (index) => {
  cartStore.removeItem(index)
}

const clearCart = () => {
  if (confirm('Êtes-vous sûr de vouloir vider votre panier ?')) {
    cartStore.clearCart()
  }
}

const proceedToCheckout = () => {
  if (!cartStore.isEmpty) {
    alert(`Commande confirmée pour ${cartStore.total.toFixed(2)} DT!\n\nMerci pour votre commande!`)
    cartStore.clearCart()
    router.push('/')
  }
}
</script>

<style scoped>
.cart-view {
  padding: 2rem 1rem 4rem;
  min-height: 70vh;
}

.cart-header {
  text-align: center;
  margin-bottom: 3rem;
  padding: 2rem;
  background: linear-gradient(135deg, #fff0f5, white);
  border-radius: 20px;
  border: 2px solid #ffe6f2;
}

.cart-header h1 {
  color: var(--color-primary);
  margin-bottom: 0.5rem;
}

.cart-subtitle {
  color: #d63384;
  font-size: 1.1rem;
  margin: 0;
}

.empty-cart-message {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 20px;
  border: 2px dashed #ffe6f2;
  margin-bottom: 3rem;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
  opacity: 0.5;
}

.empty-cart-message h2 {
  color: var(--color-primary);
  margin-bottom: 1rem;
}

.empty-cart-message p {
  color: #666;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.btn-browse-menu {
  display: inline-block;
  padding: 1rem 2.5rem;
  background: var(--color-primary);
  color: white;
  border-radius: 10px;
  text-decoration: none;
  font-weight: bold;
  transition: all 0.3s ease;
}

.btn-browse-menu:hover {
  background: #b02a6b;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(214, 51, 132, 0.3);
}

.cart-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  margin-bottom: 3rem;
}

@media (max-width: 768px) {
  .cart-content {
    grid-template-columns: 1fr;
  }
}

.cart-items-section {
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.cart-items-section h3 {
  margin-top: 0;
  color: var(--color-primary);
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #ffe6f2;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: #f9f9f9;
  border-radius: 12px;
  border: 1px solid #eee;
}

.item-details h4 {
  margin: 0 0 0.5rem 0;
  color: #333;
  font-size: 1.1rem;
}

.item-price-unit {
  font-weight: bold;
  color: var(--color-primary);
}

.item-controls {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: white;
  padding: 0.5rem;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.qty-btn {
  width: 30px;
  height: 30px;
  border: 1px solid var(--color-primary);
  background: white;
  color: var(--color-primary);
  border-radius: 50%;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty-btn:hover {
  background: var(--color-primary);
  color: white;
}

.qty-display {
  min-width: 30px;
  text-align: center;
  font-weight: bold;
  color: #333;
}

.item-total {
  font-size: 1.2rem;
  font-weight: bold;
  color: var(--color-primary);
  min-width: 80px;
  text-align: right;
}

.remove-btn {
  padding: 0.5rem 1rem;
  background: #ff6b6b;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: background 0.3s;
}

.remove-btn:hover {
  background: #ff5252;
}

.order-summary {
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  height: fit-content;
  border: 2px solid #ffe6f2;
}

.order-summary h3 {
  margin-top: 0;
  color: var(--color-primary);
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #ffe6f2;
}

.summary-details {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid #eee;
  color: #666;
}

.summary-row .discount {
  color: #28a745;
}

.summary-row.total {
  border-top: 2px solid var(--color-primary);
  border-bottom: none;
  font-weight: bold;
  font-size: 1.2rem;
  color: #333;
  margin-top: 0.5rem;
  padding-top: 1rem;
}

.total-amount {
  color: var(--color-primary);
  font-size: 1.3rem;
}

.btn-checkout {
  width: 100%;
  padding: 1.2rem;
  background: linear-gradient(135deg, var(--color-primary), #ff8e53);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: bold;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-checkout:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(214, 51, 132, 0.4);
}

.cart-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 2px solid #f0f0f0;
}

.btn-continue {
  padding: 1rem 2rem;
  background: white;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
  border-radius: 10px;
  text-decoration: none;
  font-weight: bold;
  transition: all 0.3s ease;
}

.btn-continue:hover {
  background: var(--color-primary);
  color: white;
}

.btn-clear {
  padding: 1rem 2rem;
  background: #ff6b6b;
  color: white;
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-clear:hover {
  background: #ff5252;
  transform: translateY(-2px);
}
</style>