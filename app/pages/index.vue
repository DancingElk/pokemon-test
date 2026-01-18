<script setup lang="ts">
import { ref } from 'vue'
import '~/assets/css/index.css'

type pokemonListItem = {name:string, url:string}

//todo add better typing for server responses
const filterVal = ref("")
const filteredList:any = ref({})
let pokemonApiList:any = {}

const fetchData = async() => {
  let { data: pokemonList }: any = await useFetch('/api/pokemon-list');
  return pokemonList;
}


const filterResults = () => {
  let filterResults = Object.fromEntries(
    Object.entries(pokemonApiList).filter(([key, value]) => {
      if((value as pokemonListItem).name.includes(filterVal.value)){
        return true;
      } else {
        return false;
      }
    })
  )
  filteredList.value = filterResults;
}

const clearFilter = () => {
  filteredList.value = pokemonApiList;
  filterVal.value = "";
}

const getPokemonSpriteUrl = (url:string) => {
  const findIdRe = new RegExp("/(\\d+)/");//searches for numbers in between to forward slashes and returns the number.
  const regExResults:string[] | null = findIdRe.exec(url);
  let pokemonId:string = "5";//default value
  if(regExResults != null && regExResults.length>1 && regExResults[1] != undefined){
    pokemonId = regExResults[1];
  } 
  const spriteUrl:string = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/";

  return spriteUrl + pokemonId + ".png";

}

await fetchData().then(data => {
  pokemonApiList = data.value.data;
  filteredList.value = pokemonApiList;
})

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
      <input name="poke-search" class="pokemonSearch" v-model="filterVal" placeholder="Filter Pokemon by name" length="38"/>
      <button class="searchBtn" @click="filterResults">Search</button>
      <button class="searchBtn" @click="clearFilter">Clear</button>
      <span style="font-size:11px;"> Results: {{ Object.keys(filteredList).length }}</span>
      <ul class="pokemonList">
        <h3 v-if="Object.keys(filteredList).length === 0">No Results!</h3>
        <li class="pokemonListItem" v-for="item in filteredList">
            <NuxtLink :to="{ name: 'profile-id' , params: { id: item.name  } }"><img class="pokemonListImg" :src="getPokemonSpriteUrl(item.url)"/><div class="pokemonListName">{{ item.name }}</div></NuxtLink>
        </li>
      </ul>
      </div>
    </div>
</template>