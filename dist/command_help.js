export function commandHelp(commands) {
    console.log("Welcome to the Pokedex!\nUsage:\n");
    for (const K in commands) {
        console.log(`${K}: ${commands[K].description}`);
    }
}
