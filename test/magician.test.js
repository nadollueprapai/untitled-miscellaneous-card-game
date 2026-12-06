 const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const scripts = ["cards.unit.js", "cards.misc.js", "cards.land.js", "cards.js", "game.js", "targeting.js", "effects.js"];

function createGame(turn, handSize, energyAmount = 1) {
    const element = {
        addEventListener() {},
        classList: {
            add() {},
            remove() {},
            toggle() {}
        }
    };
    const context = vm.createContext({
        document: {
            getElementById: () => element
        },
        console
    });

    for (const script of scripts) {
        vm.runInContext(
            readFileSync(path.join(root, script), "utf8"),
            context,
            { filename: script }
        );
    }

    const result = vm.runInContext(`
        const owner = {
            name: "Player",
            deck: [],
            hand: [],
            pendingCards: [],
            activeCards: [],
            destroyedCards: [],
            energy: 0,
            maxEnergy: 2,
            nextTurnEnergy: 0
        };
        const enemy = {
            name: "Opponent",
            deck: [],
            hand: [],
            pendingCards: [],
            activeCards: [],
            destroyedCards: [],
            energy: 0,
            maxEnergy: 2,
            nextTurnEnergy: 0
        };
        const magician = {
            ...CARDS.magician,
            owner,
            zone: "pending",
            instanceId: 1,
            basePoints: CARDS.magician.points,
            pointsModifier: 0,
            pointsBoost: 0,
            animations: []
        };
        magician.effects[0].effects[0].amount = ${energyAmount};

        for (let index = 0; index < ${handSize}; index++) {
            owner.hand.push({ instanceId: index + 2 });
        }
        owner.pendingCards.push(magician);
        state = {
            turn: ${turn},
            player: owner,
            enemy,
            log: []
        };

        moveTarget(magician, "active", "play");
        JSON.stringify({ maxEnergy: owner.maxEnergy, energy: owner.energy });
    `, context);

    return JSON.parse(result);
}

test("Magician increases maximum and current energy on an eligible play", () => {
    assert.deepEqual(createGame(3, 3), { maxEnergy: 3, energy: 1 });
});

test("Magician increases energy when played between event starts", () => {
    assert.deepEqual(createGame(2, 3), { maxEnergy: 3, energy: 1 });
});

test("Permanent energy effects can grant more than 1 energy between event starts", () => {
    assert.deepEqual(createGame(2, 3, 4), { maxEnergy: 6, energy: 4 });
});

test("Magician does not increase energy when fewer than 3 cards remain in hand", () => {
    assert.deepEqual(createGame(3, 2), { maxEnergy: 2, energy: 0 });
});
