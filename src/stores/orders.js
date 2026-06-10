import { ref, computed } from "vue"
import { defineStore } from "pinia"

export const useOrdersStore = defineStore("orders", () => {
  const orders = ref([])

  // Ajouter une commande
  function addOrder(order) {
    // S'assurer que la commande a un ID unique
    const orderWithId = {
      ...order,
      id: Date.now() + Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      status: 'confirmée'
    }
    
    orders.value.unshift(orderWithId) // Ajouter au début pour les plus récentes d'abord
    console.log('📦 Commande ajoutée au store:', orderWithId)
    
    // Sauvegarder dans localStorage pour la persistance
    saveToLocalStorage()
  }

  // Récupérer toutes les commandes
  function getAllOrders() {
    return orders.value
  }

  // Récupérer une commande par ID
  function getOrderById(id) {
    return orders.value.find(order => order.id === id)
  }

  // Supprimer une commande
  function removeOrder(id) {
    const index = orders.value.findIndex(order => order.id === id)
    if (index !== -1) {
      const removed = orders.value.splice(index, 1)
      console.log('🗑️ Commande supprimée:', removed[0])
      saveToLocalStorage()
    }
  }

  // Effacer toutes les commandes
  function clearAllOrders() {
    orders.value = []
    saveToLocalStorage()
    console.log('🧹 Toutes les commandes ont été effacées')
  }

  // Sauvegarder dans localStorage
  function saveToLocalStorage() {
    try {
      localStorage.setItem('patisserie_orders', JSON.stringify(orders.value))
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error)
    }
  }

  // Charger depuis localStorage
  function loadFromLocalStorage() {
    try {
      const saved = localStorage.getItem('patisserie_orders')
      if (saved) {
        orders.value = JSON.parse(saved)
        console.log('📂 Commandes chargées depuis localStorage:', orders.value.length)
      }
    } catch (error) {
      console.error('Erreur lors du chargement:', error)
    }
  }

  // Calculer le nombre total de commandes
  const totalOrders = computed(() => {
    return orders.value.length
  })

  // Calculer le montant total des commandes
  const totalAmount = computed(() => {
    return orders.value.reduce((sum, order) => sum + (order.total || 0), 0)
  })

  // Récupérer les commandes récentes (5 dernières)
  const recentOrders = computed(() => {
    return orders.value.slice(0, 5)
  })

  // Récupérer les commandes par client (email)
  const getOrdersByEmail = (email) => {
    return orders.value.filter(order => order.email === email)
  }

  // Calculer les statistiques
  const statistics = computed(() => {
    const allOrders = orders.value
    
    if (allOrders.length === 0) {
      return {
        totalOrders: 0,
        totalAmount: 0,
        averageOrder: 0,
        mostPopularProduct: null,
        deliveryCount: 0,
        pickupCount: 0
      }
    }

    // Produit le plus populaire
    const productCounts = {}
    allOrders.forEach(order => {
      productCounts[order.produit] = (productCounts[order.produit] || 0) + order.quantite
    })
    
    const mostPopularProduct = Object.entries(productCounts)
      .sort((a, b) => b[1] - a[1])[0]

    // Compter les modes de livraison
    const deliveryCount = allOrders.filter(order => order.livraison).length
    const pickupCount = allOrders.length - deliveryCount

    return {
      totalOrders: allOrders.length,
      totalAmount: totalAmount.value,
      averageOrder: totalAmount.value / allOrders.length,
      mostPopularProduct: mostPopularProduct ? {
        name: mostPopularProduct[0],
        count: mostPopularProduct[1]
      } : null,
      deliveryCount,
      pickupCount,
      deliveryPercentage: (deliveryCount / allOrders.length * 100).toFixed(1)
    }
  })

  // Initialiser en chargeant depuis localStorage
  loadFromLocalStorage()

  return {
    orders,
    addOrder,
    getAllOrders,
    getOrderById,
    removeOrder,
    clearAllOrders,
    totalOrders,
    totalAmount,
    recentOrders,
    getOrdersByEmail,
    statistics,
    saveToLocalStorage,
    loadFromLocalStorage
  }
})