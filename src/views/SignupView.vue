<template>
  <div class="signup-page">
    <div class="signup-container">
      <!-- En-tête -->
      <div class="signup-header">
        <div class="logo">
          <span class="logo-icon">🦋</span>
          <h1>Lamsat Faracha</h1>
        </div>
        <h2>Créer votre compte</h2>
        <p>Rejoignez notre communauté gourmande</p>
      </div>

      <!-- Formulaire d'inscription -->
      <form @submit.prevent="handleSignup" class="signup-form">
        <!-- Informations personnelles -->
        <div class="form-section">
          <h3><span class="section-number">01</span> Informations personnelles</h3>
          
          <div class="form-row">
            <div class="form-group">
              <label for="firstName">
                Prénom <span class="required">*</span>
              </label>
              <input
                id="firstName"
                v-model="formData.firstName"
                type="text"
                placeholder="Votre prénom"
                required
                :class="{ 'error': errors.firstName }"
              />
              <span v-if="errors.firstName" class="error-message">{{ errors.firstName }}</span>
            </div>

            <div class="form-group">
              <label for="lastName">
                Nom <span class="required">*</span>
              </label>
              <input
                id="lastName"
                v-model="formData.lastName"
                type="text"
                placeholder="Votre nom"
                required
                :class="{ 'error': errors.lastName }"
              />
              <span v-if="errors.lastName" class="error-message">{{ errors.lastName }}</span>
            </div>
          </div>

          <div class="form-group">
            <label for="phone">
              Téléphone <span class="required">*</span>
            </label>
            <input
              id="phone"
              v-model="formData.phone"
              type="tel"
              placeholder="+216 12 345 678"
              required
              :class="{ 'error': errors.phone }"
            />
            <span v-if="errors.phone" class="error-message">{{ errors.phone }}</span>
          </div>
        </div>

        <!-- Informations de connexion -->
        <div class="form-section">
          <h3><span class="section-number">02</span> Informations de connexion</h3>
          
          <div class="form-group">
            <label for="email">
              Adresse email <span class="required">*</span>
            </label>
            <input
              id="email"
              v-model="formData.email"
              type="email"
              placeholder="votre@email.com"
              required
              :class="{ 'error': errors.email || emailExists }"
            />
            <span v-if="errors.email" class="error-message">{{ errors.email }}</span>
            <span v-if="emailExists" class="error-message">Cette adresse email est déjà utilisée</span>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="password">
                Mot de passe <span class="required">*</span>
              </label>
              <div class="password-input">
                <input
                  id="password"
                  v-model="formData.password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="Créez un mot de passe"
                  required
                  :class="{ 'error': errors.password }"
                />
                <button
                  type="button"
                  class="toggle-password"
                  @click="showPassword = !showPassword"
                >
                  {{ showPassword ? '🙈' : '👁️' }}
                </button>
              </div>
              <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
              
              <div class="password-strength">
                <div class="strength-bar" :class="passwordStrengthClass"></div>
                <span class="strength-text">{{ passwordStrengthText }}</span>
              </div>
            </div>

            <div class="form-group">
              <label for="confirmPassword">
                Confirmer le mot de passe <span class="required">*</span>
              </label>
              <div class="password-input">
                <input
                  id="confirmPassword"
                  v-model="formData.confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  placeholder="Confirmez votre mot de passe"
                  required
                  :class="{ 'error': errors.confirmPassword }"
                />
                <button
                  type="button"
                  class="toggle-password"
                  @click="showConfirmPassword = !showConfirmPassword"
                >
                  {{ showConfirmPassword ? '🙈' : '👁️' }}
                </button>
              </div>
              <span v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</span>
            </div>
          </div>
        </div>

        <!-- Préférences -->
        <div class="form-section">
          <h3><span class="section-number">03</span> Vos préférences</h3>
          
          <div class="form-group">
            <label>Type de pâtisserie préféré</label>
            <div class="preference-tags">
              <button
                type="button"
                v-for="pref in pastryPreferences"
                :key="pref.id"
                @click="togglePreference(pref.id)"
                :class="{ 'selected': formData.preferences.includes(pref.id) }"
                class="preference-tag"
              >
                {{ pref.name }}
              </button>
            </div>
          </div>

          <div class="form-group">
            <label for="newsletter" class="checkbox-label">
              <input
                id="newsletter"
                v-model="formData.newsletter"
                type="checkbox"
              />
              <span class="checkmark"></span>
              Je souhaite recevoir les offres spéciales et les nouveautés par email
            </label>
          </div>
        </div>

        <!-- Conditions -->
        <div class="form-section">
          <div class="terms-group">
            <label for="terms" class="checkbox-label">
              <input
                id="terms"
                v-model="formData.acceptTerms"
                type="checkbox"
                required
                :class="{ 'error': errors.acceptTerms }"
              />
              <span class="checkmark"></span>
              J'accepte les <router-link to="/terms" class="terms-link">conditions générales d'utilisation</router-link>
              <span class="required">*</span>
            </label>
            <span v-if="errors.acceptTerms" class="error-message">{{ errors.acceptTerms }}</span>
          </div>
        </div>

        <!-- Boutons d'action -->
        <div class="form-actions">
          <button
            type="submit"
            class="btn-signup"
            :disabled="isSubmitting"
          >
            <span v-if="isSubmitting" class="loading-spinner"></span>
            {{ isSubmitting ? 'Création en cours...' : 'Créer mon compte' }}
          </button>

          <div class="login-link">
            Vous avez déjà un compte ?
            <router-link to="/login" class="link">Se connecter</router-link>
          </div>
        </div>
      </form>

      <!-- Message de succès -->
      <div v-if="signupSuccess" class="success-message">
        <div class="success-icon">✅</div>
        <h3>Compte créé avec succès !</h3>
        <p>Bienvenue {{ formData.firstName }} ! Votre compte a été créé avec succès.</p>
        <div class="success-actions">
          <router-link to="/login" class="btn-login">Se connecter</router-link>
          <router-link to="/menu" class="btn-menu">Voir le menu</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

// Données du formulaire
const formData = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  preferences: [],
  newsletter: true,
  acceptTerms: false
})

// États
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const isSubmitting = ref(false)
const signupSuccess = ref(false)
const emailExists = ref(false)
const errors = reactive({})

// Préférences de pâtisserie
const pastryPreferences = [
  { id: 'cakes', name: 'Gâteaux' },
  { id: 'pastries', name: 'Pâtisseries' },
  { id: 'tarts', name: 'Tartes' },
  { id: 'viennoiseries', name: 'Viennoiseries' },
  { id: 'chocolate', name: 'Chocolat' },
  { id: 'fruits', name: 'Fruits' }
]

// Validation du mot de passe
const passwordStrength = computed(() => {
  const password = formData.password
  if (!password) return 0
  
  let strength = 0
  if (password.length >= 8) strength++
  if (/[A-Z]/.test(password)) strength++
  if (/[0-9]/.test(password)) strength++
  if (/[^A-Za-z0-9]/.test(password)) strength++
  
  return strength
})

const passwordStrengthText = computed(() => {
  const strength = passwordStrength.value
  switch (strength) {
    case 0: return 'Très faible'
    case 1: return 'Faible'
    case 2: return 'Moyen'
    case 3: return 'Fort'
    case 4: return 'Très fort'
    default: return ''
  }
})

const passwordStrengthClass = computed(() => {
  const strength = passwordStrength.value
  switch (strength) {
    case 0: return 'very-weak'
    case 1: return 'weak'
    case 2: return 'medium'
    case 3: return 'strong'
    case 4: return 'very-strong'
    default: return ''
  }
})

// Méthodes
const togglePreference = (prefId) => {
  const index = formData.preferences.indexOf(prefId)
  if (index > -1) {
    formData.preferences.splice(index, 1)
  } else {
    formData.preferences.push(prefId)
  }
}

const validateForm = () => {
  // Réinitialiser les erreurs
  Object.keys(errors).forEach(key => delete errors[key])
  emailExists.value = false
  
  let isValid = true

  // Validation du prénom
  if (!formData.firstName.trim()) {
    errors.firstName = 'Le prénom est requis'
    isValid = false
  } else if (formData.firstName.length < 2) {
    errors.firstName = 'Le prénom doit contenir au moins 2 caractères'
    isValid = false
  }

  // Validation du nom
  if (!formData.lastName.trim()) {
    errors.lastName = 'Le nom est requis'
    isValid = false
  }

  // Validation de l'email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!formData.email.trim()) {
    errors.email = 'L\'email est requis'
    isValid = false
  } else if (!emailRegex.test(formData.email)) {
    errors.email = 'Format d\'email invalide'
    isValid = false
  }

  // Validation du téléphone
  const phoneRegex = /^(\+216|00216)?[0-9]{8}$/
  if (!formData.phone.trim()) {
    errors.phone = 'Le téléphone est requis'
    isValid = false
  } else if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
    errors.phone = 'Format de téléphone invalide (ex: +216 12 345 678)'
    isValid = false
  }

  // Validation du mot de passe
  if (!formData.password) {
    errors.password = 'Le mot de passe est requis'
    isValid = false
  } else if (formData.password.length < 6) {
    errors.password = 'Le mot de passe doit contenir au moins 6 caractères'
    isValid = false
  }

  // Validation de la confirmation
  if (!formData.confirmPassword) {
    errors.confirmPassword = 'Veuillez confirmer votre mot de passe'
    isValid = false
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Les mots de passe ne correspondent pas'
    isValid = false
  }

  // Validation des conditions
  if (!formData.acceptTerms) {
    errors.acceptTerms = 'Vous devez accepter les conditions générales'
    isValid = false
  }

  return isValid
}

const handleSignup = async () => {
  if (!validateForm()) {
    return
  }

  isSubmitting.value = true

  try {
    // Simulation d'un appel API
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Vérifier si l'email existe déjà (simulation)
    const existingUsers = JSON.parse(localStorage.getItem('patisserie_users') || '[]')
    if (existingUsers.some(user => user.email === formData.email)) {
      emailExists.value = true
      isSubmitting.value = false
      return
    }

    // Créer l'utilisateur
    const newUser = {
      id: Date.now(),
      firstName: formData.firstName,
      lastName: formData.lastName,
      fullName: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: formData.phone,
      password: formData.password, // En réalité, il faudrait hasher le mot de passe
      preferences: [...formData.preferences],
      newsletter: formData.newsletter,
      createdAt: new Date().toISOString(),
      isActive: true
    }

    // Sauvegarder l'utilisateur
    existingUsers.push(newUser)
    localStorage.setItem('patisserie_users', JSON.stringify(existingUsers))
    
    // Afficher le message de succès
    signupSuccess.value = true
    
    // Réinitialiser le formulaire après 5 secondes
    setTimeout(() => {
      router.push('/login')
    }, 5000)

  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error)
    alert('Une erreur est survenue lors de la création du compte. Veuillez réessayer.')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.signup-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #fff0f5 0%, #ffffff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
}

.signup-container {
  width: 100%;
  max-width: 800px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(214, 51, 132, 0.1);
  overflow: hidden;
}

.signup-header {
  background: linear-gradient(135deg, #d63384 0%, #ff8e53 100%);
  color: white;
  padding: 3rem 2rem;
  text-align: center;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.logo-icon {
  font-size: 2.5rem;
  animation: float 3s ease-in-out infinite;
}

.logo h1 {
  font-size: 2rem;
  margin: 0;
  font-weight: 700;
}

.signup-header h2 {
  font-size: 2.2rem;
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.signup-header p {
  font-size: 1.1rem;
  opacity: 0.9;
  margin: 0;
}

.signup-form {
  padding: 2rem;
}

.form-section {
  margin-bottom: 2.5rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid #f0f0f0;
}

.form-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.form-section h3 {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: #d63384;
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
}

.section-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: #d63384;
  color: white;
  border-radius: 50%;
  font-size: 0.9rem;
  font-weight: bold;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
  font-size: 0.95rem;
}

.required {
  color: #ff6b6b;
}

.form-group input {
  width: 100%;
  padding: 0.9rem 1.2rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #d63384;
  box-shadow: 0 0 0 3px rgba(214, 51, 132, 0.1);
}

.form-group input.error {
  border-color: #ff6b6b;
}

.error-message {
  display: block;
  color: #ff6b6b;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

.password-input {
  position: relative;
}

.toggle-password {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: #666;
}

.password-strength {
  margin-top: 0.75rem;
}

.strength-bar {
  height: 4px;
  border-radius: 2px;
  margin-bottom: 0.25rem;
  transition: all 0.3s;
}

.strength-bar.very-weak {
  width: 20%;
  background: #ff6b6b;
}

.strength-bar.weak {
  width: 40%;
  background: #ffa726;
}

.strength-bar.medium {
  width: 60%;
  background: #ffd54f;
}

.strength-bar.strong {
  width: 80%;
  background: #4caf50;
}

.strength-bar.very-strong {
  width: 100%;
  background: #2e7d32;
}

.strength-text {
  font-size: 0.8rem;
  color: #666;
}

.preference-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.preference-tag {
  padding: 0.6rem 1.2rem;
  background: #f8f9fa;
  border: 2px solid #e5e7eb;
  border-radius: 50px;
  color: #666;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.preference-tag:hover {
  border-color: #d63384;
  color: #d63384;
}

.preference-tag.selected {
  background: #d63384;
  border-color: #d63384;
  color: white;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  font-size: 0.95rem;
  color: #333;
}

.checkbox-label input[type="checkbox"] {
  display: none;
}

.checkmark {
  width: 20px;
  height: 20px;
  border: 2px solid #e5e7eb;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  flex-shrink: 0;
}

.checkbox-label input[type="checkbox"]:checked + .checkmark {
  background: #d63384;
  border-color: #d63384;
}

.checkbox-label input[type="checkbox"]:checked + .checkmark::after {
  content: '✓';
  color: white;
  font-size: 0.8rem;
}

.terms-group {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
}

.terms-link {
  color: #d63384;
  text-decoration: none;
  font-weight: 600;
}

.terms-link:hover {
  text-decoration: underline;
}

.form-actions {
  margin-top: 3rem;
  text-align: center;
}

.btn-signup {
  width: 100%;
  padding: 1.2rem;
  background: linear-gradient(135deg, #d63384 0%, #ff8e53 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
}

.btn-signup:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(214, 51, 132, 0.3);
}

.btn-signup:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid white;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.login-link {
  margin-top: 1.5rem;
  color: #666;
  font-size: 0.95rem;
}

.login-link .link {
  color: #d63384;
  font-weight: 600;
  text-decoration: none;
  margin-left: 0.5rem;
}

.login-link .link:hover {
  text-decoration: underline;
}

.success-message {
  text-align: center;
  padding: 3rem 2rem;
  background: linear-gradient(135deg, #e8f5e9 0%, #d4edda 100%);
  border: 2px solid #c3e6cb;
  border-radius: 15px;
  margin-top: 2rem;
}

.success-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
  animation: bounce 1s ease;
}

.success-message h3 {
  color: #155724;
  font-size: 1.8rem;
  margin-bottom: 1rem;
}

.success-message p {
  color: #155724;
  font-size: 1.1rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.success-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.btn-login, .btn-menu {
  padding: 0.9rem 2rem;
  border-radius: 10px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s;
}

.btn-login {
  background: #28a745;
  color: white;
}

.btn-login:hover {
  background: #218838;
  transform: translateY(-2px);
}

.btn-menu {
  background: white;
  color: #d63384;
  border: 2px solid #d63384;
}

.btn-menu:hover {
  background: #d63384;
  color: white;
  transform: translateY(-2px);
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes bounce {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>