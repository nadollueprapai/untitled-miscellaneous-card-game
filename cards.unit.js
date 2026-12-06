// Unit card definitions.
const UNIT_CARDS = {
    "knight": {
        "id": "knight",
        "name": "Knight",
        "cost": 5,
        "points": 7,
        "quote": "",
        "description": "On play: Roll a d20. On a roll of 5 or more, reduce a random enemy card's points by 3.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "reduce_points",
                "amount": 3,
                "condition": {
                    "type": "roll",
                    "sides": 20,
                    "operator": "gte",
                    "value": 5
                },
                "target": {
                    "owner": "enemy",
                    "zones": [
                        "active"
                    ],
                    "selection": "random",
                    "count": 1
                }
            }
        ],
        "category": "unit"
    },
    "engineer": {
        "id": "engineer",
        "name": "Engineer",
        "cost": 3,
        "points": 2,
        "quote": "Unlike other engineers, this one does not build sentries.",
        "description": "End of turn: If you have at least 2 unspent energy, give 1 point to 2 random friendly cards.",
        "effects": [
            {
                "trigger": "on_turn_end",
                "type": "add_points",
                "amount": 1,
                "condition": {
                    "type": "unspent_energy",
                    "operator": "gte",
                    "value": 2
                },
                "target": {
                    "owner": "self",
                    "zones": [
                        "active"
                    ],
                    "selection": "random",
                    "count": 2
                }
            }
        ],
        "category": "unit"
    },
    "bugler": {
        "id": "bugler",
        "name": "Bugler",
        "cost": 3,
        "points": 3,
        "quote": "Carries a bugle to signal a call to arms.",
        "description": "On play: Roll a d20. On a roll of 5 or higher, give 1 point to a random friendly card twice.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "multiple",
                "condition": {
                    "type": "roll",
                    "sides": 20,
                    "operator": "gte",
                    "value": 5
                },
                "effects": Array.from({ length: 2 }, () => ({
                    "type": "add_points",
                    "amount": 1,
                    "target": {
                        "owner": "self",
                        "zones": [
                            "active"
                        ],
                        "selection": "random",
                        "count": 1
                    }
                }))
            }
        ],
        "category": "unit"
    },
    "beaver": {
        "id": "beaver",
        "name": "Beaver",
        "cost": 2,
        "points": 3,
        "quote": "",
        "category": "unit",
        "description": "On play: Destroy an enemy land card.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "destroy_card",
                "target": {
                    "owner": "enemy",
                    "zones": ["active"],
                    "selection": "random",
                    "count": 1,
                    "filter": {
                        "property": "category",
                        "operator": "eq",
                        "value": "land"
                    }
                }
            }
        ]
    },
    "hamster": {
        "id": "hamster",
        "name": "Hamster",
        "cost": 1,
        "points": 2,
        "quote": "",
        "category": "unit"
    },
    "rex": {
        "id": "rex",
        "name": "Rex",
        "cost": 5,
        "points": 9,
        "quote": "",
        "category": "unit"
    },
    "lion": {
        "id": "lion",
        "name": "Lion",
        "cost": 4,
        "points": 7,
        "quote": "",
        "category": "unit"
    },
    "leopard": {
        "id": "leopard",
        "name": "Leopard",
        "cost": 3,
        "points": 5,
        "quote": "",
        "category": "unit"
    },
    "automaton": {
        "id": "automaton",
        "name": "Automaton",
        "cost": 3,
        "points": 0,
        "quote": "",
        "category": "unit",
        "description": "Ongoing: This gains 1 point for every other unit card you have, up to 5 points.",
        "effects": [
            {
                "trigger": "ongoing",
                "type": "scale_points",
                "amount": 1,
                "maxPoints": 5,
                "scaleType": "target_count",
                "countTargets": {
                    "owner": "self",
                    "zones": ["active"],
                    "selection": "all",
                    "filter": {
                        "property": "category",
                        "operator": "eq",
                        "value": "unit"
                    }
                },
                "excludeSelf": true
            }
        ]
    },
    "spearman": {
        "id": "spearman",
        "name": "Spearman",
        "cost": 2,
        "points": 3,
        "quote": "",
        "category": "unit"
    },
    "swordsman": {
        "id": "swordsman",
        "name": "Swordsman",
        "cost": 3,
        "points": 4,
        "quote": "",
        "category": "unit"
    },
    "longbowman": {
        "id": "longbowman",
        "name": "Longbowman",
        "cost": 3,
        "points": 4,
        "quote": "",
        "category": "unit"
    },
    "crossbowman": {
        "id": "crossbowman",
        "name": "Crossbowman",
        "cost": 4,
        "points": 6,
        "quote": "",
        "category": "unit"
    },
    "golem": {
        "id": "golem",
        "name": "Golem",
        "cost": 5,
        "points": 8,
        "quote": "",
        "category": "unit"
    },
    "whippet_tank": {
        "id": "whippet_tank",
        "name": "WhippetTank",
        "cost": 6,
        "points": 10,
        "quote": "",
        "category": "unit"
    },
    "biplane": {
        "id": "biplane",
        "name": "Biplane",
        "cost": 3,
        "points": 4,
        "quote": "",
        "category": "unit",
        "description": "Start of turn: Roll a d20. On a 19 or higher, destroy a random card in your opponent's hand.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "destroy_card",
                "amount": 1,
                "condition": {
                    "type": "roll",
                    "sides": 20,
                    "operator": "gte",
                    "value": 19
                },
                "target": {
                    "owner": "enemy",
                    "zones": [
                        "hand"
                    ],
                    "selection": "random",
                    "count": 1
                }
            }
        ]
    },
    "airship": {
        "id": "airship",
        "name": "Airship",
        "cost": 5,
        "points": 5,
        "quote": "",
        "category": "unit",
        "description": "Start of turn: Move a random friendly card from your hand into play.",
        "effects": [
            {
                "trigger": "on_turn_start",
                "type": "add_cards",
                "target": {
                    "owner": "self",
                    "zones": [
                        "hand"
                    ],
                    "selection": "random",
                    "count": 1
                }
            }
        ]
    },
    "mage": {
        "id": "mage",
        "name": "Mage",
        "cost": 3,
        "points": 3,
        "quote": "",
        "category": "unit"
    },
    "wizard": {
        "id": "wizard",
        "name": "Wizard",
        "cost": 4,
        "points": 5,
        "quote": "",
        "category": "unit"
    },
    "warlock": {
        "id": "warlock",
        "name": "Warlock",
        "cost": 5,
        "points": 6,
        "quote": "",
        "category": "unit",
        "description": "End of turn: If you have at least 5 unspent energy, destroy a random enemy card.",
        "effects": [
            {
                "trigger": "on_turn_end",
                "type": "destroy_card",
                "amount": 1,
                "condition": {
                    "type": "unspent_energy",
                    "operator": "gte",
                    "value": 5
                },
                "target": {
                    "owner": "enemy",
                    "zones": [
                        "active"
                    ],
                    "selection": "random",
                    "count": 1
                }
            }
        ]
    },
    "stargazer": {
        "id": "stargazer",
        "name": "Stargazer",
        "cost": 2,
        "points": 3,
        "quote": "",
        "category": "unit",
    },
    "inventor": {
        "id": "inventor",
        "name": "Inventor",
        "cost": 3,
        "points": 3,
        "quote": "",
        "category": "unit"
    },
    "scholar": {
        "id": "scholar",
        "name": "Scholar",
        "cost": 2,
        "points": 2,
        "quote": "",
        "category": "unit"
    },
    "photographer": {
        "id": "photographer",
        "name": "Photographer",
        "cost": 3,
        "points": 3,
        "quote": "FLASH!",
        "description": "On play: Your opponent loses 1 energy next turn.",
        "category": "unit",
        "effects": [
            {
                "trigger": "on_play",
                "type": "modify_energy",
                "amount": -1,
                "duration": "next_turn",
                "target": "enemy"
            }
        ]
    },
    "detective": {
        "id": "detective",
        "name": "Detective",
        "cost": 3,
        "points": 4,
        "quote": "He detects.",
        "description": "On play: Roll a d20 twice. Each roll of 16 or higher draws a card.",
        "effects": [
            ...Array.from({ length: 2 }, () => ({
                "trigger": "on_play",
                "type": "draw_cards",
                "amount": 1,
                "condition": {
                    "type": "roll",
                    "sides": 20,
                    "operator": "gte",
                    "value": 16
                }
            }))
        ],
        "category": "unit"
    },
    "investor": {
        "id": "investor",
        "name": "Investor",
        "cost": 3,
        "points": 3,
        "quote": "",
        "description": "On play: If you have cards in hand, discard your hand, draw 1 card, and gain 1 energy next turn.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "destroy_hand",
                "condition": {
                    "type": "hand_count",
                    "operator": "gte",
                    "value": 1
                },
                "effects": [
                    {
                        "type": "draw_cards",
                        "amount": 1,
                        "target": "self"
                    },
                    {
                        "type": "modify_energy",
                        "amount": 1,
                        "duration": "next_turn",
                        "target": "self"
                    }
                ]
            }
        ],
        "category": "unit"
    },
    "economist": {
        "id": "economist",
        "name": "Economist",
        "cost": 4,
        "points": 4,
        "quote": "",
        "category": "unit",
        "description": "When you play a card, roll a d20. If you roll 10 or higher, gain 1 energy next turn.",
        "effects": [
            {
                "trigger": "on_card_played",
                "type": "modify_energy",
                "amount": 1,
                "duration": "next_turn",
                "target": "self",
                "condition": {
                    "type": "roll",
                    "sides": 20,
                    "operator": "gte",
                    "value": 10
                }
            }
        ]
    },
    "archeologist": {
        "id": "archeologist",
        "name": "Archeologist",
        "cost": 3,
        "points": 4,
        "quote": "I never get to keep the artifacts I uncover.",
        "category": "unit"
    },
    "paleontologist": {
        "id": "paleontologist",
        "name": "Paleontologist",
        "cost": 4,
        "points": 5,
        "quote": "It is a shame that the dinosaurs are all dead...",
        "category": "unit"
    },
    "wyvern": {
        "id": "wyvern",
        "name": "Wyvern",
        "cost": 4,
        "points": 6,
        "quote": "",
        "category": "unit"
    },
    "dragon": {
        "id": "dragon",
        "name": "Dragon",
        "cost": 6,
        "points": 10,
        "quote": "",
        "category": "unit"
    },
    "chimera": {
        "id": "chimera",
        "name": "Chimera",
        "cost": 5,
        "points": 7,
        "quote": "",
        "category": "unit"
    },
    "hydra": {
        "id": "hydra",
        "name": "Hydra",
        "cost": 5,
        "points": 8,
        "quote": "",
        "category": "unit"
    },
    "nemean_lion": {
        "id": "nemean_lion",
        "name": "Nemean Lion",
        "cost": 5,
        "points": 8,
        "quote": "",
        "category": "unit"
    },
    "yeti": {
        "id": "yeti",
        "name": "Yeti",
        "cost": 10,
        "points": 10,
        "costReduction": "events_passed",
        "quote": "",
        "description": "Costs 1 less for each event that has passed.",
        "category": "unit"
    },
    "bigfoot": {
        "id": "bigfoot",
        "name": "Bigfoot",
        "cost": 10,
        "points": 10,
        "costReduction": "cards_played_last_turn",
        "quote": "",
        "description": "Costs 1 less for each card you played last turn.",
        "category": "unit"
    },
    "sasquatch": {
        "id": "sasquatch",
        "name": "Sasquatch",
        "cost": 10,
        "points": 10,
        "costReduction": "unspent_energy_last_turn",
        "quote": "",
        "description": "Costs 1 less for each unspent energy you had last turn.",
        "category": "unit"
    },
    "mothman": {
        "id": "mothman",
        "name": "Mothman",
        "cost": 12,
        "points": 10,
        "quote": "",
        "description": "Costs 1 less for each total unspent energy you have accumulated, up to 5 less.",
        "effects": [
            {
                "trigger": "on_cost_calculation",
                "type": "cost_reduction",
                "amount": {
                    "type": "total_unspent_energy"
                },
                "maxReduction": 5
            }
        ],
        "category": "unit"
    },
    "wendigo": {
        "id": "wendigo",
        "name": "Wendigo",
        "cost": 10,
        "points": 10,
        "costReduction": "cards_drawn_last_turn",
        "quote": "",
        "description": "Costs 1 less for each card you drew last turn.",
        "category": "unit"
    },
    "snowman": {
        "id": "snowman",
        "name": "Snowman",
        "cost": 10,
        "points": 10,
        "costReduction": "destroyed_cards",
        "quote": "",
        "description": "Costs 1 less for each of your destroyed cards.",
        "category": "unit"
    },
    "seahorse": {
        "id": "seahorse",
        "name": "Seahorse",
        "cost": 2,
        "points": 3,
        "quote": "",
        "category": "unit"
    },
    "equestrian": {
        "id": "equestrian",
        "name": "Equestrian",
        "cost": 3,
        "points": 5,
        "quote": "Cavalry has arrived.",
        "category": "unit"
    },
    "magician": {
        "id": "magician",
        "name": "Magician",
        "cost": 2,
        "points": 2,
        "quote": "",
        "description": "On play: If you have at least 3 cards in your hand, gain 1 max energy.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "multiple",
                "condition": {
                    "type": "hand_count",
                    "operator": "gte",
                    "value": 3
                },
                "effects": [
                    {
                        "type": "modify_energy",
                        "amount": 1,
                        "duration": "permanent"
                    }
                ]
            }
        ],
        "category": "unit"
    },
    "marauder": {
        "id": "marauder",
        "name": "Marauder",
        "cost": 3,
        "points": 5,
        "quote": "",
        "category": "unit"
    },
    "pirate": {
        "id": "pirate",
        "name": "Pirate",
        "cost": 2,
        "points": 3,
        "quote": "",
        "category": "unit"
    },
    "pirate_captain": {
        "id": "pirate_captain",
        "name": "Pirate Captain",
        "cost": 4,
        "points": 6,
        "quote": "",
        "category": "unit"
    },
    "sailboat": {
        "id": "sailboat",
        "name": "Sailboat",
        "cost": 2,
        "points": 3,
        "quote": "",
        "category": "unit"
    },
    "submarine": {
        "id": "submarine",
        "name": "Submarine",
        "cost": 4,
        "points": 6,
        "quote": "",
        "category": "unit"
    },
    "slingshotter": {
        "id": "slingshotter",
        "name": "Slingshotter",
        "cost": 2,
        "points": 3,
        "quote": "",
        "category": "unit",
        "description": "On play: Roll a d20. If you roll 10 or higher, reduce a random enemy card's points by 2.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "reduce_points",
                "amount": 2,
                "condition": {
                    "type": "roll",
                    "sides": 20,
                    "operator": "gte",
                    "value": 10
                },
                "target": {
                    "owner": "enemy",
                    "zones": [
                        "active"
                    ],
                    "selection": "random",
                    "count": 1
                }
            }
        ]
    },
    "sailfish": {
        "id": "sailfish",
        "name": "Sailfish",
        "cost": 2,
        "points": 3,
        "quote": "",
        "category": "unit",
    },
    "lobster": {
        "id": "lobster",
        "name": "Lobster",
        "cost": 1,
        "points": 1,
        "quote": "",
        "category": "unit"
    },
    "prawn": {
        "id": "prawn",
        "name": "Prawn",
        "cost": 1,
        "points": 1,
        "quote": "",
        "category": "unit"
    },
    "crawfish": {
        "id": "crawfish",
        "name": "Crawfish",
        "cost": 1,
        "points": 1,
        "quote": "",
        "category": "unit"
    },
    "swordfish": {
        "id": "swordfish",
        "name": "Swordfish",
        "cost": 3,
        "points": 5,
        "quote": "",
        "category": "unit"
    },
    "cyclops": {
        "id": "cyclops",
        "name": "Cyclops",
        "cost": 5,
        "points": 8,
        "quote": "",
        "category": "unit"
    },
    "sage": {
        "id": "sage",
        "name": "Sage",
        "cost": 2,
        "points": 3,
        "quote": "",
        "category": "unit"
    },
    "deacon": {
        "id": "deacon",
        "name": "Deacon",
        "cost": 3,
        "points": 4,
        "quote": "",
        "category": "unit"
    },
    "priest": {
        "id": "priest",
        "name": "Priest",
        "cost": 4,
        "points": 6,
        "quote": "",
        "category": "unit"
    },
    "bishop": {
        "id": "bishop",
        "name": "Bishop",
        "cost": 5,
        "points": 8,
        "quote": "",
        "category": "unit"
    },
    "scribe": {
        "id": "scribe",
        "name": "Scribe",
        "cost": 2,
        "points": 2,
        "quote": "",
        "category": "unit"
    },
    "musketeer": {
        "id": "musketeer",
        "name": "Musketeer",
        "cost": 4,
        "points": 6,
        "quote": "",
        "category": "unit"
    },
    "cannoneer": {
        "id": "cannoneer",
        "name": "Cannoneer",
        "cost": 5,
        "points": 8,
        "quote": "",
        "category": "unit"
    },
    "chameleon": {
        "id": "chameleon",
        "name": "Chameleon",
        "cost": 3,
        "points": 4,
        "quote": "",
        "category": "unit"
    },
    "toucan": {
        "id": "toucan",
        "name": "Toucan",
        "cost": 2,
        "points": 3,
        "quote": "",
        "category": "unit"
    },
    "seal": {
        "id": "seal",
        "name": "Seal",
        "cost": 2,
        "points": 3,
        "quote": "",
        "category": "unit"
    },
    "walrus": {
        "id": "walrus",
        "name": "Walrus",
        "cost": 4,
        "points": 6,
        "quote": "",
        "category": "unit"
    },
    "orca": {
        "id": "orca",
        "name": "Orca",
        "cost": 5,
        "points": 8,
        "quote": "",
        "category": "unit"
    },
    "shogun": {
        "id": "shogun",
        "name": "Shogun",
        "cost": 5,
        "points": 8,
        "quote": "",
        "category": "unit"
    }
};

globalThis.UNIT_CARDS = UNIT_CARDS;
