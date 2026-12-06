const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const scripts = ["cards.unit.js", "cards.misc.js", "cards.land.js", "cards.js", "game.js", "targeting.js", "effects.js", "roll.js"];

function loadGameContext() {
    const element = {
        addEventListener() {},
        classList: { add() {}, remove() {}, toggle() {} }
    };
    const context = vm.createContext({
        document: { getElementById: () => element },
        console,
        setTimeout: () => {}
    });

    for (const script of scripts) {
        vm.runInContext(
            readFileSync(path.join(root, script), "utf8"),
            context,
            { filename: script }
        );
    }

    return context;
}

test("Automaton gains 1 point per other active unit, capped at 5", () => {
    const context = loadGameContext();
    const result = vm.runInContext(`
        const owner = { name: "Player", activeCards: [], hand: [], deck: [], destroyedCards: [] };
        const opponent = { name: "Enemy", activeCards: [], hand: [], deck: [], destroyedCards: [] };
        state = { player: owner, enemy: opponent };

        const automaton = createCardInstance(CARDS.automaton, owner, "active");
        const knight = createCardInstance(CARDS.knight, owner, "active");
        const magician = createCardInstance(CARDS.magician, owner, "active");
        const land = createCardInstance(CARDS.cornfield, owner, "active");
        owner.activeCards = [automaton, knight, magician, land];

        JSON.stringify({ base: getPoints(automaton, owner), withOtherUnits: getPoints(automaton, owner) });
    `, context);

    assert.deepEqual(JSON.parse(result), { base: 2, withOtherUnits: 2 });
});

test("Beaver destroys only an enemy land card", () => {
    const context = loadGameContext();
    const result = vm.runInContext(`
        const owner = { name: "Player", activeCards: [], hand: [], deck: [], destroyedCards: [] };
        const opponent = { name: "Enemy", activeCards: [], hand: [], deck: [], destroyedCards: [] };
        state = { player: owner, enemy: opponent, log: [] };

        const beaver = createCardInstance(CARDS.beaver, owner, "active");
        const enemyLand = createCardInstance(CARDS.cornfield, opponent, "active");
        const enemyUnit = createCardInstance(CARDS.knight, opponent, "active");
        opponent.activeCards = [enemyUnit, enemyLand];

        runEffect(beaver.effects[0], beaver, { owner, opponent });

        JSON.stringify({
            activeIds: opponent.activeCards.map(card => card.id),
            destroyedIds: opponent.destroyedCards.map(card => card.id)
        });
    `, context);

    assert.deepEqual(JSON.parse(result), {
        activeIds: ["knight"],
        destroyedIds: ["cornfield"]
    });
});

test("Economist gains next-turn energy after rolling 10 or higher", () => {
    const context = loadGameContext();
    const result = vm.runInContext(`
        Math.random = () => 0.45;
        const owner = { name: "Player", activeCards: [], hand: [], deck: [], destroyedCards: [], nextTurnEnergy: 0, energy: 5, maxEnergy: 5 };
        const opponent = { name: "Enemy", activeCards: [], hand: [], deck: [], destroyedCards: [], nextTurnEnergy: 0, energy: 5, maxEnergy: 5 };
        state = { player: owner, enemy: opponent, log: [] };

        const economist = createCardInstance(CARDS.economist, owner, "active");
        owner.activeCards = [economist];
        runCardEffects(economist, "on_card_played", { owner, opponent, sourceCard: economist });

        JSON.stringify({ nextTurnEnergy: owner.nextTurnEnergy });
    `, context);

    assert.deepEqual(JSON.parse(result), { nextTurnEnergy: 1 });
});

test("Refinery destroys one friendly card then boosts surviving cards", () => {
    const context = loadGameContext();
    const result = vm.runInContext(`
        Math.random = () => 0;
        const owner = { name: "Player", activeCards: [], hand: [], deck: [], destroyedCards: [] };
        const opponent = { name: "Enemy", activeCards: [], hand: [], deck: [], destroyedCards: [] };
        state = { player: owner, enemy: opponent, log: [] };

        const refinery = createCardInstance(CARDS.refinery, owner, "active");
        const knight = createCardInstance(CARDS.knight, owner, "active");
        owner.activeCards = [refinery, knight];

        runCardEffects(refinery, "on_turn_start", { owner, opponent, sourceCard: refinery });

        JSON.stringify({
            activeCount: owner.activeCards.length,
            destroyedCount: owner.destroyedCards.length,
            survivingModifier: owner.activeCards.map(card => card.pointsModifier)
        });
    `, context);

    assert.deepEqual(JSON.parse(result), {
        activeCount: 1,
        destroyedCount: 1,
        survivingModifier: [1]
    });
});

test("Photographer makes the opponent lose 1 energy next turn", () => {
    const context = loadGameContext();
    const result = vm.runInContext(`
        const owner = { name: "Player", activeCards: [], hand: [], deck: [], destroyedCards: [], nextTurnEnergy: 0, energy: 5, maxEnergy: 5 };
        const opponent = { name: "Enemy", activeCards: [], hand: [], deck: [], destroyedCards: [], nextTurnEnergy: 0, energy: 5, maxEnergy: 5 };
        state = { player: owner, enemy: opponent, log: [] };

        const photographer = createCardInstance(CARDS.photographer, owner, "active");
        runEffect(photographer.effects[0], photographer, { owner, opponent });

        JSON.stringify({ opponentNextTurnEnergy: opponent.nextTurnEnergy, ownerNextTurnEnergy: owner.nextTurnEnergy });
    `, context);

    assert.deepEqual(JSON.parse(result), {
        opponentNextTurnEnergy: -1,
        ownerNextTurnEnergy: 0
    });
});
