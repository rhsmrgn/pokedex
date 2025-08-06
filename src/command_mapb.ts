import { ShallowLocations, GenericResource } from "./pokeapi";
import { State } from "./state";

export async function commandMapb(state: State) {
    let locationList: ShallowLocations;
    if (state.pokeAPI.previous) locationList = await state.pokeAPI.fetchLocations(state.pokeAPI.previous);
    else {
        console.log("You're on the first page");
        return;
    }
    if (locationList) {
        for (const location of locationList) {
            console.log(location.name);
        }
    }
    else throw Error("Previous Location List not found");
}