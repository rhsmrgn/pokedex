import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";
describe.each([
    {
        input: "  hello  world  ",
        expected: ["hello", "world"],
    },
    {
        input: "",
        expected: [],
    },
    {
        input: " DUDE ",
        expected: ["dude"],
    },
    {
        input: "    \n\r",
        expected: [],
    },
    {
        input: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed a convallis elit, non vulputate ex. Duis sed dolor vel turpis tempor sagittis. Fusce at nulla eu dui sollicitudin dapibus ac et urna. Morbi justo velit, aliquam vel ultrices non, aliquet facilisis enim. Mauris vel porttitor quam, vitae facilisis erat. Quisque finibus sodales est non hendrerit. Vivamus placerat pulvinar turpis, venenatis consequat dolor rhoncus non.",
        expected: ["lorem", "ipsum", "dolor", "sit", "amet,", "consectetur", "adipiscing", "elit.", "sed", "a", "convallis", "elit,", "non", "vulputate", "ex.", "duis", "sed", "dolor", "vel", "turpis", "tempor", "sagittis.", "fusce", "at", "nulla", "eu", "dui", "sollicitudin", "dapibus", "ac", "et", "urna.", "morbi", "justo", "velit,", "aliquam", "vel", "ultrices", "non,", "aliquet", "facilisis", "enim.", "mauris", "vel", "porttitor", "quam,", "vitae", "facilisis", "erat.", "quisque", "finibus", "sodales", "est", "non", "hendrerit.", "vivamus", "placerat", "pulvinar", "turpis,", "venenatis", "consequat", "dolor", "rhoncus", "non."]
    }
])("cleanInput($input)", ({ input, expected }) => {
    test(`Expected: ${expected}`, () => {
        const actual = cleanInput(input);
        // The `expect` and `toHaveLength` functions are from vitest
        // they will fail the test if the condition is not met
        expect(actual).toHaveLength(expected.length);
        for (const i in expected) {
            // likewise, the `toBe` function will fail the test if the values are not equal
            expect(actual[i]).toBe(expected[i]);
        }
    });
});
