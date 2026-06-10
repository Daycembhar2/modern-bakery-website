<template>
  <div class="product-list">
    <div class="filters">
      <button 
        v-for="category in categories" 
        :key="category"
        class="filter-btn" 
        :class="{ active: activeFilter === category }"
        @click="setFilter(category)"
      >
        {{ category }}
      </button>
    </div>

    <div class="products-grid">
      <div v-for="item in filteredProducts" :key="item.id" class="product-card">
        <div class="image-wrapper">
          <img :src="item.image" :alt="item.nom" />
          <span class="price-tag">{{ item.prix }} DT</span>
        </div>
        
        <div class="card-content">
          <h3>{{ item.nom }}</h3>
          <p>{{ item.description }}</p>
          
          <div class="action-buttons">
            <button 
              class="btn-order primary" 
              @click="addProduct(item)"
            >
              Ajouter au panier
            </button>
            
            <div class="quick-quantity">
              <button @click="decreaseQuantity(item.id)" class="qty-btn">-</button>
              <span class="qty-display">{{ getProductQuantity(item.id) }}</span>
              <button @click="increaseQuantity(item.id)" class="qty-btn">+</button>
            </div>
          </div>
          
          <div class="product-total" v-if="getProductQuantity(item.id) > 0">
            <small>Total: {{ (getProductQuantity(item.id) * parseFloat(item.prix)) }} DT</small>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, defineProps, defineEmits } from 'vue'

const props = defineProps({
  products: {
    type: Array,
    required: true
  },
  quantities: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits([
  'add-product',
  'increase-quantity',
  'decrease-quantity'
])

const categories = ['Tout', 'Gâteaux', 'Tartes', 'Viennoiseries']
const activeFilter = ref('Tout')

const filteredProducts = computed(() => {
  if (activeFilter.value === 'Tout') return props.products
  
  const categoryMap = {
    'Gâteaux': ['Forêt Noire', 'Opéra'],
    'Tartes': ['Tarte Citron Meringuée'],
    'Viennoiseries': ['Éclair Caramel', 'Mille-feuille', 'Croissant aux Amandes']
  }
  
  return props.products.filter(product => 
    categoryMap[activeFilter.value]?.includes(product.nom)
  )
})

const setFilter = (category) => {
  activeFilter.value = category
}

const getProductQuantity = (productId) => {
  return props.quantities[productId] || 0
}

const addProduct = (product) => {
  emit('add-product', product)
}

const increaseQuantity = (productId) => {
  emit('increase-quantity', productId)
}

const decreaseQuantity = (productId) => {
  emit('decrease-quantity', productId)
}
</script>

<style scoped>
/* Les styles sont les mêmes que dans MenuView.vue */
.product-list {
  margin: 2rem 0;
}

.filters {
  margin-bottom: 2rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 0.8rem 2rem;
  border: 2px solid #d63384;
  background: transparent;
  color: #d63384;
  border-radius: 30px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-btn:hover, .filter-btn.active {
  background: #d63384;
  color: white;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

.product-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
}

.image-wrapper {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .image-wrapper img {
  transform: scale(1.05);
}

.price-tag {
  position: absolute;
  top: 15px;
  right: 15px;
  background: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: bold;
  color: #d63384;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.card-content {
  padding: 1.5rem;
}

.card-content h3 {
  margin: 0 0 0.5rem 0;
  color: #333;
  font-size: 1.3rem;
}

.card-content p {
  color: #666;
  margin-bottom: 1rem;
  font-size: 0.95rem;
  line-height: 1.5;
}

.action-buttons {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin: 1rem 0;
}

.btn-order.primary {
  flex: 1;
  padding: 0.8rem;
  background: #d63384;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-order.primary:hover {
  background: #b02a6b;
}

.quick-quantity {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #f8f9fa;
  padding: 0.5rem;
  border-radius: 8px;
}

.qty-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid #d63384;
  background: white;
  color: #d63384;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty-btn:hover {
  background: #d63384;
  color: white;
}

.qty-display {
  min-width: 30px;
  text-align: center;
  font-weight: bold;
}

.product-total {
  text-align: center;
  margin-top: 0.5rem;
  color: #28a745;
  font-weight: bold;
}
</style>