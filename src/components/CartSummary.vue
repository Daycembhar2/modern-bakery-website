<template>
  <div class="cart-summary">
    <h3>📋 Votre Panier</h3>
    
    <div class="summary-content">
      <div v-if="selectedItems.length === 0" class="empty-cart">
        <p>🛒 Votre panier est vide</p>
        <small>Sélectionnez des produits pour commencer votre commande</small>
      </div>
      
      <div v-else>
        <div class="summary-items">
          <div class="summary-item" v-for="item in selectedItems" :key="item.id">
            <div class="item-info">
              <span class="item-name">{{ item.nom }}</span>
              <div class="item-controls">
                <button @click="decreaseQuantity(item.id)" class="item-qty-btn">-</button>
                <span class="item-quantity">{{ item.quantity }}</span>
                <button @click="increaseQuantity(item.id)" class="item-qty-btn">+</button>
              </div>
            </div>
            <span class="item-total">{{ (item.quantity * parseFloat(item.prix)) }} DT</span>
          </div>
        </div>
        
        <div class="summary-total">
          <span>Sous-total:</span>
          <span class="total-sum">{{ selectionTotal }} DT</span>
        </div>
        
        <!-- Options de paiement -->
        <div class="payment-options">
          <h4>Options de paiement:</h4>
          <div class="options">
            <label class="payment-option">
              <input 
                type="radio" 
                v-model="paymentMethod" 
                value="on-site" 
              >
              <span class="option-content">
                <strong>Sur place</strong>
                <small>Retrait en boutique</small>
              </span>
            </label>
            
            <label class="payment-option">
              <input 
                type="radio" 
                v-model="paymentMethod" 
                value="delivery" 
              >
              <span class="option-content">
                <strong>Avec livraison</strong>
                <small>+{{ deliveryCost }} DT de frais</small>
              </span>
            </label>
          </div>
        </div>
        
        <!-- Total final avec frais de livraison -->
        <div class="final-total">
          <span>Total à payer:</span>
          <span class="final-amount">{{ finalTotal }} DT</span>
        </div>
        
        <!-- Bouton de confirmation -->
        <button 
          class="btn-confirm" 
          @click="confirmOrder"
        >
          Confirmer la commande ({{ finalTotal }} DT)
        </button>
      </div>
    </div>
    
    <!-- Log de communication -->
    <div class="communication-log">
      <h4>Communication entre frères:</h4>
      <ul>
        <li>🔄 Produits dans le panier: <strong>{{ selectedItems.length }}</strong></li>
        <li>📞 Quantités mises à jour: <strong>{{ updateCount }}</strong> fois</li>
        <li>✅ Dernière action: <strong>{{ lastAction }}</strong></li>
        <li>💰 Mode de paiement: <strong>{{ paymentMethodLabel }}</strong></li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, defineProps, defineEmits } from 'vue'

const props = defineProps({
  selectedItems: {
    type: Array,
    default: () => []
  },
  selectionTotal: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits([
  'increase-quantity',
  'decrease-quantity',
  'confirm-order',
  'payment-method-change'
])

// Données locales
const paymentMethod = ref('on-site')
const deliveryCost = ref(7)
const updateCount = ref(0)
const lastAction = ref('Aucune action')

// Computed properties
const finalTotal = computed(() => {
  const base = props.selectionTotal
  return paymentMethod.value === 'delivery' ? base + deliveryCost.value : base
})

const paymentMethodLabel = computed(() => {
  return paymentMethod.value === 'on-site' ? 'Sur place' : 'Avec livraison'
})

// Méthodes
const increaseQuantity = (productId) => {
  emit('increase-quantity', productId)
  updateCount.value++
  lastAction.value = `Quantité augmentée produit ${productId}`
}

const decreaseQuantity = (productId) => {
  emit('decrease-quantity', productId)
  updateCount.value++
  lastAction.value = `Quantité diminuée produit ${productId}`
}

const confirmOrder = () => {
  if (props.selectedItems.length === 0) {
    alert('Veuillez d\'abord ajouter des articles à votre panier')
    return
  }
  
  emit('confirm-order', {
    items: props.selectedItems,
    paymentMethod: paymentMethod.value,
    deliveryCost: paymentMethod.value === 'delivery' ? deliveryCost.value : 0,
    total: finalTotal.value
  })
}

// Watchers
watch(paymentMethod, (newMethod) => {
  emit('payment-method-change', newMethod)
  lastAction.value = `Mode de paiement changé: ${paymentMethodLabel.value}`
})

watch(() => props.selectedItems, () => {
  lastAction.value = 'Panier mis à jour'
}, { deep: true })
</script>

<style scoped>
.cart-summary {
  background: linear-gradient(135deg, #495057, #6c757d);
  color: white;
  border-radius: 15px;
  padding: 2rem;
  margin-top: 3rem;
}

.cart-summary h3 {
  margin-top: 0;
  text-align: center;
  margin-bottom: 1.5rem;
  color: white;
}

.summary-content {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  backdrop-filter: blur(10px);
}

.empty-cart {
  text-align: center;
  padding: 2rem;
  color: rgba(255, 255, 255, 0.8);
}

.empty-cart p {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
}

.summary-items {
  max-height: 300px;
  overflow-y: auto;
  padding-right: 10px;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.summary-item:last-child {
  border-bottom: none;
}

.item-info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.item-name {
  font-weight: 600;
}

.item-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.item-qty-btn {
  width: 25px;
  height: 25px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.5);
  background: transparent;
  color: white;
  cursor: pointer;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-qty-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.item-quantity {
  min-width: 20px;
  text-align: center;
  font-weight: bold;
}

.item-total {
  font-weight: bold;
  color: #ffd6e8;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  padding: 1rem 0;
  margin-top: 1rem;
  border-top: 2px solid rgba(255, 255, 255, 0.3);
  font-weight: bold;
}

.total-sum {
  color: #ffd6e8;
  font-size: 1.2rem;
}

.payment-options {
  margin: 1.5rem 0;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}

.payment-options h4 {
  margin-top: 0;
  color: white;
  margin-bottom: 1rem;
}

.options {
  display: flex;
  gap: 1rem;
}

.payment-option {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.payment-option:hover {
  background: rgba(255, 255, 255, 0.25);
}

.payment-option input[type="radio"] {
  width: 20px;
  height: 20px;
}

.option-content {
  display: flex;
  flex-direction: column;
}

.option-content strong {
  color: white;
  font-size: 1rem;
}

.option-content small {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.8rem;
}

.final-total {
  display: flex;
  justify-content: space-between;
  padding: 1rem 0;
  margin-top: 1rem;
  border-top: 2px solid #d63384;
  font-size: 1.3rem;
  font-weight: bold;
  color: white;
}

.final-amount {
  color: #ffd6e8;
  font-size: 1.5rem;
}

.btn-confirm {
  width: 100%;
  padding: 1rem;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
  margin-top: 1rem;
}

.btn-confirm:hover:not(:disabled) {
  background: #218838;
  transform: translateY(-2px);
}

.communication-log {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 10px;
  padding: 1.5rem;
  margin-top: 1.5rem;
}

.communication-log h4 {
  margin-top: 0;
  color: #ffd6e8;
  margin-bottom: 1rem;
}

.communication-log ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.communication-log li {
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 0.9rem;
}

.communication-log li:last-child {
  border-bottom: none;
}

.communication-log strong {
  color: #ffd6e8;
}
</style>