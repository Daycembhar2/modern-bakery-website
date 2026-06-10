<template>
  <router-link to="/cart" class="cart-icon-link">
    <div class="cart-icon-wrapper">
      <span class="cart-emoji">🛒</span>
      <span v-if="itemCount > 0" class="cart-count">{{ itemCount }}</span>
    </div>
    <span v-if="showTotal && total > 0" class="cart-total-mini">
      {{ total }} DT
    </span>
  </router-link>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'
import { computed } from 'vue'

const props = defineProps({
  showTotal: {
    type: Boolean,
    default: true
  }
})

const cartStore = useCartStore()

const itemCount = computed(() => cartStore.itemCount)
const total = computed(() => cartStore.total)
</script>

<style scoped>
.cart-icon-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: inherit;
}

.cart-icon-wrapper {
  position: relative;
  display: inline-block;
}

.cart-emoji {
  font-size: 1.8rem;
}

.cart-count {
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
}

.cart-total-mini {
  font-weight: bold;
  color: var(--color-primary);
  font-size: 0.9rem;
}
</style>