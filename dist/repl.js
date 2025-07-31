//import { stdin as input, stdout as output } from 'node:process';
import { initState } from "./state.js";
export function cleanInput(input) {
    return input.toLowerCase().split(/\s+/).filter(Boolean);
}
export function startREPL() {
    const state = initState();
    state.UI.prompt();
    state.UI.on("line", async (input) => {
        const clInput = cleanInput(input);
        if (clInput.length < 1) {
            state.UI.prompt();
            return;
        }
        else {
            if (!state.commands[clInput[0]])
                state.UI.write(`Unknown command: "${clInput[0]}". Type "help" for a list of commands.`);
            try {
                state.commands[clInput[0]].callback(state);
            }
            catch (e) {
                console.log(e);
            }
            state.UI.prompt();
            return;
        }
    });
}
