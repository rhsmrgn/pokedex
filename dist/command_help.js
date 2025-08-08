export async function commandHelp(state) {
    const cmdReg = state.commands;
    console.log("Welcome to the Pokedex!\nUsage:\n");
    for (const K in cmdReg) {
        console.log(`${K}: ${cmdReg[K].description}`);
    }
}
