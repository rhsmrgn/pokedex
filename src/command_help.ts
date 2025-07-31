import type { CLICommand } from './commands.js';

export function commandHelp(commands: Record<string, CLICommand>) {
    console.log("Welcome to the Pokedex!\nUsage:\n")
    for (const K in commands) {
        console.log(`${K}: ${commands[K].description}`)
    }
}