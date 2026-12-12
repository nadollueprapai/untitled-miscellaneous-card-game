// ==================================================
// GLOBAL VARIABLES
// ==================================================

let nextInstanceId = 1;
let state = null;
const rollResultQueue = [];
let isShowingRollResult = false;
let eventNotificationTimeout = null;

const STARTING_HAND_SIZE = 3;
const CARD_REVEAL_DELAY = 500;
const EVENT_ACTION_DELAY = 450;
const AI_THINK_DELAY = 1000;
const EVENT_NOTIFICATION_DURATION = 3200;
const ROLL_NOTIFICATION_DURATION = 2200;
const EVENT_DURATION_TURNS = 3;
const MIN_EVENTS_PER_BATTLE = 5;
const MAX_EVENTS_PER_BATTLE = 7;

// ==================================================
// HTML REFERENCES
// ==================================================

const elements = {

    startButton: document.getElementById("start-button"),
    mainMenu: document.getElementById("main-menu"),
    gameArea: document.getElementById("game-area"),

    turnValue: document.getElementById("turn-value"),
    energyValue: document.getElementById("energy-value"),
    eventName: document.getElementById("event-name"),
    eventDuration: document.getElementById("event-duration"),
    eventQuote: document.getElementById("event-quote"),
    eventDescription: document.getElementById("event-description"),
    eventDeckValue: document.getElementById("event-deck-value"),
    eventNotification: document.getElementById("event-notification"),
    eventNotificationName: document.getElementById("event-notification-name"),
    eventNotificationQuote: document.getElementById("event-notification-quote"),
    eventNotificationDescription: document.getElementById("event-notification-description"),

    rollResult: document.getElementById("roll-result"),

    playerScore: document.getElementById("player-score"),
    enemyScore: document.getElementById("enemy-score"),
    playerBoardDeckCount: document.getElementById("player-board-deck-count"),
    playerBoardHandCount: document.getElementById("player-board-hand-count"),
    enemyBoardDeckCount: document.getElementById("enemy-board-deck-count"),
    enemyBoardHandCount: document.getElementById("enemy-board-hand-count"),

    playerBoard: document.getElementById("player-board"),
    enemyBoard: document.getElementById("enemy-board"),

    playerHand: document.getElementById("player-hand"),

    drawCardButton: document.getElementById("draw-card-button"),
    endTurnButton: document.getElementById("end-turn-button"),

    battleLog: document.getElementById("battle-log")

};


// ==================================================
// DECK FUNCTIONS
// ==================================================


function createCardInstance(definition, owner, zone = "deck") {
    return {
        instanceId: nextInstanceId++,
        id: definition.id,
        name: definition.name,
        cost: definition.cost,
        basePoints: definition.points,
        costReduction: definition.costReduction,
        category: definition.category || "misc",
        pointsModifier: 0,
        pointsBoost: 0,
        animations: [],
        quote: definition.quote ? definition.quote : "",
        description: definition.description ? definition.description : "No description.",
        effects: (definition.effects || []).map(effect => ({ ...effect })),
        zone: zone,
        owner: owner,
    };
}

function shuffle(array) {

    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];

    }

    return result;

}

function createDeck(owner) {
    const unitCards = Object.values(CARDS).filter(card => card.category === "unit");
    const landCards = Object.values(CARDS).filter(card => card.category === "land");
    const miscCards = Object.values(CARDS).filter(card => card.category === "misc");

    const lowUnits = shuffle(unitCards.filter(card => card.cost >= 1 && card.cost <= 2)).slice(0, 3);
    const midUnits = shuffle(unitCards.filter(card => card.cost >= 3 && card.cost <= 4)).slice(0, 3);
    const highUnits = shuffle(unitCards.filter(card => card.cost >= 5)).slice(0, 1);
    const lands = shuffle(landCards).slice(0, 3);
    const miscellaneous = shuffle(miscCards).slice(0, 5);

    const deckDefinitions = [
        ...lowUnits.flatMap(card => Array(3).fill(card)),
        ...midUnits.flatMap(card => Array(3).fill(card)),
        ...highUnits.flatMap(card => Array(3).fill(card)),
        ...lands.flatMap(card => Array(3).fill(card)),
        ...miscellaneous.flatMap(card => Array(3).fill(card))
    ];

    return shuffle(deckDefinitions.map(definition =>
        createCardInstance(definition, owner, "deck")
    ));
}

function markCardAnimation(card, animation) {
    if (!card.animations.includes(animation)) {
        card.animations.push(animation);
    }
}

function markCardPointsChange(card, change) {
    if (change === 0) return;

    card.animations = card.animations.filter(
        animation => animation !== "points-up" && animation !== "points-down"
    );
    markCardAnimation(card, change > 0 ? "points-up" : "points-down");
}

function delay(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}

function createSide(name) {
    const side = {
        name,
        deck: [],
        hand: [],
        pendingCards: [],
        activeCards: [],
        destroyedCards: [],
        energy: 0,
        maxEnergy: 0,
        nextTurnEnergy: 0
    };

    side.deck = createDeck(side);

    return side;
}

function logDeckComposition(owner) {
    const components = [
        ["low units", card => card.category === "unit" && card.cost >= 1 && card.cost <= 2],
        ["mid units", card => card.category === "unit" && card.cost >= 3 && card.cost <= 4],
        ["high units", card => card.category === "unit" && card.cost >= 5],
        ["lands", card => card.category === "land"],
        ["miscellaneous", card => card.category === "misc"]
    ];

    log(`${owner.name}'s starting deck composition:`);

    for (const [componentName, matchesComponent] of components) {
        const cardCounts = new Map();
        const cards = owner.deck.filter(matchesComponent);

        for (const card of cards) {
            cardCounts.set(card.name, (cardCounts.get(card.name) || 0) + 1);
        }

        const summary = [...cardCounts]
            .map(([name, count]) => `${name} x${count}`)
            .join(", ") || "none";
        if (componentName === "miscellaneous") {
            log(`${componentName} ${cards.length}x: ${summary}`);
        }
    }
}

function drawCards(owner, amount, includeDrawBonus = true) {
    let drawn = 0;
    const totalAmount = amount + (
        includeDrawBonus
            ? state.turnModifiers.drawBonus
            : 0
    );

    for (let i = 0; i < totalAmount; i++) {
        const card = selectTargets(
            {
                owner: "self",
                zones: ["deck"],
                selection: "top",
                count: 1
            },
            {
                owner,
                opponent: getOpponent(owner)
            }
        )[0];

        if (!card) break;

        if (!moveTarget(card, "hand", "draw")) break;
        drawn++;

        if (owner === state.player) {
            state.stats.playerCardsDrawn++;
            state.currentTurnStats.playerCardsDrawn++;
        } else {
            state.stats.enemyCardsDrawn++;
            state.currentTurnStats.enemyCardsDrawn++;
        }
    }

    return drawn;
}

function createEventDeck() {
    const eventCount = MIN_EVENTS_PER_BATTLE + Math.floor(
        Math.random() * (MAX_EVENTS_PER_BATTLE - MIN_EVENTS_PER_BATTLE + 1)
    );
    const availableEvents = shuffle(
        Object.values(EVENTS).map(event => ({ ...event }))
    );

    return availableEvents.slice(0, eventCount);
}

async function drawEvent() {
    const battleState = state;

    const event = state.eventDeck.pop();
    if (!event) return null;

    state.currentEvent = event;
    state.currentEventTurnsRemaining = EVENT_DURATION_TURNS;
    for (const owner of [state.player, state.enemy]) {
        owner.maxEnergy++;
        owner.energy++;
        log(`${owner.name}'s maximum energy increased to ${owner.maxEnergy}.`);
    }
    showEventNotification(event);
    log(`Event: ${event.name}.`);
    await applyEvent(event, false, battleState);
    if (state !== battleState) return event;
    runActiveTrigger("on_event_start");
    return event;
}

function showEventNotification(event) {
    clearTimeout(eventNotificationTimeout);

    elements.eventNotificationName.textContent = event.name;
    elements.eventNotificationQuote.textContent = event.quote
        ? `"${event.quote}"`
        : "";
    elements.eventNotificationDescription.textContent = event.description;

    const notification = elements.eventNotification;
    notification.hidden = false;
    notification.classList.remove("event-notification--show");
    void notification.offsetWidth;
    notification.classList.add("event-notification--show");

    eventNotificationTimeout = setTimeout(() => {
        notification.classList.remove("event-notification--show");
        notification.hidden = true;
    }, EVENT_NOTIFICATION_DURATION);
}

function eventEffectModifyTurn(effect) {
    if (Number.isFinite(effect.energy)) {
        for (const owner of [state.player, state.enemy]) {
            owner.energy = Math.max(0, owner.energy + effect.energy);
            const side = owner === state.player ? "player" : "enemy";
            state.turnModifiers.energy[side] += effect.energy;
        }
    }

    if (Number.isFinite(effect.drawCost)) {
        state.turnModifiers.drawCost = Math.max(
            0,
            state.turnModifiers.drawCost + effect.drawCost
        );
    }

    if (Number.isFinite(effect.cardCost)) {
        state.turnModifiers.cardCost += effect.cardCost;
    }

    if (Number.isFinite(effect.drawBonus)) {
        state.turnModifiers.drawBonus = Math.max(
            0,
            state.turnModifiers.drawBonus + effect.drawBonus
        );
    }

    if (effect.destructionProtection) {
        state.turnModifiers.destructionProtection = true;
    }

    if (effect.suppressEndTurnEffects) {
        state.turnModifiers.suppressEndTurnEffects = true;
    }

    if (effect.eclipseDestruction) {
        state.turnModifiers.eclipseDestruction = true;
    }
}

function getModifiedCardCost(card) {
    const side = card.owner === state.player ? "player" : "enemy";
    let reduction = 0;

    switch (card.costReduction) {
        case "events_passed":
            reduction = state.eventsPassed;
            break;
        case "cards_played_last_turn":
            reduction = state.lastTurnStats[
                side === "player" ? "playerCardsPlayed" : "enemyCardsPlayed"
            ];
            break;
        case "unspent_energy":
            reduction = card.owner.energy;
            break;
        case "unspent_energy_last_turn":
            reduction = state.stats[
                side === "player"
                    ? "playerUnspentEnergyLastTurn"
                    : "enemyUnspentEnergyLastTurn"
            ];
            break;
        case "total_unspent_energy":
            reduction = state.stats[
                side === "player"
                    ? "playerTotalUnspentEnergy"
                    : "enemyTotalUnspentEnergy"
            ];
            break;
        case "cards_drawn_last_turn":
            reduction = state.lastTurnStats[
                side === "player" ? "playerCardsDrawn" : "enemyCardsDrawn"
            ];
            break;
        case "destroyed_cards":
            reduction = card.owner.destroyedCards.length;
            break;
    }

    for (const effect of card.effects || []) {
        if (
            effect.trigger === "on_cost_calculation" &&
            effect.type === "cost_reduction"
        ) {
            if (Number.isFinite(effect.amount)) {
                reduction += effect.amount;
            } else if (effect.amount?.type === "unspent_energy_last_turn") {
                reduction += state.stats[
                    side === "player"
                        ? "playerUnspentEnergyLastTurn"
                        : "enemyUnspentEnergyLastTurn"
                ];
            } else if (effect.amount?.type === "total_unspent_energy") {
                reduction += Math.min(effect.maxReduction ?? Infinity, state.stats[
                    side === "player"
                        ? "playerTotalUnspentEnergy"
                        : "enemyTotalUnspentEnergy"
                ]);
            } else if (effect.amount?.type === "unspent_energy") {
                reduction += card.owner.energy;
            }
        }
    }

    return Math.max(
        0,
        card.cost + state.turnModifiers.cardCost - Math.min(reduction, 5)
    );
}

function createTurnStats() {
    return {
        playerCardsPlayed: 0,
        enemyCardsPlayed: 0,
        playerCardsDrawn: 0,
        enemyCardsDrawn: 0
    };
}

async function eventEffectDrawCards(effect, event, context) {
    const battleState = context.battleState;

    for (const owner of [state.player, state.enemy]) {
        const totalAmount = (effect.amount ?? 1) + state.turnModifiers.drawBonus;

        for (let i = 0; i < totalAmount; i++) {
            if (state !== battleState || drawCards(owner, 1, false) !== 1) {
                break;
            }

            render();
            await delay(EVENT_ACTION_DELAY);
            if (state !== battleState) return;
        }
    }
}

async function eventEffectDestroyRandomCard(effect, event, context) {
    if (effect.zone !== "hand") {
        console.warn("Unsupported event destruction zone:", effect.zone);
        return;
    }

    const battleState = context.battleState;

    for (const owner of [state.player, state.enemy]) {
        for (let i = 0; i < (effect.amount ?? 1); i++) {
            if (state !== battleState) return;

            const card = randomItem(owner.hand);
            if (!card) break;

            moveTarget(card, "destroyed", "event");
            log(`${card.name} was destroyed from ${owner.name}'s hand by ${state.currentEvent.name}.`);
            render();
            await delay(EVENT_ACTION_DELAY);
            if (state !== battleState) return;
        }
    }
}

function eventEffectDestroyChance(effect) {
    const activeCards = [
        ...state.player.activeCards,
        ...state.enemy.activeCards
    ];

    for (const card of activeCards) {
        const roll = rollDie(100);
        const destroyed = roll <= effect.chance;
        showRollResult(roll, 100, state.currentEvent.name, destroyed);

        if (!destroyed) continue;

        if (moveTarget(card, "destroyed", "destroy")) {
            log(`${card.name} was destroyed by ${state.currentEvent.name}.`);
        }
    }
}

async function eventEffectSummonRandomCard(effect, event, context) {
    const battleState = context.battleState;

    for (const owner of [state.player, state.enemy]) {
        if (state !== battleState) return;

        const card = randomItem(owner.hand);
        if (!card) continue;

        if (moveTarget(card, "active", "play")) {
            log(`${card.name} was summoned to ${owner.name}'s board by ${state.currentEvent.name}.`);
            render();
            await delay(EVENT_ACTION_DELAY);
        }
    }
}

async function eventEffectDrawFilteredCards(effect, event, context) {
    const battleState = context.battleState;

    for (const owner of [state.player, state.enemy]) {
        for (let i = 0; i < (effect.amount ?? 1); i++) {
            if (state !== battleState) return;

            const card = selectTargets(
                {
                    owner: "self",
                    zones: ["deck"],
                    selection: "random",
                    count: 1,
                    filter: effect.filter
                },
                {
                    owner,
                    opponent: getOpponent(owner)
                }
            )[0];

            if (!card) break;

            if (moveTarget(card, "hand", "draw") && owner === state.player) {
                state.stats.playerCardsDrawn++;
                state.currentTurnStats.playerCardsDrawn++;
            } else if (card.owner === state.enemy) {
                state.stats.enemyCardsDrawn++;
                state.currentTurnStats.enemyCardsDrawn++;
            }

            render();
            await delay(EVENT_ACTION_DELAY);
        }
    }
}

function eventEffectDestroyRandomUnit(effect, event, context) {
    for (const owner of [state.player, state.enemy]) {
        const units = owner.activeCards.filter(card => card.category === "unit");
        const card = randomItem(units);
        if (!card) continue;

        if (moveTarget(card, "destroyed", "destroy")) {
            log(`${card.name} was destroyed by ${state.currentEvent.name}.`);
        }
    }
}

function eventEffectLunarEclipse() {
    for (const owner of [state.player, state.enemy]) {
        const cards = [...owner.activeCards];
        if (cards.length === 0) continue;

        const roll = rollDie(100);
        const destroyed = roll <= 50;
        showRollResult(roll, 100, state.currentEvent.name, destroyed);

        if (!destroyed) continue;

        const card = randomItem(cards);
        if (moveTarget(card, "destroyed", "destroy")) {
            log(`${card.name} was destroyed by ${state.currentEvent.name}.`);
        }
    }
}

async function eventEffectSetHandSize(effect, event, context) {
    const battleState = context.battleState;

    for (const owner of [state.player, state.enemy]) {
        while (owner.hand.length < effect.handSize && owner.deck.length > 0) {
            if (state !== battleState || drawCards(owner, 1) === 0) break;
            render();
            await delay(EVENT_ACTION_DELAY);
            if (state !== battleState) return;
        }

        while (owner.hand.length > effect.handSize) {
            if (state !== battleState) return;

            const card = randomItem(owner.hand);
            moveTarget(card, "destroyed", "event");
            log(`${card.name} was destroyed from ${owner.name}'s hand by ${state.currentEvent.name}.`);
            render();
            await delay(EVENT_ACTION_DELAY);
            if (state !== battleState) return;
        }
    }
}

const EVENT_EFFECT_HANDLERS = {
    modify_turn: eventEffectModifyTurn,
    draw_cards: eventEffectDrawCards,
    draw_filtered_cards: eventEffectDrawFilteredCards,
    summon_random_card: eventEffectSummonRandomCard,
    destroy_random_card: eventEffectDestroyRandomCard,
    destroy_random_unit: eventEffectDestroyRandomUnit,
    destroy_chance: eventEffectDestroyChance,
    set_hand_size: eventEffectSetHandSize
};

async function applyEvent(event, persistentOnly = false, battleState = state) {
    const context = {
        owner: state.player,
        opponent: state.enemy,
        sourceCard: event,
        battleState
    };

    function hasPersistentEffect(effect) {
        return effect.type === "modify_turn" ||
            (
                effect.type === "multiple" &&
                (effect.effects || []).some(hasPersistentEffect)
            );
    }

    async function resolveEffect(effect) {
        if (state !== battleState) return;

        if (persistentOnly && !hasPersistentEffect(effect)) {
            return;
        }

        if (!effectConditionMet(effect.condition, event, context)) {
            context.previousEffect = null;
            return;
        }

        if (effect.type === "multiple") {
            for (const nestedEffect of effect.effects || []) {
                await resolveEffect(nestedEffect);
            }
            return;
        }

        const handler = EVENT_EFFECT_HANDLERS[effect.type];
        const result = handler
            ? handler(effect, event, context)
            : runEffect(effect, event, context);
        const resolvedResult = await result;
        if (state !== battleState) return;

        context.previousEffect = {
            type: effect.type,
            result: resolvedResult
        };
    }

    for (const effect of event.effects || []) {
        await resolveEffect(effect);
        if (state !== battleState) return;
    }
}

async function startTurn(turn) {
    const battleState = state;
    if (state.turn > 0) {
        state.lastTurnStats = { ...state.currentTurnStats };
    }
    state.currentTurnStats = createTurnStats();
    state.turn = turn;
    state.turnModifiers = {
        energy: {
            player: 0,
            enemy: 0
        },
        drawCost: 1,
        cardCost: 0,
        drawBonus: 0,
        destructionProtection: false,
        suppressEndTurnEffects: false,
        eclipseDestruction: false
    };

    for (const owner of [state.player, state.enemy]) {
        owner.energy = owner.maxEnergy + owner.nextTurnEnergy;
        owner.nextTurnEnergy = 0;
    }

    state.phase = "resolving";
    if (state.currentEventTurnsRemaining > 0) {
        await applyEvent(state.currentEvent, true, battleState);
    } else {
        await drawEvent();
    }
    if (state !== battleState) return;

    if (state.turnModifiers.eclipseDestruction) {
        eventEffectLunarEclipse();
    }

    state.phase = "player";
    runActiveTrigger("on_turn_start");

    setMessage(
        `Turn ${state.turn}: You have ${state.player.energy} energy. Select cards to play.`
    );
}


function drawCardForEnergy(owner) {
    const cost = state.turnModifiers.drawCost;
    if (owner.energy < cost || owner.deck.length === 0) return false;

    if (drawCards(owner, 1) === 0) return false;
    owner.energy -= cost;
    log(`${owner.name} spent ${cost} energy to draw a card.`);
    return true;
}
// ==================================================
// PLAYER AND OPPONENT REFERENCES
// ==================================================

function getOpponent(owner) {

    return owner === state.player
        ? state.enemy
        : state.player;

}


// ==================================================
// LOGGING AND MESSAGES
// ==================================================

function log(message) {

    state.log.push(message);

    if (state.log.length > 50) {
        state.log.shift();
    }

}

function showRollResult(result, sides, sourceName, successful) {
    rollResultQueue.push({ result, sides, sourceName, successful });

    if (!isShowingRollResult) {
        showNextRollResult();
    }
}

function showNextRollResult() {
    const roll = rollResultQueue.shift();
    if (!roll) {
        isShowingRollResult = false;
        elements.rollResult.hidden = true;
        elements.rollResult.classList.remove("roll-result--show");
        return;
    }

    isShowingRollResult = true;
    elements.rollResult.textContent =
        `${roll.sourceName}: d${roll.sides} — ${roll.result}`;
    elements.rollResult.hidden = false;
    elements.rollResult.classList.remove(
        "roll-result--show",
        "roll-result--success",
        "roll-result--failure"
    );
    void elements.rollResult.offsetWidth;
    elements.rollResult.classList.add(
        roll.successful ? "roll-result--success" : "roll-result--failure"
    );
    elements.rollResult.classList.add("roll-result--show");

    setTimeout(() => {
        showNextRollResult();
    }, ROLL_NOTIFICATION_DURATION);
}


function setMessage(message) {

    state.message = message;

}


// ==================================================
// START BATTLE
// ==================================================

async function createBattle() {
    nextInstanceId = 1;
    const eventDeck = createEventDeck();

    state = {

        turn: 0,

        maxTurns: eventDeck.length * EVENT_DURATION_TURNS,

        phase: "resolving",

        status: "playing",

        message: "Your turn. Play cards, then end your turn.",

        player: createSide("You"),

        enemy: createSide("Opponent"),

        stats: {
            playerCardsPlayed: 0,
            enemyCardsPlayed: 0,

            playerCardsDrawn: 0,
            enemyCardsDrawn: 0,

            totalCardsPlayed: 0,

            playerUnspentEnergyLastTurn: 0,
            enemyUnspentEnergyLastTurn: 0,
            playerTotalUnspentEnergy: 0,
            enemyTotalUnspentEnergy: 0
        },
        currentTurnStats: createTurnStats(),
        lastTurnStats: createTurnStats(),
        eventsPassed: 0,

        playOrder: [],

        log: [],

        eventDeck,
        currentEvent: null,
        currentEventTurnsRemaining: 0,
        turnModifiers: {
            energy: {
                player: 0,
                enemy: 0
            },
            drawCost: 1,
            cardCost: 0,
            drawBonus: 0,
            destructionProtection: false,
            suppressEndTurnEffects: false,
            eclipseDestruction: false
        }
        
    };

    logDeckComposition(state.player);
    logDeckComposition(state.enemy);

    // Both players draw their starting hands.
    for (let i = 0; i < STARTING_HAND_SIZE; i++) {

        drawCards(state.player, 1);

        drawCards(state.enemy, 1);

    }


    log("Battle started. Both sides drew 3 cards.");

    elements.gameArea.classList.remove("hidden");
    elements.mainMenu.classList.add("hidden");
    elements.startButton.textContent = "Restart Battle";

    render();

    const battleState = state;
    await startTurn(1);
    if (state === battleState) render();

}


// ==================================================
// PLAY CARD
// ==================================================

function playCard(owner, handIndex) {

    const card = owner.hand[handIndex];

    if (!card) return false;

    if (state.status !== "playing") return false;

    const cost = getModifiedCardCost(card);
    if (owner.energy < cost) return false;


    if (owner === state.player && state.phase !== "player") {
        return false;
    }

    if (owner === state.enemy && state.phase !== "enemy") {
        return false;
    }

    // Pay energy cost.
    owner.energy -= cost;

    if (!moveTarget(card, "pending", "queue")) {
        owner.energy += cost;
        return false;
    }

    log(
        `${owner.name} committed ${card.name} (cost ${cost}, points ${card.basePoints}).`
    );

    return true;

}


// ==================================================
// AI CARD SELECTION
// ==================================================

function chooseEnemyCard() {

    const affordable = state.enemy.hand

        .map((card, index) => ({ card, index }))

        .filter(
            entry => getModifiedCardCost(entry.card) <= state.enemy.energy
        );


    if (affordable.length === 0) {
        return null;
    }


    const effectValue = {

        destroy_card: 5,

        transfer_power: 4,

        draw_cards: 3,

        reduce_power: 3,

        scale_power: 2

    };


    affordable.sort((a, b) => {

        function getScore(entry) {

            const bonus = entry.card.effects.reduce(
                (sum, effect) => sum + (effectValue[effect.type] || 0),
                0
            );

            return (
                (entry.card.basePoints + bonus) /
                Math.max(1, getModifiedCardCost(entry.card))
            );

        }

        return getScore(b) - getScore(a);

    });


    // Pick randomly between the two best options.
    const topChoices = affordable.slice(
        0,
        Math.min(2, affordable.length)
    );

    return randomItem(topChoices);

}


// ==================================================
// ENEMY TURN
// ==================================================

async function enemyTurn() {
    const turnState = state;

    state.phase = "enemy";

    setMessage("Opponent's turn...");

    render();

    await delay(AI_THINK_DELAY);
    if (state !== turnState || state.status !== "playing") return;

    let safetyCounter = 0;


    while (state.enemy.energy > 0 && safetyCounter < 50) {

        const choice = chooseEnemyCard();

        if (!choice) {
            if (drawCardForEnergy(state.enemy)) {
                safetyCounter++;
                continue;
            }
            break;
        }

        if (!playCard(state.enemy, choice.index)) {
            break;
        }

        safetyCounter++;

    }

    
    await revealPendingCards();
}

async function revealPendingCards() {
    const resolvingState = state;
    const playerPoints = getTotalPoints(state.player);
    const enemyPoints = getTotalPoints(state.enemy);
    const firstSide = playerPoints >= enemyPoints ? state.player : state.enemy;
    const secondSide = firstSide === state.player ? state.enemy : state.player;
    const revealQueue = [
        ...firstSide.pendingCards.map(card => ({ card, owner: firstSide })),
        ...secondSide.pendingCards.map(card => ({ card, owner: secondSide }))
    ];

    state.phase = "resolving";
    setMessage(`${firstSide.name} is leading and reveals cards first.`);
    render();

    async function revealNextCard(index) {
        if (state !== resolvingState || state.status !== "playing") return;

        if (index >= revealQueue.length) {
            await finishTurnResolution();
            return;
        }

        const { card, owner } = revealQueue[index];
        if (moveTarget(card, "active", "play")) {
            state.playOrder.push({ card, owner });

            if (owner === state.player) {
                state.stats.playerCardsPlayed++;
                state.currentTurnStats.playerCardsPlayed++;
            } else {
                state.stats.enemyCardsPlayed++;
                state.currentTurnStats.enemyCardsPlayed++;
            }
            state.stats.totalCardsPlayed++;

            log(
                `${owner.name} revealed ${card.name} (cost ${
                    getModifiedCardCost(card)
                }, points ${card.basePoints}).`
            );
            notifyCardPlayed(card, owner);
        }

        render();
        await delay(CARD_REVEAL_DELAY);
        await revealNextCard(index + 1);
    }

    await revealNextCard(0);
}

async function finishTurnResolution() {
    log("Opponent ended its turn.");

    if (!state.turnModifiers.suppressEndTurnEffects) {
        runActiveTrigger("on_turn_end");
    }

    if (state.currentEvent?.id === "overpopulation") {
        eventEffectDestroyRandomUnit(
            { amount: 1 },
            state.currentEvent,
            { battleState: state }
        );
    }

    state.currentEventTurnsRemaining = Math.max(
        0,
        state.currentEventTurnsRemaining - 1
    );
    if (state.currentEventTurnsRemaining === 0) {
        state.eventsPassed++;
        runActiveTrigger("on_event_end");
    }

    state.stats.playerUnspentEnergyLastTurn = state.player.energy;
    state.stats.enemyUnspentEnergyLastTurn = state.enemy.energy;
    state.stats.playerTotalUnspentEnergy += state.player.energy;
    state.stats.enemyTotalUnspentEnergy += state.enemy.energy;

    // Check whether the battle is over.
    if (state.turn >= state.maxTurns) {

        finishBattle();

        return;

    }


    const battleState = state;
    await startTurn(state.turn + 1);
    if (state === battleState) render();

}


// ==================================================
// END PLAYER TURN
// ==================================================

async function endPlayerTurn() {

    if (!state) return;

    if (state.status !== "playing") return;

    if (state.phase !== "player") return;


    state.phase = "enemy";

    setMessage("Opponent is choosing cards...");

    log("You ended your turn.");

    render();


    await enemyTurn();

}


// ==================================================
// FINISH BATTLE
// ==================================================

function finishBattle() {

    state.status = "finished";

    state.phase = "finished";


    const playerPoints = getTotalPoints(state.player);

    const enemyPoints = getTotalPoints(state.enemy);


    let result;


    if (playerPoints > enemyPoints) {

        result = "You win!";

    } else if (enemyPoints > playerPoints) {

        result = "Opponent wins.";

    } else {

        result = "The battle is a draw.";

    }


    setMessage(
        `${result} Final score: You ${playerPoints} — Opponent ${enemyPoints}.`
    );


    log(
        `Battle finished. ${result} Final score: ${playerPoints} to ${enemyPoints}.`
    );


    elements.startButton.textContent = "Play Again";


    render();

}


// ==================================================
// HTML SAFETY
// ==================================================

function escapeHtml(value) {

    return String(value)

        .replaceAll("&", "&amp;")

        .replaceAll("<", "&lt;")

        .replaceAll(">", "&gt;")

        .replaceAll('"', "&quot;")

        .replaceAll("'", "&#039;");

}


// ==================================================
// CARD DISPLAY
// ==================================================

function cardMarkup(card, owner, options = {}) {

    const points = getPoints(card, owner);
    const cost = card.zone === "hand"
        ? getModifiedCardCost(card)
        : card.cost;

    if (card.lastRenderedPoints !== undefined) {
        card.animations = card.animations.filter(
            animation => animation !== "points-up" && animation !== "points-down"
        );
        markCardPointsChange(card, points - card.lastRenderedPoints);
    }
    card.lastRenderedPoints = points;

    const animations = [
        ...new Set([
            ...card.animations,
            ...(card.destroying ? ["destroyed"] : [])
        ])
    ]
        .map(animation => `card-anim--${animation}`)
        .join(" ");
    card.animations.length = 0;

    const cardClass = options.playable
        ? `card playable ${animations}`
        : `card ${animations}`;


    const disabled = options.disabled
        ? "disabled"
        : "";


    const buttonStart = options.playable

        ? `<button
                type="button"
                class="${cardClass}"
                data-card-index="${options.index}"
                ${disabled}
            >`

        : `<div class="${cardClass}">`;


    const buttonEnd = options.playable
        ? "</button>"
        : "</div>";


    return `

        ${buttonStart}
            <!--
            <span class="card-id">
                ${escapeHtml(card.id)}
            </span>
            -->

            <span
                class="card-category card-category--${escapeHtml(card.category || "misc")}"
                title="${escapeHtml(card.category || "misc")} card"
                aria-label="${escapeHtml(card.category || "misc")} card"
            ></span>

            <span class="card-name">
                ${escapeHtml(card.name)}
            </span>

            <span class="card-quote">
                ${escapeHtml(`"${card.quote}"`) || "\"-\""}
            </span>

            <span class="card-description">
                ${escapeHtml(card.description)}
            </span>

            <span class="card-stats">

                <div>${cost} Energy</div>
            
                <!--
                <span>Base: ${card.basePoints}</span>
                -->
            
                <strong>${points} Points</strong>
            
            </span>

        ${buttonEnd}

    `;

}


// ==================================================
// RENDER BATTLE BOARDS
// ==================================================

function renderBoard(owner, container) {

    const cardsToRender = [
        ...owner.activeCards,
        ...owner.destroyedCards.filter(
            card => card.destroying && !card.destroyedFromHand
        )
    ];

    if (cardsToRender.length === 0) {

        container.innerHTML = `
            <p class="empty-state">
                No cards played yet.
            </p>
        `;

        return;

    }


    container.innerHTML = cardsToRender

        .map(card => cardMarkup(card, owner))

        .join("");

}


// ==================================================
// RENDER PLAYER HAND
// ==================================================

function renderHand() {

    const canPlay = (
        state.status === "playing" &&
        state.phase === "player"
    );

    const cardsToRender = [
        ...state.player.hand,
        ...state.player.destroyedCards.filter(
            card => card.destroying && card.destroyedFromHand
        )
    ];

    if (cardsToRender.length === 0) {

        elements.playerHand.innerHTML = `
            <p class="empty-state">
                Your hand is empty.
            </p>
        `;

        return;

    }


    elements.playerHand.innerHTML = cardsToRender

        .map((card, index) => {
            if (card.zone !== "hand") {
                return cardMarkup(card, state.player);
            }

            const disabled = (
                !canPlay ||
                getModifiedCardCost(card) > state.player.energy
            );


            return cardMarkup(card, state.player, {

                playable: true,

                disabled,

                index

            });

        })

        .join("");

}


// ==================================================
// RENDER BATTLE LOG
// ==================================================

function renderLog() {

    elements.battleLog.innerHTML = state.log

        .map(message => `<li>${escapeHtml(message)}</li>`)

        .join("");

}


// ==================================================
// RENDER EVERYTHING
// ==================================================

function render() {

    if (!state) return;


    elements.turnValue.textContent =
        `${state.turn} / ${state.maxTurns}`;


    elements.energyValue.textContent =
        `${state.player.energy} / ${state.player.maxEnergy}`;

    elements.eventName.textContent =
        state.currentEvent?.name ?? "No event";

    elements.eventDuration.textContent = state.currentEvent
        ? `${state.currentEventTurnsRemaining} turns remaining`
        : "";

    elements.eventQuote.textContent = state.currentEvent?.quote
        ? `"${state.currentEvent.quote}"`
        : "";

    elements.eventDescription.textContent =
        state.currentEvent?.description ?? "";

    elements.eventDeckValue.textContent =
        String(state.eventDeck.length);


    elements.playerScore.textContent =
        String(getTotalPoints(state.player));


    elements.enemyScore.textContent =
        String(getTotalPoints(state.enemy));

    elements.playerBoardDeckCount.textContent =
        String(state.player.deck.length);

    elements.playerBoardHandCount.textContent =
        String(state.player.hand.length);

    elements.enemyBoardDeckCount.textContent =
        String(state.enemy.deck.length);

    elements.enemyBoardHandCount.textContent =
        String(state.enemy.hand.length);


    renderBoard(state.player, elements.playerBoard);

    renderBoard(state.enemy, elements.enemyBoard);

    renderHand();

    renderLog();


    elements.endTurnButton.disabled = (

        state.status !== "playing" ||
        state.phase !== "player"

    );

    elements.drawCardButton.disabled = (
        state.status !== "playing" ||
        state.phase !== "player" ||
        state.player.energy < state.turnModifiers.drawCost ||
        state.player.deck.length === 0
    );

    elements.drawCardButton.textContent =
        `Draw card (${state.turnModifiers.drawCost} energy)`;


    elements.endTurnButton.textContent =

        state.status === "finished"
            ? "Battle Finished"
            : "End Turn";

}


// ==================================================
// EVENT LISTENERS
// ==================================================

elements.startButton.addEventListener(
    "click",
    createBattle
);


elements.endTurnButton.addEventListener(
    "click",
    endPlayerTurn
);

elements.drawCardButton.addEventListener(
    "click",
    () => {
        if (!state || state.status !== "playing" || state.phase !== "player") {
            return;
        }

        if (drawCardForEnergy(state.player)) {
            setMessage(
                `You drew a card. You have ${state.player.energy} energy remaining.`
            );
            render();
        }
    }
);


elements.playerHand.addEventListener(
    "click",
    event => {

        const button = event.target.closest(
            "button[data-card-index]"
        );

        if (!button) return;

        if (!state) return;

        if (state.status !== "playing") return;

        if (state.phase !== "player") return;


        const index = Number(button.dataset.cardIndex);


        if (!Number.isInteger(index)) return;


        if (playCard(state.player, index)) {

            setMessage(
                `Card committed. You have ${state.player.energy} energy remaining.`
            );

            render();

        }

    }
);