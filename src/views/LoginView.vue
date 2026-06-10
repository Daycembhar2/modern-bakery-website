<template>
  <div class="login-page">
    <div class="login-card">
      <h2>Bienvenue !</h2>
      <p>Connectez-vous à votre compte gourmand</p>
      
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label>Email</label>
          <input type="email" v-model="email" placeholder="votre@email.com" required />
        </div>
        
        <div class="form-group">
          <label>Mot de passe</label>
          <input type="password" v-model="password" placeholder="********" required />
        </div>

        <button type="submit" class="btn-login" :disabled="isLoading">
          {{ isLoading ? 'Connexion...' : 'Se connecter' }}
        </button>
      </form>
      
      <p class="hint" v-if="!userStore.isConnected">Astuce: Cliquez juste sur "Se connecter" pour la démo.</p>
    </div>
    <div class="signup-link">
  <p>Vous n'avez pas encore de compte ?</p>
  <router-link to="/signup" class="btn-signup-link">
    Créer un compte gratuit
  </router-link>
</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const isLoading = ref(false)

const handleLogin = async () => {
  isLoading.value = true
  
  try {
    // Utilisez la méthode login() de votre store au lieu de toggleConnection()
    const result = userStore.login(email.value, password.value)
    
    if (result.success) {
      // Connexion réussie
      isLoading.value = false
      
      // Redirection vers la page d'accueil
      router.push('/')
    } else {
      // Échec de connexion
      isLoading.value = false
      alert(result.message || 'Email ou mot de passe incorrect')
    }
    
  } catch (error) {
    isLoading.value = false
    console.error('Erreur de connexion:', error)
    alert('Une erreur est survenue lors de la connexion')
  }
}
</script>

<style scoped>
.login-page {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url('/placeholder.svg?height=800&width=1200&text=Patisserie+Background');
  background-size: cover;
  padding: 1rem;
}

.login-card {
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: var(--shadow-card);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.form-group {
  margin-bottom: 1.5rem;
  text-align: left;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
  color: var(--color-primary);
}

.form-group input {
  width: 100%;
  padding: 0.8rem;
  border: 2px solid #eee;
  border-radius: 8px;
  transition: border-color 0.3s;
}

.form-group input:focus {
  border-color: var(--color-primary);
  outline: none;
}

.btn-login {
  width: 100%;
  padding: 1rem;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  transition: background 0.3s;
}

.btn-login:hover {
  background: #b02a6b;
}

.hint {
  margin-top: 1rem;
  font-size: 0.8rem;
  color: #888;
}
.signup-link {
  text-align: center;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #eee;
}

.signup-link p {
  color: #666;
  margin-bottom: 1rem;
}

.btn-signup-link {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  background: transparent;
  color: #d63384;
  border: 2px solid #d63384;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
}

.btn-signup-link:hover {
  background: #d63384;
  color: white;
  transform: translateY(-2px);
}
</style>
