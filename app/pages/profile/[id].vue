<script setup lang="ts">
  import '~/assets/css/profile.css'
  import { useRoute } from 'vue-router'
  const route = useRoute()

  const pokemonName:string | string[] | undefined = route.params.id;

  const fetchData = async() => {
    let  { data: {value:pokemonData} }: any = await useFetch('/api/pokemon?name=' + pokemonName);
    return await pokemonData.data;
  }

  const pokemon = await fetchData();
  
</script>

<template>
  <h1>Steph's Pokedex:</h1>
  <div class="pokedex">
    <div class="dotHolder">
      <div class="camera"></div>
      <div class="pokedexDot" style="background-color: brown;"></div>
      <div class="pokedexDot" style="background-color: yellow;"></div>
      <div class="pokedexDot" style="background-color: green;"></div>
    </div>
    <div class="pokedexScreen">
      <h5>pokemon info: {{ pokemon.name }}</h5>
      <table class="spriteTable">
        <thead>
          <tr>
            <th>
              Front:
            </th>
            <th>
              Back:
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <img height="163px;" :src="pokemon.sprites.front_default"/>
            </td>
            <td>
              <img height="163px;" :src="pokemon.sprites.back_default"/>
            </td>
          </tr>
        </tbody>
      </table>
      
      <div>
        <table class="statTable">
          <tbody>
            <tr>
              <th style="float:right">
                Height:
              </th>
              <td>
                {{pokemon.height}} Meters?
              </td>
            </tr>
            <tr>
              <th style="float:right">
                weight:
              </th>
              <td>
                {{pokemon.weight}} Kg?
              </td>
            </tr>
            <tr>
              <th style="float:right">
                Abilites:
              </th>
              <td>
                {{  pokemon.abilities_list }}
              </td>
            </tr>
            <tr>
              <th style="float:right">
                Types:
              </th>
              <td>
                <span v-for="item in pokemon.types">{{  item.type.name + " "}}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="returnLink">      
        <NuxtLink to="/">
          Return To List View
        </NuxtLink>
      </div>
    </div>
  </div>
</template>