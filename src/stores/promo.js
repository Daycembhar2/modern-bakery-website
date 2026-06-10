import { ref, computed } from "vue"
import { defineStore } from "pinia"

export const usePromoStore = defineStore("promo", () => {
  const activePromo = ref(null)
  const usedPromos = ref([])
  const availablePromos = ref([
    { code: 'GOURMAND10', discount: 10, minPurchase: 30, description: '-10% sur toute commande' },
    { code: 'DOUCEUR25', discount: 25, minPurchase: 50, description: '-25% pour les gourmands' },
    { code: 'PATTISSIER15', discount: 15, minPurchase: 0, description: '-15% sur les gâteaux' },
    { code: 'LIVRAISON0', discount: 0, minPurchase: 40, deliveryFree: true, description: 'Livraison gratuite' }
  ])

  // Action pour appliquer un code promo
  function applyPromoCode(code) {
    const promo = availablePromos.value.find(p => 
      p.code.toLowerCase() === code.trim().toLowerCase() &&
      !usedPromos.value.includes(p.code)
    )

    if (!promo) {
      return {
        success: false,
        message: 'Code promo invalide ou déjà utilisé'
      }
    }

    activePromo.value = promo
    usedPromos.value.push(promo.code)
    
    return {
      success: true,
      message: `Promotion "${promo.description}" appliquée!`
    }
  }

  // Action pour retirer la promotion
  function removePromo() {
    activePromo.value = null
  }

  // Action pour réinitialiser les promotions
  function resetPromos() {
    activePromo.value = null
    usedPromos.value = []
  }

  // Computed: La promotion est-elle valide?
  const isValidPromo = computed(() => {
    if (!activePromo.value) return false
    return true
  })

  // Computed: Description de la promotion active
  const promoDescription = computed(() => {
    return activePromo.value?.description || 'Aucune promotion'
  })

  // Computed: Pourcentage de réduction
  const discountPercentage = computed(() => {
    return activePromo.value?.discount || 0
  })

  // Computed: Livraison gratuite?
  const freeDelivery = computed(() => {
    return activePromo.value?.deliveryFree || false
  })

  return {
    activePromo,
    usedPromos,
    availablePromos,
    applyPromoCode,
    removePromo,
    resetPromos,
    isValidPromo,
    promoDescription,
    discountPercentage,
    freeDelivery
  }
})