//import { stdin as input, stdout as output } from 'node:process';
import { type State, initState } from "./state.js";

export function cleanInput(input: string): string[] {
    return input.toLowerCase().split(/\s+/).filter(Boolean);
}

export function startREPL() {
    const state: State = initState();
    state.UI.prompt();
    state.UI.on("line", 
        async (input) => {
            const clInput = cleanInput(input);
            if (clInput.length < 1) {
                state.UI.prompt();
                return;
            }
            else {
                if (!state.commands[clInput[0]]) state.UI.write(`Unknown command: "${clInput[0]}". Type "help" for a list of commands.`);
                try {
                    await state.commands[clInput[0]].callback(state, ...clInput)
                } catch (e) {
                    if (e instanceof SyntaxError) console.log(`Invalid input found`);
                    else console.log(e);
                }
                state.UI.prompt();
                return;
            }
        }
    );
}
