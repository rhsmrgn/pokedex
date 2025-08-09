import { State } from "./state";

export async function commandInspect(state: State, ...args: string[]) {
    // early return
    if (!state.PokeDex) {
        console.log(`You have not caught that pokemon`)
        return;
    }
    const pokemonName = args[1] // args[0] is command name
    // now we know the pokedex exits
    if (state.PokeDex[pokemonName]) {
        const pokemon = state.PokeDex[pokemonName];
        console.log(`Name: ${pokemonName}`);
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.height}`);
        console.log(`Stats:`);
        for (const stat of pokemon.stats) {
            console.log(`\t-${stat.stat.name}: ${stat.base_stat}`);
        }
        console.log(`Types:`);
        for (const poketype of pokemon.types) {
            console.log(`\t- ${poketype.type.name}`);
        }
    } else console.log(`You have not caught that pokemon`);
}