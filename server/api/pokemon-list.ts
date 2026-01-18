export default defineEventHandler(async (event) => {
    const query = getQuery(event)
    let {results: pokemonList} : any = await $fetch('https://pokeapi.co/api/v2/pokemon?limit=60&offset=0.');
    return {
        data: pokemonList
    }
})