<template>
  <div class="contact-page container">
    <div class="contact-content">
      <div class="contact-info">
        <h1>Contactez-nous</h1>
        <p>Une question ? Une commande spéciale ? N'hésitez pas à nous écrire ou à nous rendre visite !</p>
        
        <div class="info-item">
          <h3>📍 Adresse</h3>
          <p>123 Rue de la Pâtisserie, Tunis, Tunisie</p>
        </div>
        
        <div class="info-item">
          <h3>📞 Téléphone</h3>
          <p>+216 71 234 567</p>
        </div>

        <div class="info-item">
          <h3>🕒 Horaires</h3>
          <p>Lun - Dim : 07h00 - 21h00</p>
        </div>
      </div>

      <div class="map-section">
        <h2>Notre Localisation</h2>
        <div class="map-wrapper">
          <!-- Embedded Google Maps Iframe -->
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3193.657174495017!2d10.1815!3d36.8065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDQ4JzIzLjQiTiAxMMKwMTAnNTMuNCJF!5e0!3m2!1sen!2stn!4v1620000000000!5m2!1sen!2stn" 
            width="100%" 
            height="100%" 
            style="border:0;" 
            allowfullscreen="" 
            loading="lazy">
          </iframe>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.contact-page {
  padding: 4rem 1rem;
}

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

@media (max-width: 768px) {
  .contact-content {
    grid-template-columns: 1fr;
  }
}

.info-item {
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: white;
  border-radius: 10px;
  box-shadow: var(--shadow-card);
  border-left: 4px solid var(--color-primary);
}

.info-item h3 {
  margin-top: 0;
  font-size: 1.2rem;
}

.map-wrapper {
  height: 400px;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: var(--shadow-card);
  border: 2px solid white;
}
</style>
