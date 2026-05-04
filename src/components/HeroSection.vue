<template>
  <section class="hero-section">
    <div class="hero-copy">
      <p class="eyebrow">SolidApp · Ayuda Social en Ica</p>
      <h1>Donar se vuelve más fácil cuando todos saben dónde ayudar</h1>
      <p>
        Una plataforma web para ubicar puntos de donación, casos urgentes y lugares
        donde las organizaciones de Ica pueden coordinar apoyo solidario.
      </p>
      <div class="hero-actions">
        <RouterLink class="primary-button" to="/organizaciones">Registrar punto</RouterLink>
        <a class="secondary-button" href="#mapa">Ver mapa</a>
      </div>
    </div>

    <div class="hero-panel" aria-label="Resumen de puntos activos">
      <div class="hero-panel-title">
        <span class="mini-heart"></span>
        <strong>SolidApp</strong>
        <small>Red solidaria activa en Ica</small>
      </div>
      <div>
        <strong>{{ total }}</strong>
        <span>puntos activos</span>
      </div>
      <div>
        <strong>{{ donations }}</strong>
        <span>reciben donaciones</span>
      </div>
      <div>
        <strong>{{ needs }}</strong>
        <span>solicitan ayuda</span>
      </div>
      <div>
        <strong>{{ people }}</strong>
        <span>personas registradas</span>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  total: {
    type: Number,
    required: true,
  },
  donations: {
    type: Number,
    required: true,
  },
  needs: {
    type: Number,
    required: true,
  },
  people: {
    type: Number,
    required: true,
  },
})
</script>
