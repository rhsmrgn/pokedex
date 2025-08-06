import type { State } from './state.js';

export async function commandHelp(state: State) {
    const cmdReg = state.commands;
    console.log("Welcome to the Pokedex!\nUsage:\n")
    for (const K in cmdReg) {
        console.log(`${K}: ${cmdReg[K].description}`)
    }
}