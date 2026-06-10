<template>
  <div class="client-features">
    <div class="features-container">
      
      <!-- 1. Communication entre frères : Personnalisation du gâteau -->
      <div class="customization-section">
        <h3>🎂 Personnalisez Votre Gâteau (Communication Frères)</h3>
        <div class="customization-grid">
          <!-- Frère A : Sélection des options -->
          <div class="options-selector">
            <h4>Choisissez vos options</h4>
            
            <div class="option-group">
              <label>Taille:</label>
              <div class="option-buttons">
                <button 
                  v-for="size in sizes" 
                  :key="size.value"
                  @click="selectSize(size)"
                  :class="{ 'selected': selectedSize === size.value }"
                  class="option-btn"
                >
                  {{ size.label }} ({{ size.price }} DT)
                </button>
              </div>
            </div>
            
            <div class="option-group">
              <label>Garniture:</label>
              <div class="option-buttons">
                <button 
                  v-for="topping in toppings" 
                  :key="topping.value"
                  @click="selectTopping(topping)"
                  :class="{ 'selected': selectedTopping === topping.value }"
                  class="option-btn"
                >
                  {{ topping.label }}
                </button>
              </div>
            </div>
            
            <div class="option-group">
              <label>Message personnalisé:</label>
              <input 
                v-model="customMessage" 
                placeholder="Ex: Joyeux Anniversaire Sarah!"
                class="message-input"
                @input="updateCustomization"
              />
            </div>
          </div>

          <!-- Frère B : Aperçu en temps réel -->
          <div class="preview-panel">
            <h4>Aperçu de votre création</h4>
            <div class="cake-preview">
              <div class="preview-visual">
                <div class="cake-size" :class="selectedSize"></div>
                <div class="cake-topping" :class="selectedTopping"></div>
                <div class="cake-message" v-if="customMessage">
                  "{{ customMessage }}"
                </div>
              </div>
              
              <div class="preview-details">
                <div class="detail-item">
                  <span>Taille:</span>
                  <span class="detail-value">{{ getSizeLabel(selectedSize) }}</span>
                </div>
                <div class="detail-item">
                  <span>Garniture:</span>
                  <span class="detail-value">{{ getToppingLabel(selectedTopping) }}</span>
                </div>
                <div class="detail-item">
                  <span>Message:</span>
                  <span class="detail-value message">{{ customMessage || 'Aucun' }}</span>
                </div>
                <div class="detail-item total">
                  <span>Total:</span>
                  <span class="detail-price">{{ totalPrice }} DT</span>
                </div>
              </div>
            </div>
            
            <div class="communication-hint">
              <small>Communication en temps réel entre les deux panneaux via Parent</small>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. Provide/Inject : Préférences client globales -->
      <div class="preferences-section">
        <h3>⚙️ Vos Préférences (Provide/Inject)</h3>
        <div class="preferences-editor">
          <div class="pref-item">
            <label>Niveau de douceur préféré:</label>
            <div class="sweetness-control">
              <button 
                v-for="level in sweetnessLevels" 
                :key="level.value"
                @click="updateSweetness(level.value)"
                :class="{ 'active': userPreferences.sweetness === level.value }"
                class="sweetness-btn"
              >
                {{ level.label }}
              </button>
            </div>
          </div>
          
          <div class="pref-item">
            <label>Allergies/Restrictions:</label>
            <div class="allergy-tags">
              <span 
                v-for="allergy in availableAllergies" 
                :key="allergy.value"
                @click="toggleAllergy(allergy.value)"
                :class="{ 'selected': userPreferences.allergies.includes(allergy.value) }"
                class="allergy-tag"
              >
                {{ allergy.label }}
              </span>
            </div>
          </div>
          
          <div class="pref-item">
            <label>Heure de retrait préférée:</label>
            <select 
              v-model="userPreferences.pickupTime" 
              @change="updatePreferences"
              class="pickup-select"
            >
              <option value="morning">Matin (9h-12h)</option>
              <option value="afternoon">Après-midi (14h-18h)</option>
              <option value="evening">Soir (18h-20h)</option>
            </select>
          </div>
        </div>
        
        <div class="preferences-summary">
          <h4>Vos préférences sont appliquées partout:</h4>
          <ul>
            <li>Dans le menu: <strong>{{ sweetnessLabel }}</strong></li>
            <li v-if="userPreferences.allergies.length > 0">
              Allergies: <strong>{{ allergiesLabel }}</strong>
            </li>
            <li>Retrait préféré: <strong>{{ pickupLabel }}</strong></li>
          </ul>
          <p class="inject-hint">
            <small>Ces préférences sont accessibles dans tous les composants via provide/inject</small>
          </p>
        </div>
      </div>

      <!-- 3. Store Global + Computed : Panier & Promotions -->
      <div class="cart-section">
        <h3>🛒 Votre Panier Intelligent (Store + Computed)</h3>
        
        <div class="cart-manager">
          <!-- Contrôle des promotions -->
          <div class="promo-control">
            <label>Code promotionnel:</label>
            <div class="promo-input-group">
              <input 
                v-model="promoCode" 
                placeholder="Ex: GOURMAND25"
                class="promo-input"
                @input="checkPromoCode"
              />
              <button @click="applyPromo" class="apply-btn">
                Appliquer
              </button>
            </div>
            <div v-if="promoMessage" class="promo-message" :class="promoMessage.type">
              {{ promoMessage.text }}
            </div>
          </div>
          
          <!-- Articles du panier -->
          <div class="cart-items">
            <div v-for="(item, index) in cartItems" :key="index" class="cart-item">
              <div class="item-info">
                <span class="item-name">{{ item.name }}</span>
                <span class="item-price">{{ item.price }} DT</span>
              </div>
              <div class="item-controls">
                <button @click="decreaseQuantity(index)" class="qty-btn">-</button>
                <span class="item-qty">{{ item.quantity }}</span>
                <button @click="increaseQuantity(index)" class="qty-btn">+</button>
                <button @click="removeItem(index)" class="remove-btn">×</button>
              </div>
            </div>
          </div>
          
          <!-- Calculs computed -->
          <div class="cart-summary">
            <div class="summary-item">
              <span>Sous-total:</span>
              <span>{{ subtotal }} DT</span>
            </div>
            <div class="summary-item" v-if="discountAmount > 0">
              <span>Réduction:</span>
              <span class="discount">-{{ discountAmount }} DT</span>
            </div>
            <div class="summary-item" v-if="deliveryCost > 0">
              <span>Livraison:</span>
              <span>{{ deliveryCost }} DT</span>
            </div>
            <div class="summary-item total">
              <span>Total à payer:</span>
              <span class="total-price">{{ total }} DT</span>
            </div>
            
            <!-- Alertes watch() -->
            <div v-if="cartAlert" class="cart-alert" :class="cartAlert.type">
              {{ cartAlert.message }}
            </div>
          </div>
        </div>
        
        <div class="store-hint">
          <small>Le panier est géré par un store Pinia global et synchronisé partout</small>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, inject, onMounted } from 'vue'
import { useCartStore } from '@/stores/cart'
import { usePromoStore } from '@/stores/promo'

// Émettre les événements vers le parent
const emit = defineEmits(['update-customization', 'update-preferences'])

// Options de personnalisation
const sizes = ref([
  { value: 'small', label: 'Petit (6 parts)', price: 25 },
  { value: 'medium', label: 'Moyen (12 parts)', price: 45 },
  { value: 'large', label: 'Grand (24 parts)', price: 80 }
])

const toppings = ref([
  { value: 'chocolate', label: 'Chocolat' },
  { value: 'strawberry', label: 'Fraise' },
  { value: 'vanilla', label: 'Vanille' },
  { value: 'caramel', label: 'Caramel' }
])

// Références pour la personnalisation
const selectedSize = ref('medium')
const selectedTopping = ref('chocolate')
const customMessage = ref('')

// Provide/Inject pour les préférences
const userPreferences = inject('userPreferences', ref({
  sweetness: 'normal',
  allergies: [],
  pickupTime: 'afternoon'
}))

// Store global
const cartStore = useCartStore()
const promoStore = usePromoStore()

// Données locales
const promoCode = ref('')
const promoMessage = ref(null)
const cartAlert = ref(null)

// Options disponibles
const sweetnessLevels = ref([
  { value: 'light', label: 'Peu sucré' },
  { value: 'normal', label: 'Normal' },
  { value: 'extra', label: 'Très sucré' }
])

const availableAllergies = ref([
  { value: 'gluten', label: 'Sans gluten' },
  { value: 'lactose', label: 'Sans lactose' },
  { value: 'nuts', label: 'Sans noix' },
  { value: 'eggs', label: 'Sans œufs' }
])

// Computed properties pour la personnalisation
const totalPrice = computed(() => {
  const size = sizes.value.find(s => s.value === selectedSize.value)
  return size ? size.price : 0
})

const getSizeLabel = (size) => {
  const found = sizes.value.find(s => s.value === size)
  return found ? found.label : 'Moyen'
}

const getToppingLabel = (topping) => {
  const found = toppings.value.find(t => t.value === topping)
  return found ? found.label : 'Chocolat'
}

// Computed properties pour les préférences
const sweetnessLabel = computed(() => {
  const level = sweetnessLevels.value.find(l => l.value === userPreferences.value.sweetness)
  return level ? level.label : 'Normal'
})

const allergiesLabel = computed(() => {
  return userPreferences.value.allergies
    .map(a => availableAllergies.value.find(al => al.value === a)?.label)
    .join(', ')
})

const pickupLabel = computed(() => {
  const times = {
    morning: 'Matin (9h-12h)',
    afternoon: 'Après-midi (14h-18h)',
    evening: 'Soir (18h-20h)'
  }
  return times[userPreferences.value.pickupTime] || 'Après-midi'
})

// Computed properties pour le panier
const cartItems = computed(() => cartStore.items)
const subtotal = computed(() => cartStore.subtotal)
const discountAmount = computed(() => cartStore.discountAmount)
const deliveryCost = computed(() => cartStore.deliveryCost)
const total = computed(() => cartStore.total)

// Méthodes pour la personnalisation
const selectSize = (size) => {
  selectedSize.value = size.value
  updateCustomization()
}

const selectTopping = (topping) => {
  selectedTopping.value = topping.value
  updateCustomization()
}

const updateCustomization = () => {
  emit('update-customization', {
    size: selectedSize.value,
    topping: selectedTopping.value,
    message: customMessage.value,
    price: totalPrice.value
  })
}

// Méthodes pour les préférences
const updateSweetness = (level) => {
  userPreferences.value.sweetness = level
  emit('update-preferences', userPreferences.value)
}

const toggleAllergy = (allergy) => {
  const index = userPreferences.value.allergies.indexOf(allergy)
  if (index > -1) {
    userPreferences.value.allergies.splice(index, 1)
  } else {
    userPreferences.value.allergies.push(allergy)
  }
  emit('update-preferences', userPreferences.value)
}

const updatePreferences = () => {
  emit('update-preferences', userPreferences.value)
}

// Méthodes pour le panier
const increaseQuantity = (index) => {
  cartStore.updateQuantity(index, cartItems.value[index].quantity + 1)
}

const decreaseQuantity = (index) => {
  if (cartItems.value[index].quantity > 1) {
    cartStore.updateQuantity(index, cartItems.value[index].quantity - 1)
  } else {
    cartStore.removeItem(index)
  }
}

const removeItem = (index) => {
  cartStore.removeItem(index)
}

const checkPromoCode = () => {
  promoMessage.value = null
}

const applyPromo = () => {
  if (promoCode.value.trim()) {
    const result = promoStore.applyPromoCode(promoCode.value)
    promoMessage.value = {
      text: result.message,
      type: result.success ? 'success' : 'error'
    }
    
    if (!result.success) {
      setTimeout(() => {
        promoMessage.value = null
      }, 3000)
    }
  }
}

// Watch() pour surveiller le panier
watch(
  () => cartStore.total,
  (newTotal, oldTotal) => {
    if (newTotal > oldTotal) {
      cartAlert.value = {
        message: `Votre total a augmenté à ${newTotal} DT`,
        type: 'info'
      }
    } else if (newTotal < oldTotal) {
      cartAlert.value = {
        message: `Économie réalisée! Nouveau total: ${newTotal} DT`,
        type: 'success'
      }
    }
    
    setTimeout(() => {
      cartAlert.value = null
    }, 3000)
  }
)

// Watch() pour les promotions
watch(
  () => promoStore.activePromo,
  (newPromo) => {
    if (newPromo) {
      cartAlert.value = {
        message: `🎉 Promotion activée: ${newPromo.code} - ${newPromo.discount}% de réduction!`,
        type: 'promo'
      }
    }
  }
)

// Initialisation
onMounted(() => {
  // Ajouter quelques items au panier pour la démo
  if (cartStore.items.length === 0) {
    cartStore.addItem({ name: 'Forêt Noire', price: 45, quantity: 1 })
    cartStore.addItem({ name: 'Éclair Caramel', price: 5, quantity: 2 })
  }
})
</script>

<style scoped>
.client-features {
  margin: 3rem 0;
}

.features-container {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: var(--shadow-card);
  border: 1px solid #ffe6f2;
}

.features-container h3 {
  color: var(--color-primary);
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #ffe6f2;
  font-size: 1.5rem;
}

/* Section Personnalisation */
.customization-section {
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 2px dashed #f0f0f0;
}

.customization-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

@media (max-width: 768px) {
  .customization-grid {
    grid-template-columns: 1fr;
  }
}

.options-selector, .preview-panel {
  padding: 1.5rem;
  background: #f9f9f9;
  border-radius: 15px;
  border: 1px solid #eee;
}

.options-selector h4, .preview-panel h4 {
  margin-top: 0;
  color: #555;
  font-size: 1.1rem;
}

.option-group {
  margin-bottom: 1.5rem;
}

.option-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #666;
}

.option-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.option-btn {
  padding: 0.8rem 1.2rem;
  border: 2px solid #ddd;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.option-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.option-btn.selected {
  background: var(--color-primary);
  color: white;
  border-color: var(--color-primary);
}

.message-input {
  width: 100%;
  padding: 0.8rem;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-family: inherit;
  transition: border-color 0.3s;
}

.message-input:focus {
  border-color: var(--color-primary);
  outline: none;
}

/* Aperçu du gâteau */
.cake-preview {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.preview-visual {
  background: #fff8f0;
  border-radius: 10px;
  padding: 2rem;
  text-align: center;
  border: 2px dashed #ffd6b3;
  min-height: 150px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.cake-size {
  width: 80px;
  height: 60px;
  background: #ffd6b3;
  border-radius: 50% 50% 10% 10%;
  margin-bottom: 10px;
}

.cake-size.small { width: 60px; }
.cake-size.medium { width: 80px; }
.cake-size.large { width: 100px; }

.cake-topping {
  width: 100px;
  height: 20px;
  border-radius: 10px;
}

.cake-topping.chocolate { background: #8B4513; }
.cake-topping.strawberry { background: #FF6B8B; }
.cake-topping.vanilla { background: #FFF8DC; }
.cake-topping.caramel { background: #D2691E; }

.cake-message {
  margin-top: 10px;
  padding: 0.5rem 1rem;
  background: white;
  border-radius: 20px;
  border: 1px solid var(--color-primary);
  font-style: italic;
  color: var(--color-primary);
  max-width: 80%;
}

.preview-details {
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  border: 1px solid #eee;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f0f0f0;
}

.detail-item:last-child {
  border-bottom: none;
}

.detail-item.total {
  font-weight: bold;
  font-size: 1.1rem;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 2px solid var(--color-primary);
}

.detail-value {
  font-weight: 500;
  color: #333;
}

.detail-value.message {
  color: var(--color-primary);
  font-style: italic;
  max-width: 50%;
  text-align: right;
  overflow: hidden;
  text-overflow: ellipsis;
}

.detail-price {
  color: var(--color-primary);
  font-size: 1.2rem;
}

.communication-hint {
  margin-top: 1rem;
  font-size: 0.8rem;
  color: #888;
  text-align: center;
  font-style: italic;
}

/* Section Préférences */
.preferences-section {
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 2px dashed #f0f0f0;
}

.preferences-editor {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.pref-item {
  padding: 1.5rem;
  background: #f0f8ff;
  border-radius: 10px;
  border: 1px solid #d0e6ff;
}

.pref-item label {
  display: block;
  margin-bottom: 1rem;
  font-weight: 600;
  color: #0066cc;
}

.sweetness-control {
  display: flex;
  gap: 0.5rem;
}

.sweetness-btn {
  flex: 1;
  padding: 0.8rem;
  border: 2px solid #cce0ff;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
  text-align: center;
}

.sweetness-btn:hover {
  border-color: #0066cc;
  color: #0066cc;
}

.sweetness-btn.active {
  background: #0066cc;
  color: white;
  border-color: #0066cc;
}

.allergy-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.allergy-tag {
  padding: 0.5rem 1rem;
  background: white;
  border: 2px solid #ffcccc;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s;
}

.allergy-tag:hover {
  border-color: #ff6666;
  color: #ff6666;
}

.allergy-tag.selected {
  background: #ff6666;
  color: white;
  border-color: #ff6666;
}

.pickup-select {
  width: 100%;
  padding: 0.8rem;
  border: 2px solid #d0e6ff;
  border-radius: 6px;
  background: white;
  font-family: inherit;
}

.preferences-summary {
  background: #e8f5e9;
  padding: 1.5rem;
  border-radius: 10px;
  border: 1px solid #c8e6c9;
}

.preferences-summary h4 {
  margin-top: 0;
  color: #2e7d32;
}

.preferences-summary ul {
  list-style: none;
  padding: 0;
  margin: 1rem 0;
}

.preferences-summary li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #c8e6c9;
}

.preferences-summary li:last-child {
  border-bottom: none;
}

.inject-hint {
  font-size: 0.8rem;
  color: #666;
  margin-top: 1rem;
  font-style: italic;
}

/* Section Panier */
.cart-section {
  padding-top: 1rem;
}

.cart-manager {
  max-width: 800px;
  margin: 0 auto;
}

.promo-control {
  margin-bottom: 2rem;
}

.promo-control label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #666;
}

.promo-input-group {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.promo-input {
  flex: 1;
  padding: 0.8rem;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-family: inherit;
}

.apply-btn {
  padding: 0.8rem 1.5rem;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s;
}

.apply-btn:hover {
  background: #b02a6b;
}

.promo-message {
  padding: 0.8rem;
  border-radius: 6px;
  font-size: 0.9rem;
  margin-top: 0.5rem;
}

.promo-message.success {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.promo-message.error {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

/* Items du panier */
.cart-items {
  margin-bottom: 2rem;
  max-height: 300px;
  overflow-y: auto;
  padding-right: 10px;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #f0f0f0;
  background: white;
  border-radius: 8px;
  margin-bottom: 0.5rem;
}

.cart-item:last-child {
  margin-bottom: 0;
}

.item-info {
  display: flex;
  flex-direction: column;
}

.item-name {
  font-weight: 600;
  color: #333;
}

.item-price {
  color: var(--color-primary);
  font-weight: bold;
}

.item-controls {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.qty-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid var(--color-primary);
  background: white;
  color: var(--color-primary);
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.remove-btn {
  background: #ff6b6b;
  color: white;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-qty {
  min-width: 30px;
  text-align: center;
  font-weight: bold;
}

/* Résumé du panier */
.cart-summary {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 10px;
  border: 1px solid #e9ecef;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  padding: 0.8rem 0;
  border-bottom: 1px solid #e9ecef;
}

.summary-item:last-child {
  border-bottom: none;
}

.summary-item.total {
  font-size: 1.2rem;
  font-weight: bold;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 2px solid var(--color-primary);
}

.total-price {
  color: var(--color-primary);
  font-size: 1.3rem;
}

.discount {
  color: #28a745;
  font-weight: bold;
}

/* Alertes */
.cart-alert {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
  animation: slideIn 0.3s ease;
}

.cart-alert.info {
  background: #cce5ff;
  color: #004085;
  border: 1px solid #b8daff;
}

.cart-alert.success {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.cart-alert.promo {
  background: #fff3cd;
  color: #856404;
  border: 1px solid #ffeaa7;
  animation: pulse 2s infinite;
}

.store-hint {
  margin-top: 1rem;
  text-align: center;
  font-size: 0.8rem;
  color: #888;
  font-style: italic;
}

/* Animations */
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
}
</style>