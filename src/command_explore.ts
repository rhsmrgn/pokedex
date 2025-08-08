import { State } from "./state";
import { Location } from "./pokeapi";

export async function commandExplore(state: State, ...args: string[]) {
    const locationName = args[1]; // args[0] is the command
    const location: Location = await state.pokeAPI.fetchLocation(locationName);
    if (!location) throw Error("Location not found");

    console.log(`Exploring ${locationName}...`);
    if (location.pokemon_encounters.length > 0) console.log(`Found Pokemon:`);
    else {
        console.log(`No pokemon found in ${locationName}.`);
        return;
    }

    for (const encounter of location.pokemon_encounters) {
        console.log(`- ${encounter.pokemon.name}`);
    }
}