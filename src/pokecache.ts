export type CacheEntry<T> = {
    createdAt: number;
    val: T;
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalID: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(interval: number) {
        this.#interval = interval;

        this.#startReapLoop();
    }

    add<T> (key: string, val: T) {
        const entry: CacheEntry<T> = {createdAt: Date.now(), val};
        this.#cache.set(key, entry);
    }

    get<T> (key: string) {
        if (this.#cache.has(key)) return this.#cache.get(key);
        return undefined;
    }

    #reap() {
        this.#cache.forEach(
            (value, key) => {
                const time = Date.now() - value.createdAt;
                if (time > this.#interval) this.#cache.delete(key);
            }
        )
    }

    #startReapLoop() {
        //`this` in setInterval is the global context so we need to resolve that
        const interval = this.#interval;
        this.#reapIntervalID = setInterval(() => this.#reap(), interval);
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalID);
        this.#reapIntervalID = undefined;
    }
}