import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { getCommands } from './commands.js';

const CMDREG = getCommands();

export function cleanInput(input: string): string[] {
    return input.toLowerCase().split(/\s+/).filter(Boolean);
}

export function startREPL() {
    const ui = readline.createInterface({
        input,
        output,
        prompt: "Pokedex > ",
    })
    ui.prompt();
    ui.on("line", 
        (input) => {
            const clInput = cleanInput(input);
            if (clInput.length < 1) {
                ui.prompt();
                return;
            }
            else {
                CMDREG[clInput[0]].callback(CMDREG);
                ui.prompt();
                return;
            }
        }
    );
}
