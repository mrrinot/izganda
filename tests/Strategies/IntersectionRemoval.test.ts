import { describe, it, expect } from "vitest";
import { parsePrettyBoardString } from "$src/helpers/boardHelpers";
import { getCellCandidates } from "$src/helpers/candidatesHelpers";
import { intersectionRemoval } from "$src/Solver/Strategies/IntersectionRemoval";

const boardStr = `
#                   v these three cells have 1 not possible due to box reduction
· · · | · · · | · · ·
· · · | · · · | · · ·
· 2 · | · · · | · · ·
------+-------+------
6 · · | · 2 · | · · ·
4 · 9 | · · · | · · ·
· · · | · · · | 1 · ·
------+-------+------
· · · | · · 1 | · · ·
· · · | · · · | · 4 ·
· · · | · · · | · 6 ·
`;

describe("IntersectionRemoval strategy", () => {
    it("should restrict candidates", () => {
        const board = parsePrettyBoardString(boardStr);

        expect(getCellCandidates(board.candidates[r1c9])).toMatchInlineSnapshot(`"123456789"`);
        expect(getCellCandidates(board.candidates[r6c8])).toMatchInlineSnapshot(`"235789"`);
        expect(getCellCandidates(board.candidates[r6c9])).toMatchInlineSnapshot(`"23456789"`);

        // Removes the 1
        intersectionRemoval(board);

        // removed 1
        expect(getCellCandidates(board.candidates[r1c9])).toMatchInlineSnapshot(`"23456789"`);

        // 2 should still be there
        expect(getCellCandidates(board.candidates[r6c8])).toMatchInlineSnapshot(`"235789"`);
        expect(getCellCandidates(board.candidates[r6c9])).toMatchInlineSnapshot(`"23456789"`);

        // Removes the 2
        intersectionRemoval(board);

        // removed 2
        expect(getCellCandidates(board.candidates[r6c8])).toMatchInlineSnapshot(`"35789"`);
        expect(getCellCandidates(board.candidates[r6c9])).toMatchInlineSnapshot(`"3456789"`);
    });
});
