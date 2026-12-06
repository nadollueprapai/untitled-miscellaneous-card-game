const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const scripts = ["cards.unit.js", "cards.misc.js", "cards.land.js", "cards.js", "game.js", "targeting.js", "effects.js"];

function getDiscountedCosts(ownerEnergy = 4) {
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
        console,
        ownerEnergy
    });

    for (const script of scripts) {
        vm.runInContext(
            readFileSync(path.join(root, script), "utf8"),
            context,
            { filename: script }
        );
    }

    return JSON.parse(vm.runInContext(`
        const owner = { destroyedCards: [], energy: ownerEnergy };
        const enemy = { destroyedCards: [], energy: 0 };
        state = {
            player: owner,
            enemy,
            eventsPassed: 2,
            currentTurnStats: {
                playerCardsPlayed: 0,
                enemyCardsPlayed: 0,
                playerCardsDrawn: 0,
                enemyCardsDrawn: 0
            },
            lastTurnStats: {
                playerCardsPlayed: 3,
                enemyCardsPlayed: 0,
                playerCardsDrawn: 5,
                enemyCardsDrawn: 0
            },
            stats: {
                playerUnspentEnergyLastTurn: 2,
                enemyUnspentEnergyLastTurn: 0,
                playerTotalUnspentEnergy: 7,
                enemyTotalUnspentEnergy: 0
            },
            turnModifiers: { cardCost: 0 }
        };
        owner.destroyedCards.push({}, {}, {}, {}, {}, {});

        const ids = ["yeti", "bigfoot", "sasquatch", "mothman", "wendigo", "snowman"];
        JSON.stringify(Object.fromEntries(ids.map(id => {
            const card = createCardInstance(CARDS[id], owner);
            return [id, getModifiedCardCost(card)];
        })));
    `, context));
}

test("Mothman cost is capped and does not change when energy is spent", () => {
    assert.equal(getDiscountedCosts(4).mothman, 7);
    assert.equal(getDiscountedCosts(0).mothman, 7);
});

test("cryptid costs decrease by one per matching count", () => {
    assert.deepEqual(getDiscountedCosts(), {
        yeti: 8,
        bigfoot: 7,
        sasquatch: 8,
        mothman: 7,
        wendigo: 5,
        snowman: 5
    });
});
