import { describe, it, expect } from "vitest";
import { parsePrettyBoardString } from "$src/helpers/boardHelpers";
import { hiddenSingle } from "$src/Solver/Strategies/HiddenSingle";

const boardStr = `
#   v hidden 1 here
7 2 · | · 9 6 | · · 3
· · · | 1 · 5 | · · ·
· 8 · | · · 4 | 1 2 ·
------+-------+------
· · · | · · · | · 6 ·
1 · 6 | 5 · 3 | 8 · 7
· 4 · | · · · | · · ·
------+-------+------
· 3 · | 8 · · | · 9 ·
· · · | 7 · 2 | · · ·
2 · · | 4 3 · | · 1 8 
`;

describe("HiddenSingle strategy", () => {
    it("should find the first hidden single", () => {
        const board = parsePrettyBoardString(boardStr);

        const move = hiddenSingle(board);

        expect(move).toMatchInlineSnapshot(`
          {
            "clue": 1,
            "index": 2,
            "strategy": "Hidden Single",
          }
        `);

        expect(board.clues[2]).toMatchInlineSnapshot(`1`);
    });
});
