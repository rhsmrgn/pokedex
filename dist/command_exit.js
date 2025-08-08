export async function commandExit(state) {
    console.log("Closing the Pokedex... Goodbye!");
    state.UI.close();
    process.exit(0);
}
