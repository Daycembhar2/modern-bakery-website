import { ref, computed } from "vue"
import { defineStore } from "pinia"

export const useCartStore = defineStore("cart", () => {
  const items = ref([])
  const deliveryCost = ref(5) 
  const discount = ref(0) 
  
  function saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(items.value))
  }

 
  function addItem(item) {
    const existing = items.value.find(i => i.name === item.name)
    if (existing) {
      existing.quantity += item.quantity || 1
    } else {
      items.value.push({ 
        ...item, 
        quantity: item.quantity || 1 
      })
    }
    saveToLocalStorage()
  }

 
  function updateQuantity(index, newQuantity) {
    if (newQuantity > 0) {
      items.value[index].quantity = newQuantity
    } else {
      items.value.splice(index, 1)
    }
    saveToLocalStorage()
  }

  function removeItem(index) {
    items.value.splice(index, 1)
    saveToLocalStorage()
  }

  function clearCart() {
    items.value = []
    localStorage.removeItem('cart')
  }


  function resetCart() {
    items.value = []
    localStorage.removeItem('cart')
  }

  function applyDiscount(percentage) {
    discount.value = percentage
  }

  const subtotal = computed(() => {
    return items.value.reduce((total, item) => {
      return total + (item.price * item.quantity)
    }, 0)
  })

  
  const discountAmount = computed(() => {
    return (subtotal.value * discount.value) / 100
  })

  const total = computed(() => {
    return subtotal.value - discountAmount.value + deliveryCost.value
  })

  const itemCount = computed(() => {
    return items.value.reduce((count, item) => count + item.quantity, 0)
  })

  const isEmpty = computed(() => {
    return items.value.length === 0
  })


  const freeDeliveryEligible = computed(() => {
    return subtotal.value >= 100
  })


  const adjustedDeliveryCost = computed(() => {
    return freeDeliveryEligible.value ? 0 : deliveryCost.value
  })

 

  return {
    items,
    deliveryCost,
    discount,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    resetCart, // Nouvelle fonction
    applyDiscount,
    subtotal,
    discountAmount,
    total,
    itemCount,
    isEmpty,
    freeDeliveryEligible,
    adjustedDeliveryCost,
    saveToLocalStorage
  }
})