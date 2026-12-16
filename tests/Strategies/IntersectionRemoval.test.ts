import { describe, it, expect } from "vitest";
import { parsePrettyBoardString } from "$src/helpers/boardHelpers";
import { getCellCandidates } from "$src/helpers/candidatesHelpers";
import { intersectionRemoval } from "$src/Solver/Strategies/IntersectionRemoval";

const boardStr = `
#                   v these three cells have 1 not possible due to box reduction
· · · | · · · | · · ·
· · · | · · · | · · ·
· · · | · · · | · · ·
------+-------+------
· · · | · · · | · · ·
· · · | · · · | · · ·
· · · | · · · | 1 · ·
------+-------+------
· · · | · · 1 | · · ·
· · · | · · · | · 4 ·
· · · | · · · | · 2 ·
`;

describe("IntersectionRemoval strategy", () => {
    it("should restrict candidates", () => {
        const board = parsePrettyBoardString(boardStr);

        expect(getCellCandidates(board.candidates[r1c9])).toMatchInlineSnapshot(`"123456789"`);

        const move = intersectionRemoval(board);

        expect(move).toMatchInlineSnapshot(`
          {
            "clue": null,
            "index": null,
            "strategy": "Intersection Removal",
          }
        `);

        expect(getCellCandidates(board.candidates[r1c9])).toMatchInlineSnapshot(`"23456789"`);
    });
});
