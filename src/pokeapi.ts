import { URL } from "url";
import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private static _next?: URL;
  private static _previous?: URL;
  #cache: Cache;

  constructor() {
    this.#cache = new Cache(60000); //1 minute cache
  }

  async fetchLocations(pageURL?: string | URL): Promise<ShallowLocations> {
    if (!pageURL) pageURL = `${PokeAPI.baseURL}/location-area`;
    const locationURL = new URL(pageURL);
    
    const cached = this.#cache.get<ShallowLocations>(locationURL.toString());
    if (cached) return cached.val;

    // response.body is going to be some form of {count, next, previous, results[{location, locationurl}]}
    const response = await fetch(locationURL);
    // so use response.json() instead to convert it into something that makes sense
    const responseForm: LocationAreaForm = await response.json();
    if (responseForm) {
        PokeAPI._next = responseForm.next;
        PokeAPI._previous = responseForm.previous;
    }
    else {
        throw Error("Location Area form not found");
    }
    // cache results
    this.#cache.add(locationURL.toString(), responseForm.results);
    if (responseForm.results) return responseForm.results;
    else throw Error("Results not found");
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const locationURL = new URL(`${PokeAPI.baseURL}/location-area/${locationName}`);
    const cached = this.#cache.get<Location>(locationURL.toString());
    if (cached) return cached.val;

    const response = await fetch(locationURL);
    //console.log(response)
    if (!response.ok) throw SyntaxError(`Location not found`);
    const responseForm: Location = await response.json(); 
    if (!responseForm) throw Error("Location not found");

    // cache results
    this.#cache.add(locationURL.toString(), responseForm);
    return responseForm;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const pokemonURL = new URL(`${PokeAPI.baseURL}/pokemon/${pokemonName}`);
    const response = await fetch(pokemonURL);
    if (!response.ok) throw SyntaxError(`Pokemon not found`);
    const pokemonForm: Pokemon = await response.json();
    if (!pokemonForm) throw Error("Pokemon not found");

    // cache results?
    //this.#cache.add(pokemonURL.toString(), pokemonForm);
    return pokemonForm;
  }

  get next() {
    return PokeAPI._next;
  }

  get previous() {
    return PokeAPI._previous;
  }
}

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: Stat[];
  types: Type[];
};

export interface Stat {
  base_stat: number;
  effort: number;
  stat: GenericResource;
}

export interface Type {
  slot: number;
  type: GenericResource
}

export type LocationAreaForm = {
    count: number;
    next?: URL;
    previous?: URL;
    results?: ShallowLocations;
};

export type ShallowLocations = GenericResource[];

export type GenericResource = {
    name: string;
    url: URL;
};

export type Location = {
  id: number
  name: string
  game_index: number
  location: GenericResource
  pokemon_encounters: PokemonEncounter[]
};

export interface VersionDetail {
  rate: number
  version: GenericResource
};

export interface PokemonEncounter {
  pokemon: GenericResource
  version_details: VersionDetail[]
};