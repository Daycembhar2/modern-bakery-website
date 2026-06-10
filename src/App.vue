<template>
  <div id="app">
    <Header />
    <main>
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import OrderForm from './components/OrderForm.vue'

const titre = ref('Bienvenue chez لمسات فراشة')
const afficherMessage = ref(true)
const connecte = ref(false)

const produits = ref([
  { nom: 'Gâteau au chocolat', prix: '30 Dt', description: 'Délicieux gâteau fondant au chocolat noir',
  image : new URL('@/assets/Gateau_chocolat.png', import.meta.url).href },
  { nom: 'Tarte aux fraises', prix: '28.500 Dt', description: 'Tarte fraîche aux fraises de saison'
  , image: new URL('@/assets/Fraisier.png', import.meta.url).href },
  { nom: 'Macaron', prix: '80 Dt', description: 'Macarons aux amandes, plusieurs parfums' ,
  image: new URL('@/assets/Macaron.png', import.meta.url).href },
  { nom: 'Cheesecake', prix: '18 Dt', description: 'Éclair garni de crème au café' , image: new URL('@/assets/Cheesecake.png', import.meta.url).href}
])
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 0;
}

#app {
  font-family: 'Arial', 'Segoe UI', Tahoma, sans-serif;
  color: #333;
  margin: 0;
  padding: 0;
  background-color: #fff0f5;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
  padding: 3rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.titre-principal {
  text-align: center;
  font-size: 2.8rem;
  color: #d63384;
  margin: 2rem 0;
  font-weight: bold;
}

.message-accueil {
  text-align: center;
  font-size: 1.2rem;
  color: #a02860;
  margin: 1.5rem auto;
  max-width: 700px;
  padding: 1.2rem;
  background-color: #ffe6f0;
  border-radius: 10px;
  border: 2px solid #ffd6e8;
}

.message-secondaire {
  text-align: center;
  font-size: 1.1rem;
  color: #666;
  margin: 1rem auto;
  max-width: 700px;
  padding: 1rem;
  background-color: #ffd6e8;
  border-radius: 10px;
  border: 2px solid #ffb3d9;
}

.statut-connexion {
  text-align: center;
  margin: 2.5rem 0;
}

.cercle-connecte {
  width: 50px;
  height: 50px;
  background-color: #28a745;
  border-radius: 50%;
  margin: 0 auto;
  box-shadow: 0 4px 12px rgba(40, 167, 69, 0.3);
  transition: all 0.3s ease;
  cursor: pointer;
}

.cercle-connecte:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 16px rgba(40, 167, 69, 0.5);
}

.cercle-deconnecte {
  width: 50px;
  height: 50px;
  background-color: #dc3545;
  border-radius: 50%;
  margin: 0 auto;
  box-shadow: 0 4px 12px rgba(220, 53, 69, 0.3);
  transition: all 0.3s ease;
  cursor: pointer;
}

.cercle-deconnecte:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 16px rgba(220, 53, 69, 0.5);
}

.btn-container {
  text-align: center;
  margin: 1.5rem 0;
}

.btn-connexion {
  padding: 0.8rem 2rem;
  background-color: #d63384;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
}

.btn-connexion:hover {
  background-color: #a02860;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(214, 51, 132, 0.3);
}

.produits-section {
  margin: 3rem 0;
  background-color: white;
  padding: 2.5rem;
  border-radius: 15px;
  box-shadow: 0 6px 20px rgba(214, 51, 132, 0.15);
}

.produits-section h2 {
  text-align: center;
  color: #d63384;
  font-size: 2.2rem;
  margin-bottom: 2rem;
  font-weight: bold;
}

.liste-produits {
  list-style: none;
  padding: 0;
  max-width: 800px;
  margin: 0 auto;
}

.produit-item {
  padding: 1.5rem;
  margin: 1rem 0;
  background-color: #fff0f5;
  border-left: 5px solid #d63384;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.produit-item:hover {
  transform: translateX(8px);
  background-color: #ffe6f0;
  box-shadow: 0 4px 12px rgba(214, 51, 132, 0.2);
}

.produit-item strong {
  color: #d63384;
  font-size: 1.3rem;
}

.prix {
  color: #28a745;
  font-weight: bold;
  font-size: 1.1rem;
}

.description-produit {
  color: #666;
  font-size: 0.95rem;
  font-style: italic;
}

.compteur-produits {
  text-align: center;
  color: #d63384;
  font-weight: bold;
  margin: 1.5rem 0;
  font-size: 1.05rem;
}
.image-produit {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 10px;
  margin-right: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.produit-item {
  display: flex;
  align-items: center;
  padding: 1.5rem;
  margin: 1rem 0;
  background-color: #fff0f5;
  border-left: 5px solid #d63384;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.produit-item:hover {
  transform: translateX(8px);
  background-color: #ffe6f0;
}

.info-produit {
  flex: 1;
}


@media (max-width: 768px) {
  main {
    padding: 2rem 1rem;
  }
  
  .titre-principal {
    font-size: 2rem;
  }
  
  .message-accueil,
  .message-secondaire {
    font-size: 1rem;
    padding: 1rem;
  }
}
</style>
