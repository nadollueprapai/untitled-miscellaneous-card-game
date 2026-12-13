// Land card definitions.
const LAND_CARDS = {
    "cornfield": {
        "id": "cornfield",
        "name": "Cornfield",
        "cost": 2,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Roll a d20. On a result of 15 or more, gain 1 energy for this turn.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "modify_energy",
                "amount": 1,
                "duration": "this_turn",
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
    "misty_mountain": {
        "id": "misty_mountain",
        "name": "Misty Mountain",
        "cost": 4,
        "points": 0,
        "quote": "",
        "description": "When you play a card: Give that card 3 points.",
        "effects": [
            {
                "trigger": "on_card_played",
                "type": "add_points",
                "amount": 3,
                "target": "played_card"
            }
        ],
        "category": "land"
    },
    "mines": {
        "id": "mines",
        "name": "Mines",
        "cost": 1,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Roll a d20. On a result of 15 or more, draw a card.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "draw_cards",
                "amount": 1,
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
    "observatory": {
        "id": "observatory",
        "name": "Observatory",
        "cost": 3,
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
        "cost": 3,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Roll a d20. On a result of 10 or more, reduce up to 5 random enemy cards in play by 1 point.",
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
                    "count": 5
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
        "cost": 2,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Roll a d20. On a result of 18 or more, draw 2 cards.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "draw_cards",
                "amount": 2,
                "condition": { "type": "roll", "sides": 20, "operator": "gte", "value": 18 }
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
        "description": "Start of turn: Roll a d20. On a result of 15 or more, give up to 2 random friendly cards 5 points.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "add_points",
                "amount": 5,
                "condition": { "type": "roll", "sides": 20, "operator": "gte", "value": 15 },
                "target": { "owner": "self", "zones": ["active"], "selection": "random", "count": 2 }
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
        "description": "When you play a card: Roll a d20. If you roll 12 or more, draw a card.",
        "effects": [
            {
                "trigger": "on_card_played",
                "type": "draw_cards",
                "amount": 1,
                "condition": { "type": "roll", "sides": 20, "operator": "gte", "value": 12 }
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
        "description": "Start of turn: Roll a d20. If you roll 5 or more, gain 2 energy for this turn.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "modify_energy",
                "amount": 2,
                "duration": "this_turn",
                "condition": { "type": "roll", "sides": 20, "operator": "gte", "value": 5 }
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
        "description": "Start of turn: Roll a d20. If you roll 10 or more, give 3 random friendly cards 2 points.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "add_points",
                "amount": 2,
                "condition": { "type": "roll", "sides": 20, "operator": "gte", "value": 10 },
                "target": { "owner": "self", "zones": ["active"], "selection": "random", "count": 3 }
            }
        ],
        "category": "land"
    },
    "solar_farm": {
        "id": "solar_farm",
        "name": "Solar Farm",
        "cost": 2,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Roll a d20. If you roll 10 or more, gain 1 energy for this turn.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "modify_energy",
                "amount": 1,
                "duration": "this_turn",
                "condition": { "type": "roll", "sides": 20, "operator": "gte", "value": 10 }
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
        "description": "Start of turn: Destroy a friendly card in play, then give 5 points to a random friendly card.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "multiple",
                "effects": [
                    {
                        "type": "destroy_card",
                        "excludeSelf": true,
                        "target": {
                            "owner": "self",
                            "zones": [
                                "active"
                            ],
                            "selection": "random",
                            "count": 1
                        }
                    },
                    {
                        "type": "add_points",
                        "amount": 5,
                        "condition": {
                            "type": "previous_effect_succeeded",
                            "effectType": "destroy_card"
                        },
                        "target": { "owner": "self", "zones": ["active"], "selection": "random", "count": 1 }
                    }
                ]
            }
        ],
        "category": "land"
    },
    "dig_site": {
        "id": "dig_site",
        "name": "Dig Site",
        "cost": 1,
        "points": 0,
        "quote": "",
        "description": "Start of turn: Roll a d20. On a 10 or higher, give 1 point to a random friendly card.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "add_points",
                "amount": 1,
                "condition": { "type": "roll", "sides": 20, "operator": "gte", "value": 10 },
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
    },
    "jungle": {
        "id": "jungle",
        "name": "Jungle",
        "cost": 3,
        "points": 0,
        "quote": "",
        "description": "Ongoing: Your cards have power boosted equal to the amount of cards you have in your hand that cost less than 3.",
        "effects": [
            {
                "trigger": "ongoing",
                "type": "boost_points",
                "excludeSelf": true,
                "amount": {
                    type: "target_count",
                    target: {
                        "owner": "self",
                        "zones": ["hand"],
                        "filter": { "property": "cost", "operator": "lt", "value": 3 }
                    }
                },
                "target": {
                    "owner": "self",
                    "zones": ["active"],
                    "selection": "all"
                }
            }
        ],
        "category": "land"
    },
    "grasslands": {
        "id": "grasslands",
        "name": "Grasslands",
        "cost": 2,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "grainsilos": {
        "id": "grainsilos",
        "name": "Grain Silos",
        "cost": 3,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "cropcircles": {
        "id": "cropcircles",
        "name": "Crop Circles",
        "cost": 5,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "pyramids": {
        "id":"pyramids",
        "name":"Pyramids",
        "cost": 3,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "palace": {
        "id":"palace",
        "name":"Palace",
        "cost": 4,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "citadel": {
        "id":"citadel",
        "name":"Citadel",
        "cost": 5,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "bank": {
        "id":"bank",
        "name":"Bank",
        "cost": 3,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "nuclearpowerplant": {
        "id":"nuclearpowerplant",
        "name":"Nuclear Power Plant",
        "cost": 6,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "radardish": {
        "id":"radardish",
        "name":"Radar Dish",
        "cost": 4,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "lumberyard": {
        "id":"lumberyard",
        "name":"Lumberyard",
        "cost": 2,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "forest": {
        "id":"forest",
        "name":"Forest",
        "cost": 3,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "orchard": {
        "id":"orchard",
        "name":"Orchard",
        "cost": 4,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "vineyard": {
        "id":"vineyard",
        "name":"Vineyard",
        "cost": 5,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "waterfall": {
        "id":"waterfall",
        "name":"Waterfall",
        "cost": 3,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "toriigate": {
        "id":"toriigate",
        "name":"Torii Gate",
        "cost": 4,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    },
    "bambooforest": {
        "id":"bambooforest",
        "name":"Bamboo Forest",
        "cost": 3,
        "points": 0,
        "quote": "",
        "description": "",
        "effects": [],
        "category": "land"
    }
};

globalThis.LAND_CARDS = LAND_CARDS;
