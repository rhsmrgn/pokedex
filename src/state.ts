import { commandExit } from './command_exit.js';
import { commandHelp } from './command_help.js';
import { commandMap } from './command_map.js';
import { commandMapb } from './command_mapb.js';
import { commandExplore } from './command_explore.js';
import { PokeAPI, Pokemon } from './pokeapi.js';
import { stdin as input, stdout as output } from 'node:process';
import { createInterface, type Interface } from 'readline';
import { commandCatch } from './command_catch.js';
import { commandInspect } from './command_inspect.js';
import { commandPokedex } from './command_pokedex.js';

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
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
    map: {
        name: "map",
        description: "Generates a list of the next 20 map locations",
        callback: commandMap,
    },
    mapb: {
        name: "mapb",
        description: "Generates a list of the previous 20 map locations",
        callback: commandMapb,
    },
    explore: {
        name: "explore",
        description: "Generates the pokemon found in a given area",
        callback: commandExplore,
    },
    catch: {
        name: "catch",
        description: "Random chance to catch a pokemon based on its base experience and adds it to your PokeDex on success",
        callback: commandCatch,
    },
    inspect: {
        name: "inspect",
        description: "Inspects the stats of any caught pokemon and will notify the user if the specified pokemon has not been caught",
        callback: commandInspect,
    },
    pokedex: {
        name: "pokedex",
        description: "Returns a list of all pokemon caught",
        callback: commandPokedex,
    }
  };
}

export type State = {
    UI: Interface,
    commands: Record<string, CLICommand>,
    pokeAPI: PokeAPI,
    PokeDex?: Record<string, Pokemon>
}

export function initState() {
    return {
        UI: createInterface({
            input,
            output,
            prompt: "Pokedex > ",
        }),
        commands: getCommands(),
        pokeAPI: new PokeAPI(),
    }
}