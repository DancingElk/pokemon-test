export default defineEventHandler(async (event) => {
    const query = getQuery(event)
    let  pokemonData: any = await $fetch('https://pokeapi.co/api/v2/pokemon/' + query.name)
    pokemonData.abilities_list = formatAbilities(pokemonData);
    return {
        data: pokemonData
    }
})

//take list of pokemon abilities concat them into an array, uppercase the abilities first letter then fromat them into a string of a comma delimited list.
const formatAbilities = (pokemonData:any) => {
    let pokemonAbilitiesList: string[] = [];
    const pokemonAbilities = pokemonData.abilities
    for (const property in pokemonAbilities) {
        pokemonAbilitiesList.push(String(pokemonAbilities[property].ability.name).charAt(0).toUpperCase() + String(pokemonAbilities[property].ability.name).slice(1));
    }
    return pokemonAbilitiesList.join(", ");
}