import { commandExit } from './command_exit.js';
import { commandHelp } from './command_help.js';
import { stdin as input, stdout as output } from 'node:process';
import { createInterface, type Interface } from 'readline';

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State) => void;
};

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
        name: "exit",
        description: "Exits the pokedex",
        callback: commandExit,
    },
    help: {
        name: "help",
        description: "Prints help information",
        callback: commandHelp,
    },
  };
}

export type State = {
    UI: Interface,
    commands: Record<string, CLICommand>,
}

export function initState() {
    return {
        UI: createInterface({
            input,
            output,
            prompt: "Pokedex > ",
        }),
        commands: getCommands()
    }
}