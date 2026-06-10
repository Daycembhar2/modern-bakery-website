import { ref, computed } from "vue"
import { defineStore } from "pinia"

export const useUserStore = defineStore("user", () => {
  const isConnected = ref(false)
  const userInfo = ref(null)
  const allUsers = ref([]) // Stocker tous les utilisateurs

  // Charger les utilisateurs depuis localStorage
  function loadUsers() {
    try {
      const saved = localStorage.getItem('patisserie_users')
      if (saved) {
        allUsers.value = JSON.parse(saved)
      }
    } catch (error) {
      console.error('Erreur lors du chargement des utilisateurs:', error)
      allUsers.value = []
    }
  }

  // Enregistrer les utilisateurs dans localStorage
  function saveUsers() {
    try {
      localStorage.setItem('patisserie_users', JSON.stringify(allUsers.value))
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des utilisateurs:', error)
    }
  }

  // Inscrire un nouvel utilisateur
  function signup(userData) {
    // Vérifier si l'email existe déjà
    if (allUsers.value.some(user => user.email === userData.email)) {
      return {
        success: false,
        message: 'Cette adresse email est déjà utilisée'
      }
    }

    // Créer le nouvel utilisateur
    const newUser = {
      id: Date.now(),
      ...userData,
      createdAt: new Date().toISOString(),
      isActive: true,
      orders: []
    }

    // Ajouter à la liste
    allUsers.value.push(newUser)
    saveUsers()

    return {
      success: true,
      message: 'Compte créé avec succès',
      user: newUser
    }
  }

  // Connexion
  function login(email, password) {
    loadUsers() // Charger les utilisateurs
    
    const user = allUsers.value.find(u => 
      u.email === email && u.password === password && u.isActive
    )

    if (user) {
      isConnected.value = true
      userInfo.value = {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        preferences: user.preferences || [],
        newsletter: user.newsletter || false,
        joinedAt: user.createdAt
      }
      
      // Sauvegarder la session
      localStorage.setItem('current_user', JSON.stringify(userInfo.value))
      
      return {
        success: true,
        message: 'Connexion réussie'
      }
    }

    return {
      success: false,
      message: 'Email ou mot de passe incorrect'
    }
  }

  // Déconnexion
  function logout() {
    isConnected.value = false
    userInfo.value = null
    localStorage.removeItem('current_user')
  }

  // Vérifier la session au démarrage
  function checkSession() {
    try {
      const saved = localStorage.getItem('current_user')
      if (saved) {
        const user = JSON.parse(saved)
        isConnected.value = true
        userInfo.value = user
      }
    } catch (error) {
      console.error('Erreur lors de la vérification de la session:', error)
    }
  }

  // Computed properties
  const statusMessage = computed(() => {
    return isConnected.value ? 
      `Bienvenue, ${userInfo.value?.firstName || 'cher client'} !` : 
      "Veuillez vous connecter."
  })

  const fullName = computed(() => {
    return userInfo.value?.fullName || ''
  })

  // Initialiser
  loadUsers()
  checkSession()
// Dans votre store user.js
function logout() {
  isConnected.value = false
  userInfo.value = null
  
  // IMPORTANT : Supprimer la session
  localStorage.removeItem('current_user')
  
  // Optionnel : effacer d'autres données de session
  // localStorage.removeItem('cart')
  // localStorage.removeItem('preferences')
  
  console.log('Déconnexion réussie')
  
  return {
    success: true,
    message: 'Déconnexion réussie'
  }
}
  return { 
    isConnected, 
    userInfo,
    allUsers,
    statusMessage,
    fullName,
    signup,
    login,
    logout,
    checkSession,
    loadUsers,
    saveUsers
  }
})