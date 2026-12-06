const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const scripts = ["cards.unit.js", "cards.misc.js", "cards.land.js", "cards.js", "game.js", "targeting.js", "effects.js"];

function createDeckSnapshot() {
    const element = {
        addEventListener() {},
        classList: { add() {}, remove() {}, toggle() {} }
    };
    const context = vm.createContext({
        document: { getElementById: () => element },
        console
    });

    for (const script of scripts) {
        vm.runInContext(
            readFileSync(path.join(root, script), "utf8"),
            context,
            { filename: script }
        );
    }

    return JSON.parse(vm.runInContext(`
        const owner = { deck: [], hand: [], activeCards: [], destroyedCards: [] };
        JSON.stringify(createDeck(owner).map(card => ({ id: card.id, category: card.category, cost: card.cost })));
    `, context));
}

function countDistinct(cards, predicate) {
    return new Set(cards.filter(predicate).map(card => card.id)).size;
}

function countCopies(cards, predicate) {
    const copies = new Map();
    for (const card of cards.filter(predicate)) {
        copies.set(card.id, (copies.get(card.id) || 0) + 1);
    }
    return copies;
}

test("starting deck contains 45 balanced cards", () => {
    const deck = createDeckSnapshot();

    assert.equal(deck.length, 45);

    const lowUnits = deck.filter(card => card.category === "unit" && card.cost >= 1 && card.cost <= 2);
    const midUnits = deck.filter(card => card.category === "unit" && card.cost >= 3 && card.cost <= 4);
    const highUnits = deck.filter(card => card.category === "unit" && card.cost >= 5);
    const lands = deck.filter(card => card.category === "land");
    const miscellaneous = deck.filter(card => card.category === "misc");

    assert.equal(lowUnits.length, 9);
    assert.equal(countDistinct(deck, card => card.category === "unit" && card.cost >= 1 && card.cost <= 2), 3);
    assert.equal(midUnits.length, 9);
    assert.equal(countDistinct(deck, card => card.category === "unit" && card.cost >= 3 && card.cost <= 4), 3);
    assert.equal(highUnits.length, 3);
    assert.equal(countDistinct(deck, card => card.category === "unit" && card.cost >= 5), 1);
    assert.equal(lands.length, 9);
    assert.equal(countDistinct(deck, card => card.category === "land"), 3);
    assert.equal(miscellaneous.length, 15);
    assert.equal(countDistinct(deck, card => card.category === "misc"), 5);

    for (const [id, count] of countCopies(deck, () => true)) {
        assert.equal(count, 3, `${id} should have exactly 3 copies`);
    }
});
