<template>
  <div class="imagen-container" @click="$emit('seleccion')">
    <template v-if="mostrarImagen">
      <img :src="img" :alt="nombre" />
      <div>
        {{ nombre }}
      </div>
    </template>

    <template v-else>
      <img src="https://via.placeholder.com/250" alt="placeholder" />
      <div>xxxxxxxx</div>
    </template>
  </div>
</template>

<script>
export default {
  props: {
    img: { type: String, required: true, default: '' },
    nombre: { type: String, required: false, default: '' },
    mostrarImagen: { type: Boolean, default: false },
  },
};
</script>

<style>
.imagen-container{
  display: flex;
  align-content: center;
  align-items: center;
  flex-direction: column;
  cursor: pointer;
}

img{
  width: 250px;
  height: 250px;
}

.cuadro-negro{
  width: 250px;
  height: 250px;
  background: #000;
  margin: 20px;
}

</style>