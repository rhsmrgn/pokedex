import { State } from "./state";
import { GenericResource, ShallowLocations } from "./pokeapi";

export async function commandMap(state: State) {
    let locationList : ShallowLocations;
    if (state.pokeAPI.next) locationList = await state.pokeAPI.fetchLocations(state.pokeAPI.next);
    else locationList = await state.pokeAPI.fetchLocations();
    if (locationList) {
        for (const location of locationList) {
            console.log(location.name);
        }
    }
    else throw Error("Location List not found");
}