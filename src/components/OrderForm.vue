<template>
  <section class="order-form-section">
    <!-- Header du Formulaire -->
    <div class="form-header">
      <div class="header-icon">📝</div>
      <h2>Commande Rapide</h2>
      <p class="header-subtitle">Commander depuis l'accueil - Données synchronisées avec le Menu</p>
      
      <!-- Indicateur de connexion -->
      <div class="connection-badge" :class="{ 'connected': userStore.isConnected }">
        <div class="badge-content">
          <div class="status-indicator">
            <span v-if="userStore.isConnected" class="dot connected"></span>
            <span v-else class="dot disconnected"></span>
          </div>
          <span class="status-text">
            {{ userStore.isConnected ? 'Connecté • Prêt à commander' : 'Non connecté' }}
          </span>
        </div>
        <router-link v-if="!userStore.isConnected" to="/login" class="login-action">
          Se connecter
        </router-link>
      </div>
    </div>

    <!-- Avertissement si non connecté -->
    <div v-if="!userStore.isConnected" class="auth-alert">
      <div class="alert-content">
        <svg class="alert-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2C9.23858 2 7 4.23858 7 7V10H6C4.89543 10 4 10.8954 4 12V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V12C20 10.8954 19.1046 10 18 10H17V7C17 4.23858 14.7614 2 12 2ZM15 10H9V7C9 5.34315 10.3431 4 12 4C13.6569 4 15 5.34315 15 7V10Z" fill="#D63384"/>
        </svg>
        <div class="alert-message">
          <h4>Connexion requise</h4>
          <p>Veuillez vous connecter pour pouvoir passer une commande.</p>
        </div>
        <router-link to="/login" class="alert-button">
          Se connecter
        </router-link>
      </div>
    </div>

    <!-- Indicateur de communication -->
    <div class="sync-indicator">
      <div class="indicator-content">
        <div class="indicator-icon">🔄</div>
        <div class="indicator-text">
          <p><strong>Synchronisation avec Menu</strong></p>
          <p>Les commandes passées ici apparaîtront dans la section "Historique des Commandes" du Menu</p>
        </div>
      </div>
    </div>

    <!-- Informations du formulaire -->
    <div class="form-info">
      <div class="info-card">
        <div class="info-icon">🏪</div>
        <div class="info-content">
          <h4>Boutique</h4>
          <p>{{ titre }}</p>
        </div>
      </div>
      <div class="info-card">
        <div class="info-icon">📦</div>
        <div class="info-content">
          <h4>Produits disponibles</h4>
          <p>{{ produits.length }} options</p>
        </div>
      </div>
    </div>

    <!-- Formulaire -->
    <form @submit.prevent="handleSubmit" class="order-form">
      <!-- Informations client -->
      <div class="form-section">
        <div class="section-header">
          <h3>👤 Vos coordonnées</h3>
          <p class="section-description">Renseignez vos informations personnelles</p>
        </div>
        
        <div class="form-grid">
          <div class="form-group">
            <label for="nom-client" class="form-label">
              <span class="label-text">Nom complet</span>
              <span class="label-required">*</span>
            </label>
            <div class="input-wrapper">
              <input 
                id="nom-client"
                v-model="commandeLocale.nom" 
                type="text" 
                placeholder="Votre nom et prénom"
                class="form-input"
                :disabled="!userStore.isConnected"
                required
              >
              <div class="input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="#9CA3AF"/>
                </svg>
              </div>
            </div>
            <div v-if="commandeLocale.nom" class="input-feedback">
              <span class="feedback-text">Nom renseigné</span>
              <span class="feedback-value">{{ commandeLocale.nom }}</span>
            </div>
          </div>

          <div class="form-group">
            <label for="email-client" class="form-label">
              <span class="label-text">Adresse email</span>
              <span class="label-required">*</span>
            </label>
            <div class="input-wrapper">
              <input 
                id="email-client"
                v-model="commandeLocale.email" 
                type="email" 
                placeholder="votre@email.com"
                class="form-input"
                :disabled="!userStore.isConnected"
                required
              >
              <div class="input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" fill="#9CA3AF"/>
                </svg>
              </div>
            </div>
            <div v-if="commandeLocale.email" class="input-feedback">
              <span class="feedback-text">Email renseigné</span>
              <span class="feedback-value">{{ commandeLocale.email }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Sélection produit -->
      <div class="form-section">
        <div class="section-header">
          <h3>🎂 Votre sélection</h3>
          <p class="section-description">Choisissez parmi nos délicieuses créations</p>
        </div>
        
        <div class="form-group">
          <label for="produit-choix" class="form-label">
            <span class="label-text">Produit souhaité</span>
            <span class="label-required">*</span>
          </label>
          <div class="select-wrapper">
            <select 
              id="produit-choix"
              v-model="commandeLocale.produit" 
              class="form-select"
              :disabled="!userStore.isConnected"
              required
            >
              <option value="" disabled>Sélectionnez un produit</option>
              <option v-for="(produit, index) in produits" :key="index" :value="produit.nom">
                {{ produit.nom }} • {{ produit.prix }}
              </option>
            </select>
            <div class="select-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M7 10L12 15L17 10H7Z" fill="#9CA3AF"/>
              </svg>
            </div>
          </div>
          <div v-if="commandeLocale.produit" class="input-feedback success">
            <span class="feedback-text">Produit sélectionné</span>
            <span class="feedback-value">{{ commandeLocale.produit }}</span>
          </div>
        </div>

        <div class="form-group">
          <label for="quantite" class="form-label">
            <span class="label-text">Quantité</span>
          </label>
          <div class="quantity-control">
            <button 
              type="button"
              @click="decrementQuantity"
              class="quantity-button minus"
              :disabled="!userStore.isConnected || commandeLocale.quantite <= 1"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M19 13H5V11H19V13Z" fill="currentColor"/>
              </svg>
            </button>
            <input 
              id="quantite"
              v-model.number="commandeLocale.quantite" 
              type="number" 
              min="1" 
              class="quantity-input"
              :disabled="!userStore.isConnected"
            >
            <button 
              type="button"
              @click="incrementQuantity"
              class="quantity-button plus"
              :disabled="!userStore.isConnected"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z" fill="currentColor"/>
              </svg>
            </button>
          </div>
          <div v-if="commandeLocale.quantite > 0" class="input-feedback">
            <span class="feedback-text">Quantité</span>
            <span class="feedback-value">{{ commandeLocale.quantite }} unité(s)</span>
          </div>
        </div>

        <div class="form-group">
          <label for="notes" class="form-label">
            <span class="label-text">Instructions spéciales</span>
            <span class="label-optional">(optionnel)</span>
          </label>
          <div class="textarea-wrapper">
            <textarea 
              id="notes"
              v-model="commandeLocale.notes" 
              placeholder="Allergies, message personnalisé, heure de retrait préférée..."
              class="form-textarea"
              rows="3"
              :disabled="!userStore.isConnected"
            ></textarea>
            <div class="textarea-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M14 2H6C4.9 2 4.01 2.9 4.01 4L4 20C4 21.1 4.89 22 5.99 22H18C19.1 22 20 21.1 20 20V8L14 2ZM16 18H8V16H16V18ZM16 14H8V12H16V14ZM13 9V3.5L18.5 9H13Z" fill="#9CA3AF"/>
              </svg>
            </div>
          </div>
          <div v-if="commandeLocale.notes" class="input-feedback">
            <span class="feedback-text">Instructions ajoutées</span>
            <span class="feedback-value">{{ truncateText(commandeLocale.notes, 50) }}</span>
          </div>
        </div>
      </div>

      <!-- Options de livraison -->
      <div class="form-section">
        <div class="section-header">
          <h3>🚚 Mode de retrait</h3>
          <p class="section-description">Choisissez comment récupérer votre commande</p>
        </div>
        
        <div class="delivery-options">
          <div class="option-card" :class="{ 'selected': !commandeLocale.livraison, 'disabled': !userStore.isConnected }">
            <label class="option-content">
              <input 
                type="radio" 
                v-model="commandeLocale.livraison" 
                :value="false"
                class="option-radio"
                :disabled="!userStore.isConnected"
              >
              <div class="option-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M19 5V19H5V5H19ZM19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM10 8H8V10H10V8ZM10 12H8V16H10V12ZM16 8H12V10H16V8ZM16 12H12V16H16V12Z" fill="currentColor"/>
                </svg>
              </div>
              <div class="option-details">
                <h4>Retrait en boutique</h4>
                <p>Venez récupérer votre commande dans notre pâtisserie</p>
                <span class="option-price">Gratuit</span>
              </div>
            </label>
          </div>
          
          <div class="option-card" :class="{ 'selected': commandeLocale.livraison, 'disabled': !userStore.isConnected }">
            <label class="option-content">
              <input 
                type="radio" 
                v-model="commandeLocale.livraison" 
                :value="true"
                class="option-radio"
                :disabled="!userStore.isConnected"
              >
              <div class="option-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M20 8H17V4H3C1.9 4 1 4.9 1 6V17H3C3 18.66 4.34 20 6 20C7.66 20 9 18.66 9 17H15C15 18.66 16.34 20 18 20C19.66 20 21 18.66 21 17H23V12L20 8ZM6 18.5C5.17 18.5 4.5 17.83 4.5 17C4.5 16.17 5.17 15.5 6 15.5C6.83 15.5 7.5 16.17 7.5 17C7.5 17.83 6.83 18.5 6 18.5ZM19.5 11.5L21.3 14H17V11.5H19.5ZM18 18.5C17.17 18.5 16.5 17.83 16.5 17C16.5 16.17 17.17 15.5 18 15.5C18.83 15.5 19.5 16.17 19.5 17C19.5 17.83 18.83 18.5 18 18.5Z" fill="currentColor"/>
                </svg>
              </div>
              <div class="option-details">
                <h4>Livraison à domicile</h4>
                <p>Nous livrons votre commande directement chez vous</p>
                <span class="option-price">+7 DT</span>
              </div>
            </label>
          </div>
        </div>
        
        <div v-if="commandeLocale.livraison" class="input-feedback info">
          <span class="feedback-text">Option sélectionnée</span>
          <span class="feedback-value">Livraison à domicile (+7 DT)</span>
        </div>
      </div>

      <!-- Résumé et actions -->
      <div class="form-section summary">
        <div class="summary-header">
          <h3>💰 Récapitulatif</h3>
          <button 
            type="button"
            @click="toggleSummary"
            class="toggle-button"
            :disabled="!userStore.isConnected"
          >
            {{ afficherResume ? 'Masquer' : 'Voir' }} le résumé
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" :class="{ 'rotated': afficherResume }">
              <path d="M7 10L12 15L17 10H7Z" fill="currentColor"/>
            </svg>
          </button>
        </div>
        
        <div v-show="afficherResume" class="summary-content">
          <div class="summary-grid">
            <div class="summary-item">
              <span class="item-label">Nom client</span>
              <span class="item-value">{{ commandeLocale.nom || 'Non renseigné' }}</span>
            </div>
            <div class="summary-item">
              <span class="item-label">Email</span>
              <span class="item-value">{{ commandeLocale.email || 'Non renseigné' }}</span>
            </div>
            <div class="summary-item">
              <span class="item-label">Produit</span>
              <span class="item-value">{{ commandeLocale.produit || 'Non sélectionné' }}</span>
            </div>
            <div class="summary-item">
              <span class="item-label">Quantité</span>
              <span class="item-value">{{ commandeLocale.quantite }}</span>
            </div>
            <div v-if="commandeLocale.notes" class="summary-item">
              <span class="item-label">Instructions</span>
              <span class="item-value">{{ truncateText(commandeLocale.notes, 30) }}</span>
            </div>
            <div class="summary-item">
              <span class="item-label">Livraison</span>
              <span class="item-value">{{ commandeLocale.livraison ? 'À domicile' : 'En boutique' }}</span>
            </div>
          </div>
          
          <div class="price-summary">
            <div class="price-row">
              <span>Sous-total</span>
              <span>{{ calculerPrixSansLivraison() }} DT</span>
            </div>
            <div v-if="commandeLocale.livraison" class="price-row delivery">
              <span>Frais de livraison</span>
              <span>+7 DT</span>
            </div>
            <div class="price-row total">
              <span>Total à payer</span>
              <span class="total-price">{{ calculerPrixTotal() }} DT</span>
            </div>
          </div>
        </div>
        
        <div class="form-actions">
          <button 
            type="submit"
            class="submit-button"
            :disabled="!userStore.isConnected || !isFormValid"
            :class="{ 'disabled': !userStore.isConnected }"
          >
            <span class="button-content">
              <span class="button-text">
                {{ userStore.isConnected ? 'Confirmer la commande' : 'Connexion requise' }}
              </span>
              <span class="button-price">{{ calculerPrixTotal() }} DT</span>
            </span>
            <span class="button-icon">→</span>
          </button>
          
          <div class="form-help">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M11 18H13V16H11V18ZM12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 20 12 20C16.41 20 20 16.41 20 12C20 7.59 16.41 4 12 4ZM12 6C14.21 6 16 7.79 16 10C16 11.11 15.41 12.09 14.44 12.65L13.82 13.07C13.15 13.4 12.75 14.1 12.75 14.85V15H11.25V14.85C11.25 13.6 11.95 12.43 13 11.88L13.6 11.55C14.17 11.21 14.5 10.63 14.5 10C14.5 8.62 13.38 7.5 12 7.5C10.62 7.5 9.5 8.62 9.5 10H8C8 7.79 9.79 6 12 6Z" fill="#6B7280"/>
            </svg>
            <span>Tous les champs marqués d'un * sont obligatoires</span>
          </div>
        </div>
      </div>
    </form>

    <!-- Message de confirmation -->
    <transition name="slide-fade">
      <div v-if="commandeConfirmee" class="confirmation-message">
        <div class="confirmation-content">
          <div class="confirmation-icon">✅</div>
          <div class="confirmation-text">
            <h4>Commande confirmée !</h4>
            <p>Merci <strong>{{ commandeLocale.nom }}</strong> ! Votre commande a été enregistrée avec succès.</p>
            <p class="confirmation-details">
              Rendez-vous dans la page <strong>Menu</strong> pour voir l'historique de vos commandes.
            </p>
          </div>
          <router-link to="/menu" class="confirmation-action">
            Voir le Menu
          </router-link>
        </div>
      </div>
    </transition>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useUserStore } from '@/stores/user'
import { useOrdersStore } from '@/stores/orders'

const props = defineProps({
  titre: {
    type: String,
    required: true,
    default: 'Boutique'
  },
  produits: {
    type: Array,
    required: true,
    default: () => []
  }
})

const userStore = useUserStore()
const ordersStore = useOrdersStore()

const commandeLocale = ref({
  nom: '',
  email: '',
  produit: '',
  quantite: 1,
  notes: '',
  livraison: false
})                                            

const afficherResume = ref(false)
const commandeConfirmee = ref(false)

// Computed pour validation
const isFormValid = computed(() => {
  return commandeLocale.value.nom && 
         commandeLocale.value.email && 
         commandeLocale.value.produit
})

// Méthodes
const truncateText = (text, length) => {
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}

const incrementQuantity = () => {
  if (userStore.isConnected) {
    commandeLocale.value.quantite++
  }
}

const decrementQuantity = () => {
  if (userStore.isConnected && commandeLocale.value.quantite > 1) {
    commandeLocale.value.quantite--
  }
}

const calculerPrixSansLivraison = () => {
  const produit = props.produits.find(p => p.nom === commandeLocale.value.produit)
  if (!produit) return '0'
  
  // Extraire le prix numérique
  const prixMatch = produit.prix.match(/(\d+(\.\d+)?)/)
  const prix = prixMatch ? parseFloat(prixMatch[0]) : 0
  const total = prix * commandeLocale.value.quantite
  return total.toFixed(1)
}

const calculerPrixTotal = () => {
  const produit = props.produits.find(p => p.nom === commandeLocale.value.produit)
  if (!produit) return '0'
  
  // Extraire le prix numérique
  const prixMatch = produit.prix.match(/(\d+(\.\d+)?)/)
  const prix = prixMatch ? parseFloat(prixMatch[0]) : 0
  const total = prix * commandeLocale.value.quantite
  const fraisLivraison = commandeLocale.value.livraison ? 7 : 0
  
  return (total + fraisLivraison).toFixed(1)
}

const toggleSummary = () => {
  if (!userStore.isConnected) return
  afficherResume.value = !afficherResume.value
}

const handleSubmit = () => {
  if (!userStore.isConnected) {
    return
  }
  
  if (!isFormValid.value) {
    alert('Veuillez remplir tous les champs obligatoires')
    return
  }
  
  // Trouver le produit sélectionné
  const produitSelectionne = props.produits.find(p => p.nom === commandeLocale.value.produit)
  
  // Créer la commande
  const nouvelleCommande = {
    id: Date.now(),
    nom: commandeLocale.value.nom,
    email: commandeLocale.value.email,
    produit: commandeLocale.value.produit,
    quantite: commandeLocale.value.quantite,
    notes: commandeLocale.value.notes,
    livraison: commandeLocale.value.livraison,
    total: parseFloat(calculerPrixTotal()),
    date: new Date().toISOString(),
    status: 'confirmée',
    produitDetails: produitSelectionne || {
      nom: commandeLocale.value.produit,
      prix: '0'
    }
  }
  
  // Ajouter au store des commandes
  ordersStore.addOrder(nouvelleCommande)
  
  // Afficher confirmation
  commandeConfirmee.value = true
  
  // Réinitialiser le formulaire après délai
  setTimeout(() => {
    resetForm()
  }, 5000)
}

const resetForm = () => {
  commandeLocale.value = {
    nom: '',
    email: '',
    produit: '',
    quantite: 1,
    notes: '',
    livraison: false
  }
  afficherResume.value = false
  commandeConfirmee.value = false
}
</script>

<style scoped>
.order-form-section {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

/* Header */
.form-header {
  text-align: center;
  margin-bottom: 2rem;
}

.header-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  animation: float 3s ease-in-out infinite;
}

.form-header h2 {
  font-size: 2rem;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.header-subtitle {
  color: #6b7280;
  font-size: 1rem;
  margin-bottom: 1.5rem;
}

.connection-badge {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1.5rem;
  background: #f3f4f6;
  border-radius: 50px;
  border: 1px solid #e5e7eb;
}

.connection-badge.connected {
  background: #e8f5e9;
  border-color: #c3e6cb;
}

.badge-content {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.status-indicator {
  display: flex;
  align-items: center;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.dot.connected {
  background: #28a745;
  animation: pulse 2s infinite;
}

.dot.disconnected {
  background: #dc3545;
}

.status-text {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.connection-badge.connected .status-text {
  color: #155724;
}

.login-action {
  font-size: 0.875rem;
  font-weight: 600;
  color: #d63384;
  text-decoration: none;
  transition: color 0.3s;
}

.login-action:hover {
  color: #b02a6b;
  text-decoration: underline;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* Alerte d'authentification */
.auth-alert {
  background: #fff0f5;
  border: 2px solid #ffe6f2;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.alert-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.alert-icon {
  flex-shrink: 0;
}

.alert-message h4 {
  font-size: 1rem;
  color: #d63384;
  margin-bottom: 0.25rem;
}

.alert-message p {
  font-size: 0.875rem;
  color: #666;
  margin: 0;
}

.alert-button {
  padding: 0.5rem 1.5rem;
  background: #d63384;
  color: white;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.3s;
  white-space: nowrap;
}

.alert-button:hover {
  background: #b02a6b;
}

/* Informations du formulaire */
.form-info {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}

.info-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
}

.info-icon {
  font-size: 1.5rem;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
  border-radius: 10px;
}

.info-content h4 {
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 0.25rem;
}

.info-content p {
  font-size: 1rem;
  color: #1a1a1a;
  font-weight: 600;
  margin: 0;
}

/* Formulaire */
.order-form {
  background: white;
  border-radius: 16px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
}

.form-section {
  padding: 2rem;
  border-bottom: 1px solid #e5e7eb;
}

.form-section:last-child {
  border-bottom: none;
}

.section-header {
  margin-bottom: 1.5rem;
}

.section-header h3 {
  font-size: 1.25rem;
  color: #1a1a1a;
  margin-bottom: 0.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.section-description {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}

/* Groupes de formulaire */
.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.label-text {
  font-weight: 600;
}

.label-required {
  color: #dc3545;
}

.label-optional {
  color: #6b7280;
  font-weight: 400;
}

/* Inputs */
.input-wrapper {
  position: relative;
}

.form-input {
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 3rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 0.875rem;
  color: #1a1a1a;
  transition: all 0.3s;
  background: white;
}

.form-input:focus {
  outline: none;
  border-color: #d63384;
  box-shadow: 0 0 0 3px rgba(214, 51, 132, 0.1);
}

.form-input:disabled {
  background: #f9fafb;
  cursor: not-allowed;
  opacity: 0.7;
}

.input-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
}

/* Select */
.select-wrapper {
  position: relative;
}

.form-select {
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 3rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 0.875rem;
  color: #1a1a1a;
  background: white;
  appearance: none;
  cursor: pointer;
  transition: all 0.3s;
}

.form-select:focus {
  outline: none;
  border-color: #d63384;
  box-shadow: 0 0 0 3px rgba(214, 51, 132, 0.1);
}

.form-select:disabled {
  background: #f9fafb;
  cursor: not-allowed;
  opacity: 0.7;
}

.select-icon {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  pointer-events: none;
}

/* Quantity control */
.quantity-control {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: white;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  padding: 0.25rem;
}

.quantity-button {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  color: #6b7280;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}

.quantity-button:hover:not(:disabled) {
  background: #f3f4f6;
  color: #d63384;
}

.quantity-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quantity-button.plus {
  color: #d63384;
}

.quantity-button.plus:hover:not(:disabled) {
  background: #d63384;
  color: white;
}

.quantity-input {
  width: 60px;
  border: none;
  background: transparent;
  text-align: center;
  font-size: 1rem;
  font-weight: 600;
  color: #1a1a1a;
  padding: 0.5rem;
}

.quantity-input:focus {
  outline: none;
}

.quantity-input:disabled {
  background: transparent;
  cursor: not-allowed;
}

/* Textarea */
.textarea-wrapper {
  position: relative;
}

.form-textarea {
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 3rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 0.875rem;
  color: #1a1a1a;
  resize: vertical;
  min-height: 100px;
  transition: all 0.3s;
  background: white;
  font-family: inherit;
}

.form-textarea:focus {
  outline: none;
  border-color: #d63384;
  box-shadow: 0 0 0 3px rgba(214, 51, 132, 0.1);
}

.form-textarea:disabled {
  background: #f9fafb;
  cursor: not-allowed;
  opacity: 0.7;
}

.textarea-icon {
  position: absolute;
  left: 1rem;
  top: 1rem;
  color: #9ca3af;
}

/* Feedback */
.input-feedback {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: #f8f9fa;
  border-radius: 6px;
  font-size: 0.75rem;
}

.input-feedback.success {
  background: #e8f5e9;
  color: #155724;
}

.input-feedback.info {
  background: #d1ecf1;
  color: #0c5460;
}

.feedback-text {
  font-weight: 500;
}

.feedback-value {
  font-weight: 600;
  max-width: 60%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Options de livraison */
.delivery-options {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.option-card {
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.25rem;
  transition: all 0.3s;
  cursor: pointer;
}

.option-card:hover:not(.disabled) {
  border-color: #d1d5db;
}

.option-card.selected {
  border-color: #d63384;
  background: #fff0f5;
}

.option-card.disabled {
  opacity: 0.6;
  cursor: not-allowed;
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
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
  color: #d63384;
  flex-shrink: 0;
}

.option-card.selected .option-icon {
  background: #d63384;
  color: white;
  border-color: #d63384;
}

.option-details {
  flex: 1;
}

.option-details h4 {
  font-size: 1rem;
  color: #1a1a1a;
  margin-bottom: 0.25rem;
}

.option-details p {
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 0.5rem;
}

.option-price {
  font-size: 0.875rem;
  font-weight: 600;
  color: #d63384;
}

/* Résumé */
.summary-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.toggle-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: transparent;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  color: #6b7280;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.toggle-button:hover:not(:disabled) {
  background: #f3f4f6;
  color: #d63384;
}

.toggle-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.toggle-button svg {
  transition: transform 0.3s;
}

.toggle-button svg.rotated {
  transform: rotate(180deg);
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}

@media (max-width: 640px) {
  .summary-grid {
    grid-template-columns: 1fr;
  }
}

.summary-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.item-label {
  font-size: 0.75rem;
  color: #6b7280;
  font-weight: 500;
}

.item-value {
  font-size: 0.875rem;
  color: #1a1a1a;
  font-weight: 600;
  word-break: break-word;
}

.price-summary {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.5rem;
}

.price-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  font-size: 0.875rem;
  color: #4b5563;
}

.price-row.delivery {
  color: #6b7280;
}

.price-row.total {
  border-top: 2px solid #e5e7eb;
  margin-top: 0.5rem;
  padding-top: 0.75rem;
  font-weight: 600;
  color: #1a1a1a;
  font-size: 1rem;
}

.total-price {
  color: #d63384;
  font-size: 1.125rem;
}

/* Actions */
.form-actions {
  margin-top: 2rem;
}

.submit-button {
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
  transition: all 0.3s;
}

.submit-button:hover:not(.disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(214, 51, 132, 0.3);
}

.submit-button.disabled {
  background: #9ca3af;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.button-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.button-text {
  font-size: 1rem;
}

.button-price {
  font-size: 1.125rem;
  font-weight: 700;
  opacity: 0.9;
}

.button-icon {
  font-size: 1.5rem;
  font-weight: 300;
}

.form-help {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  font-size: 0.75rem;
  color: #6b7280;
  justify-content: center;
}

/* Confirmation */
.slide-fade-enter-active {
  transition: all 0.3s ease;
}

.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(10px);
  opacity: 0;
}

.confirmation-message {
  margin-top: 2rem;
  background: linear-gradient(135deg, #e8f5e9 0%, #d4edda 100%);
  border: 2px solid #c3e6cb;
  border-radius: 16px;
  overflow: hidden;
}

.confirmation-content {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 2rem;
}

.confirmation-icon {
  font-size: 2.5rem;
  animation: bounce 1s ease;
}

.confirmation-text h4 {
  font-size: 1.25rem;
  color: #155724;
  margin-bottom: 0.5rem;
}

.confirmation-text p {
  color: #155724;
  margin: 0.25rem 0;
  font-size: 0.875rem;
}

.confirmation-details {
  font-size: 0.75rem;
  opacity: 0.8;
}

.confirmation-action {
  margin-left: auto;
  padding: 0.5rem 1.5rem;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.confirmation-action:hover {
  background: #218838;
}

@keyframes bounce {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

/* Indicateur de communication */
.communication-indicator {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
}

.indicator-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.indicator-icon {
  font-size: 1.5rem;
}

.indicator-text p {
  margin: 0.25rem 0;
  font-size: 0.875rem;
  color: #4b5563;
}

.indicator-text strong {
  color: #1a1a1a;
}

.indicator-text code {
  background: #e5e7eb;
  padding: 0.125rem 0.375rem;
  border-radius: 4px;
  font-family: 'Monaco', 'Consolas', monospace;
  font-size: 0.875rem;
  color: #d63384;
}

/* Responsive */
@media (max-width: 768px) {
  .order-form-section {
    padding: 1rem;
  }
  
  .form-header h2 {
    font-size: 1.5rem;
  }
  
  .form-section {
    padding: 1.5rem;
  }
  
  .form-info {
    grid-template-columns: 1fr;
  }
  
  .confirmation-content {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
  
  .confirmation-action {
    margin: 1rem auto 0;
  }
}
/* Indicateur de synchronisation */
.sync-indicator {
  margin: 1.5rem 0;
  padding: 1rem 1.5rem;
  background: linear-gradient(135deg, #d1ecf1 0%, #bee5eb 100%);
  border: 2px solid #bee5eb;
  border-radius: 12px;
}

.indicator-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.indicator-icon {
  font-size: 1.5rem;
  animation: spin 4s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.indicator-text p {
  margin: 0.25rem 0;
  font-size: 0.875rem;
  color: #0c5460;
}

.indicator-text strong {
  color: #0c5460;
}

/* Modification pour le bouton de confirmation */
.confirmation-action {
  padding: 0.5rem 1.5rem;
  background: #d63384;
  color: white;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.3s;
}

.confirmation-action:hover {
  background: #b02a6b;
}
</style>