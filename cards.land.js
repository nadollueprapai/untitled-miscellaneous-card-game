// Land card definitions.
const LAND_CARDS = {
    "cornfield": {
        "id": "cornfield",
        "name": "Cornfield",
        "cost": 2,
        "points": 0,
        "quote": "",
        "description": "Start of turn: 25% chance to gain 1 energy for this turn.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "modify_energy",
                "amount": 1,
                "duration": "this_turn",
                "condition": {
                    "type": "roll",
                    "sides": 20,
                    "operator": "lte",
                    "value": 5
                }
            }
        ],
        "category": "land"
    },
    "misty_mountain": {
        "id": "misty_mountain",
        "name": "Misty Mountain",
        "cost": 5,
        "points": 0,
        "quote": "",
        "description": "When you play a card: Give that card 1 point.",
        "effects": [
            {
                "trigger": "on_card_played",
                "type": "add_points",
                "amount": 1,
                "target": "played_card"
            }
        ],
        "category": "land"
    },
    "mines": {
        "id": "mines",
        "name": "Mines",
        "cost": 3,
        "points": 0,
        "quote": "",
        "description": "Start of turn: 25% chance to draw a card.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "draw_cards",
                "amount": 1,
                "condition": {
                    "type": "roll",
                    "sides": 20,
                    "operator": "lte",
                    "value": 5
                }
            }
        ],
        "category": "land"
    },
    "observatory": {
        "id": "observatory",
        "name": "Observatory",
        "cost": 4,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Roll a d20. If you roll 15 or more, draw 2 cards.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "draw_cards",
                "amount": 2,
                "condition": {
                    "type": "roll",
                    "sides": 20,
                    "operator": "gte",
                    "value": 15
                }
            }
        ],
        "category": "land"
    },
    "cactus_desert": {
        "id": "cactus_desert",
        "name": "Cactus Desert",
        "cost": 4,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Roll a d20. On a result of 10 or more, reduce up to 2 random enemy cards in play by 1 point.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "reduce_points",
                "amount": 1,
                "condition": {
                    "type": "roll",
                    "sides": 20,
                    "operator": "gte",
                    "value": 10
                },
                "target": {
                    "owner": "enemy",
                    "zones": ["active"],
                    "selection": "random",
                    "count": 2
                }
            }
        ],
        "category": "land"
    },
    "railroads": {
        "id": "railroads",
        "name": "Railroads",
        "cost": 2,
        "points": 0,
        "quote": "",
        "description": "Start of turn: If you have at least 5 cards in play, gain 1 energy for this turn.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "modify_energy",
                "amount": 1,
                "duration": "this_turn",
                "condition": {
                    "type": "active_card_count",
                    "operator": "gte",
                    "value": 5
                }
            }
        ],
        "category": "land"
    },
    "lake": {
        "id": "lake",
        "name": "Lake",
        "cost": 3,
        "points": 0,
        "quote": "",
        "description": "Start of turn: 25% chance to draw a card.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "draw_cards",
                "amount": 1,
                "condition": { "type": "roll", "sides": 20, "operator": "lte", "value": 5 }
            }
        ],
        "category": "land"
    },
    "lagoon": {
        "id": "lagoon",
        "name": "Lagoon",
        "cost": 4,
        "points": 0,
        "quote": "",
        "description": "Start of turn: 25% chance to give a random friendly card 1 point.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "add_points",
                "amount": 1,
                "condition": { "type": "roll", "sides": 20, "operator": "lte", "value": 5 },
                "target": { "owner": "self", "zones": ["active"], "selection": "random", "count": 1 }
            }
        ],
        "category": "land"
    },
    "docks": {
        "id": "docks",
        "name": "Docks",
        "cost": 3,
        "points": 0,
        "quote": "",
        "description": "When you play a card: 25% chance to draw a card.",
        "effects": [
            {
                "trigger": "on_card_played",
                "type": "draw_cards",
                "amount": 1,
                "condition": { "type": "roll", "sides": 20, "operator": "lte", "value": 5 }
            }
        ],
        "category": "land"
    },
    "wind_turbines": {
        "id": "wind_turbines",
        "name": "Wind Turbines",
        "cost": 4,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Roll a d20. If you roll 15 or more, gain 1 energy for this turn.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "modify_energy",
                "amount": 1,
                "duration": "this_turn",
                "condition": { "type": "roll", "sides": 20, "operator": "gte", "value": 15 }
            }
        ],
        "category": "land"
    },
    "greenhouse": {
        "id": "greenhouse",
        "name": "Greenhouse",
        "cost": 3,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Roll a d20. If you roll 15 or more, give 5 random friendly cards 1 point.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "add_points",
                "amount": 1,
                "condition": { "type": "roll", "sides": 20, "operator": "gte", "value": 15 },
                "target": { "owner": "self", "zones": ["active"], "selection": "random", "count": 5 }
            }
        ],
        "category": "land"
    },
    "solar_farm": {
        "id": "solar_farm",
        "name": "Solar Farm",
        "cost": 5,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Roll a d20. If you roll 15 or more, gain 1 energy for this turn.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "modify_energy",
                "amount": 1,
                "duration": "this_turn",
                "condition": { "type": "roll", "sides": 20, "operator": "gte", "value": 15 }
            }
        ],
        "category": "land"
    },
    "coal_plant": {
        "id": "coal_plant",
        "name": "Coal Plant",
        "cost": 4,
        "points": 0,
        "quote": "",
        "description": "On event end: Roll a d20. If you roll 15 or more, reduce a random enemy card by 2 points. Repeat this 10 times.",
        "effects": [
            ...Array.from({ length: 10 }).map(() => ({
                "trigger": "on_event_end",
                "type": "reduce_points",
                "amount": 2,
                "condition": { "type": "roll", "sides": 20, "operator": "gte", "value": 15 },
                "target": { "owner": "enemy", "zones": ["active"], "selection": "random", "count": 1 }
            }))
        ],
        "category": "land"
    },
    "refinery": {
        "id": "refinery",
        "name": "Refinery",
        "cost": 5,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Destroy a random friendly card in play, then give 1 point to a random friendly card.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "destroy_card",
                "target": { "owner": "self", "zones": ["active"], "selection": "random", "count": 1 }
            },
            {
                "trigger": "on_turn_start",
                "type": "add_points",
                "amount": 1,
                "target": { "owner": "self", "zones": ["active"], "selection": "random", "count": 1 }
            }
        ],
        "category": "land"
    },
    "dig_site": {
        "id": "dig_site",
        "name": "Dig Site",
        "cost": 3,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Roll a d20. On a 15 or higher, give 1 point to a random friendly card.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "add_points",
                "amount": 1,
                "condition": { "type": "roll", "sides": 20, "operator": "gte", "value": 15 },
                "target": { "owner": "self", "zones": ["active"], "selection": "random", "count": 1 }
            }
        ],
        "category": "land"
    },
    "temple_ruins": {
        "id": "temple_ruins",
        "name": "Temple Ruins",
        "cost": 4,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Roll a d20. On a 10 or higher, give 1 point to a random friendly card. Repeat this 5 times.",
        "effects": [
                ...Array.from({ length: 5 }).map(() => ({
                    "trigger": "on_turn_start",
                    "type": "add_points",
                    "amount": 1,
                    "condition": { "type": "roll", "sides": 20, "operator": "gte", "value": 10 },
                    "target": { "owner": "self", "zones": ["active"], "selection": "random", "count": 1 } 
                }))
        ],
        "category": "land"
    }
};

globalThis.LAND_CARDS = LAND_CARDS;
