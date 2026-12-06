const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const scripts = ["cards.unit.js", "cards.misc.js", "cards.land.js", "cards.js", "game.js", "targeting.js", "effects.js"];

test("Investor destroys the hand, draws one card, and gains one next-turn energy", () => {
    const element = {
        addEventListener() {},
        classList: { add() {}, remove() {}, toggle() {} }
    };
    const context = vm.createContext({
        document: { getElementById: () => element },
        setTimeout: () => {},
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
            energy: 3,
            maxEnergy: 3,
            nextTurnEnergy: 0
        };
        const enemy = {
            name: "Opponent",
            deck: [],
            hand: [],
            pendingCards: [],
            activeCards: [],
            destroyedCards: [],
            energy: 3,
            maxEnergy: 3,
            nextTurnEnergy: 0
        };

        for (let index = 0; index < 3; index++) {
            owner.hand.push({
                name: "Hand Card " + index,
                owner,
                zone: "hand",
                instanceId: index + 1,
                effects: [],
                animations: []
            });
            owner.deck.push({
                name: "Deck Card " + index,
                owner,
                zone: "deck",
                instanceId: index + 10,
                effects: [],
                animations: []
            });
        }

        const investor = {
            ...CARDS.investor,
            owner,
            zone: "pending",
            instanceId: 100,
            basePoints: CARDS.investor.points,
            pointsModifier: 0,
            pointsBoost: 0,
            effects: CARDS.investor.effects,
            animations: []
        };
        owner.pendingCards.push(investor);

        state = {
            turn: 1,
            player: owner,
            enemy,
            log: [],
            turnModifiers: {
                energy: { player: 0, enemy: 0 },
                drawCost: 1,
                cardCost: 0,
                drawBonus: 0
            },
            stats: {
                playerCardsDrawn: 0,
                enemyCardsDrawn: 0
            },
            currentTurnStats: {
                playerCardsDrawn: 0,
                enemyCardsDrawn: 0
            }
        };

        moveTarget(investor, "active", "play");
        JSON.stringify({
            handCount: owner.hand.length,
            destroyedCount: owner.destroyedCards.length,
            nextTurnEnergy: owner.nextTurnEnergy,
            drawnCount: owner.hand.length
        });
    `, context);

    assert.deepEqual(JSON.parse(result), {
        handCount: 1,
        destroyedCount: 3,
        nextTurnEnergy: 1,
        drawnCount: 1
    });
});
