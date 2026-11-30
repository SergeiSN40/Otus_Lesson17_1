import { sum } from "./sum";
describe( "sum", () => {
    it("Сумма", () => {
        expect(sum(2, 3)).toEqual(5);
    })
    it("Сумма", () => {
        expect(sum(2, 3)).not.toBe(6);
    })
})