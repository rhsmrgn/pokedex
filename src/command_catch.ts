import { State } from "./state";

export async function commandCatch(state: State, ...args: string[]) {
    const pokemonName = args[1] // args[0] is the command itself
    const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
    if (!pokemon) throw Error(`Pokemon not found`);

    console.log(`Throwing a Pokeball at ${pokemonName}...`)
    const rate = 500 * Math.random();
    if (rate >= pokemon.base_experience) {
        console.log(`${pokemonName} was caught!`);
        if (!state.PokeDex) state.PokeDex = {}
        state.PokeDex[pokemonName] = pokemon;
    } else console.log(`${pokemonName} escaped!`);
}