<template>
  <h1>Puntaje: {{ puntaje }}</h1>
  <h1>Intento: {{ intento }}</h1>

  <div class="home-container">
    <CuadroNegro
      v-for="(carta, indice) in cartas"
      :key="indice"
      :img="carta.img"
      :nombre="carta.nombre"
      :mostrarImagen="carta.mostrarImagen"
    />
  </div>

  <div class="button-center">
     <button @click="jugar">JUGAR</button>
  </div> 
   
 <Win v-if="mostrarVictoria" :puntaje="puntaje" @nuevo-juego="reiniciarJuego"/>
 <Fail v-if="mostrarDerrota" @nuevo-juego="reiniciarJuego"/>
 
</template>

<script>
import CuadroNegro from "../components/CuadroNegro.vue";
import Win from "../components/Win.vue"
import Fail from "../components/Fail.vue"
import { consumirApifachada } from "../Clients/cliente1.js";

export default {
  components: {
    CuadroNegro,Win,Fail
  },
  data() {
    return {
      puntaje: 0,
      intento: 0,
      mostrarVictoria: false,
      mostrarDerrota: false,
      indiceSeleccionado: null,
      cartas: [
        { img: "", nombre: "", mostrarImagen: false, emparejado: false },
        { img: "", nombre: "", mostrarImagen: false, emparejado: false },
        { img: "", nombre: "", mostrarImagen: false, emparejado: false },
      ],
    };
  },
  methods: {
    obtenerIdsUnicos(count, min, max) {
      const set = new Set();
      while (set.size < count) {
        const n = Math.floor(Math.random() * (max - min + 1)) + min;
        set.add(n);
      }
      return Array.from(set);
    },
    mezclar(array) {
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
      return array;
    },

    async jugar() {
      if (this.mostrarVictoria || this.mostrarDerrota) return;
      try {
        // conjunto fijo de 5 pokemons (ids)
        const conjunto = [1, 4, 7, 25, 133];
        // seleccionar 3 pokemons aleatorios del conjunto (con reemplazo)
        const ids = Array.from({ length: 3 }, () => conjunto[Math.floor(Math.random() * conjunto.length)]);

        const results = await Promise.all(ids.map((id) => consumirApifachada(id)));

        // asignar imagen (dream-world) y nombre, mostrar inmediatamente
        this.cartas = results.map((r) => ({
          img: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${r.id}.svg`,
          nombre: r.name,
          mostrarImagen: true,
          emparejado: false,
        }));

        // calcular coincidencias
        const counts = {};
        for (const r of results) {
          counts[r.id] = (counts[r.id] || 0) + 1;
        }
        const maxCoincidencias = Math.max(...Object.values(counts));
        let puntos = 0;
        if (maxCoincidencias === 3) puntos = 5;
        else if (maxCoincidencias === 2) puntos = 2;

        // acumular puntaje e intento
        this.puntaje += puntos;
        this.intento += 1;

        // comprobar victoria/derrota
        if (this.puntaje >= 5) this.mostrarVictoria = true;
        if (this.intento >= 5 && this.puntaje < 5) this.mostrarDerrota = true;

      } catch (e) {
        console.error(e);
      }
    },



    reiniciarJuego() {
      this.puntaje = 0;
      this.intento = 0;
      this.mostrarVictoria = false;
      this.mostrarDerrota = false;
      this.indiceSeleccionado = null;
      this.cartas = [
        { img: "", nombre: "", mostrarImagen: false, emparejado: false },
        { img: "", nombre: "", mostrarImagen: false, emparejado: false },
        { img: "", nombre: "", mostrarImagen: false, emparejado: false },
      ];
    },
  },
};
</script>

<style>
  .home-container{
    display: flex;
    justify-content: center;
  }

  .button-center {
    display: flex;
    align-content: center;
    align-items: center;
    justify-content: center;
    margin: 20px;

  }
</style>