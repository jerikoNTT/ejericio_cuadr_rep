<template>
  <div class="titulos-win">
    <h1>Puntaje: {{ puntaje }}</h1>
    <h1>FELICITACIONES HAS GANADO UN PREMIO DE $10.000,00</h1>
  </div>

  <div class="button-nuevo">
    <button @click="$emit('nuevo-juego')">Nuevo Juego</button>
  </div>
</template>

<script>
export default {
  props: {
    puntaje: { type: Number, default: 0 }
  }
};
</script>

<style scoped>
h1 {
  font-size: 15px;
  color: #1a0cdf;
}

.titulos-win {
    display: grid;
    justify-content: center;
}

.button-nuevo {
    display: flex;
    justify-content: center;
}
</style>