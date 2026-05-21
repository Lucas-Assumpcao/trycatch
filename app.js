async function getPokemon(pokemon) {

    try{
        const url = `https://pokeapi.co/api/v2/pokemon/${pokemon}`;
        const pokemonData = await fetch(url);
    console.log(pokemonData);   
    console.log(pokemonData.status);

    if (pokemonData.status !== 200) {
        throw new Error("Pokemon não encontrado");}
        
    } catch (error) {
        alert("Pokemon não encontrado: " + error.name);
    }
}

getPokemon("harry");
