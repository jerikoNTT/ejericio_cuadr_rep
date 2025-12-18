<template>
  <div class="titulos-fail">
    <h1>Has utilizado tus 5 intentos</h1>
    <h1>El juego ha terminado, intentalo nuevamente</h1>
  </div>

  <div class="buton-fail">
    <button @click="$emit('nuevo-juego')">Nuevo Juego</button>
  </div>
</template>

<script>
export default {

}
</script>

<style scoped>

    
    h1 {
         color: rgb(226, 21, 21);
         font-size: 15px;
    }

    .titulos-fail{
        display: grid;
        justify-content: center;
    }

    .buton-fail{
         display: flex;
        justify-content: center;
    }


</style>