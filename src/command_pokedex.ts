import { State } from "./state";

export async function commandPokedex(state: State) {
    // early return
    if (!state.PokeDex) {
        console.log(`No Pokemon caught yet!`);
        return;
    }
    console.log(`Your Pokedex:`)
    for (const pokemonName in state.PokeDex) {
        console.log(`\t- ${pokemonName}`)
    }
}