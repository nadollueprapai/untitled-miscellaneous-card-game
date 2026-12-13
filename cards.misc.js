// Miscellaneous card definitions.
const MISC_CARDS = {
    "scutes": {
        "id": "scutes",
        "name": "Scutes",
        "cost": 1,
        "points": 2,
        "quote": "Maybe one day I'll have a shell, but for now this will have to do.",
        "category": "misc"
    },
    "bipedalism": {
        "id": "bipedalism",
        "name": "Bipedalism",
        "cost": 1,
        "points": 2,
        "quote": "A simple locomotion trait.",
        "category": "misc"
    },
    "carnivory": {
        "id": "carnivory",
        "name": "Carnivory",
        "cost": 1,
        "points": 2,
        "quote": "I'll stick with this hamburger.",
        "category": "misc"
    },
    "claws": {
        "id": "claws",
        "name": "Claws",
        "cost": 1,
        "points": 3,
        "quote": "Sharp!",
        "description": "On play: Reduce a random enemy card's points by 1.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "reduce_points",
                "amount": 1,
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
        "category": "misc"
    },
    "talons": {
        "id": "talons",
        "name": "Talons",
        "cost": 1,
        "points": 2,
        "quote": "Claws but for birds.",
        "description": "On play: Reduce a random enemy card's points by 2.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "reduce_points",
                "amount": 2,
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
        "category": "misc"
    },
    "feathers": {
        "id": "feathers",
        "name": "Feathers",
        "cost": 2,
        "points": 2,
        "quote": "Good for warmth and potentially flight.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "draw_cards",
                "amount": 1
            }
        ],
        "category": "misc"
    },
    "fangs": {
        "id": "fangs",
        "name": "Fangs",
        "cost": 2,
        "points": 4,
        "quote": "Fit for a hunter.",
        "category": "misc"
    },
    "thick_hide": {
        "id": "thick_hide",
        "name": "ThickHide",
        "cost": 2,
        "points": 3,
        "quote": "A thick hide stops scratches, however is still vulnerable to piercing attacks.",
        "description": "Your cards in play have a 10% chance to resist points reduction.",
        "effects": [
            {
                "trigger": "ongoing",
                "type": "points_protection",
                "chance": 10,
                "target": {
                    "owner": "self",
                    "zones": [
                        "active"
                    ],
                    "selection": "all"
                }
            }
        ],
        "category": "misc"
    },
    "galvanized": {
        "id": "galvanized",
        "name": "Galvanized",
        "cost": 4,
        "points": 4,
        "quote": "Scratch-resistant.",
        "description": "Your cards in play have a 30% chance to resist points reduction.",
        "effects": [
            {
                "trigger": "ongoing",
                "type": "points_protection",
                "chance": 30,
                "target": {
                    "owner": "self",
                    "zones": [
                        "active"
                    ],
                    "selection": "all"
                }
            }
        ],
        "category": "misc"
    },
    "dermalplates": {
        "id": "dermalplates",
        "name": "Dermal Plates",
        "cost": 2,
        "points": 3,
        "quote": "Also known as osteoderms.",
        "description": "Your other cards in play have a 10% chance to resist destruction.",
        "effects": [
            {
                "trigger": "ongoing",
                "type": "destruction_protection",
                "chance": 10,
                "excludeSelf": true,
                "target": {
                    "owner": "self",
                    "zones": [
                        "active"
                    ],
                    "selection": "all"
                }
            }
        ],
        "category": "misc"
    },
    "carapace": {
        "id": "carapace",
        "name": "Carapace",
        "cost": 4,
        "points": 4,
        "quote": "Refers to the top shell of a turtle or crustacean.",
        "description": "Your other cards in play have a 30% chance to resist destruction.",
        "effects": [
            {
                "trigger": "ongoing",
                "type": "destruction_protection",
                "chance": 30,
                "excludeSelf": true,
                "target": {
                    "owner": "self",
                    "zones": [
                        "active"
                    ],
                    "selection": "all"
                }
            }
        ],
        "category": "misc"
    },
    "regeneration": {
        "id": "regeneration",
        "name": "Regeneration",
        "cost": 5,
        "points": 3,
        "quote": "",
        "description": "End of turn: Restore 1 lost points to all your cards in play.",
        "effects": [
            {
                "trigger": "on_turn_end",
                "type": "heal_points",
                "target": {
                    "owner": "self",
                    "zones": [
                        "active"
                    ],
                    "selection": "all"
                },
                "amount": 1
            }
        ],
        "category": "misc"
    },
    "hazardous": {
        "id": "hazardous",
        "name": "Hazardous",
        "cost": 5,
        "points": 1,
        "quote": "",
        "description": "End of turn: Roll a d20. On a 16 or higher, reduce a random enemy card by 1 point.",
        "effects": [
            {
                "trigger": "on_turn_end",
                "type": "reduce_points",
                "target": {
                    "owner": "enemy",
                    "zones": [
                        "active"
                    ],
                    "selection": "random",
                    "count": 1
                },
                "amount": 1,
                "condition": {
                    "type": "roll",
                    "sides": 20,
                    "operator": "gte",
                    "value": 16
                }
            }
        ],
        "category": "misc"
    },
    "murmuration": {
        "id": "murmuration",
        "name": "Murmuration",
        "cost": 3,
        "points": 2,
        "quote": "We came to buy the latest release.",
        "description": "On play: This card gains 1 point.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "add_points",
                "amount": 1,
                "target": "self"
            }
        ],
        "category": "misc"
    },
    "stinger": {
        "id": "stinger",
        "name": "Stinger",
        "cost": 2,
        "points": 3,
        "quote": "This is just sharp if you don't have venom.",
        "description": "On play: Reduce the highest enemy card's points by 2.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "reduce_points",
                "target": {
                    "owner": "enemy",
                    "zones": [
                        "active"
                    ],
                    "selection": "highest_points",
                    "count": 1
                },
                "amount": 2
            }
        ],
        "category": "misc"
    },
    "theropod": {
        "id": "theropod",
        "name": "Theropod",
        "cost": 4,
        "points": 3,
        "quote": "A bundle deal including bipedalism, and carnivory.",
        "description": "On play: Summon Bipedalism and Carnivory.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "summon_cards",
                "source": "specific",
                "cards": ["bipedalism", "carnivory"]
            }
        ],
        "category": "misc"
    },
    "thagomizer": {
        "id": "thagomizer",
        "name": "Thagomizer",
        "cost": 3,
        "points": 4,
        "quote": "These dermal plates are found on some stegosuarians.",
        "description": "On play: Steal 2 points from the highest enemy card.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "transfer_points",
                "target": {
                    "owner": "enemy",
                    "zones": [
                        "active"
                    ],
                    "selection": "highest_points",
                    "count": 1
                },
                "amount": 2
            }
        ],
        "category": "misc"
    },
    "intestines": {
        "id": "intestines",
        "name": "Intestines",
        "cost": 1,
        "points": 0,
        "quote": "",
        "description": "Ongoing: Gains 1 point for each other card you have in play, up to 5 points.",
        "effects": [
            {
                "trigger": "ongoing",
                "type": "scale_points",
                "amount": 1,
                "maxPoints": 5,
                "scaleType": "target_count",
                "countTargets": {
                    "owner": "self",
                    "zones": [
                        "active"
                    ],
                    "selection": "all"
                },
                "excludeSelf": true
            }
        ],
        "category": "misc"
    },
    "rocklike": {
        "id": "rocklike",
        "name": "Rocklike",
        "cost": 3,
        "points": 4,
        "quote": "",
        "description": "This card cannot be destroyed.",
        "effects": [
            {
                "trigger": "ongoing",
                "type": "destruction_protection",
                "target": "self"
            }
        ],
        "category": "misc"
    },
    "catapult": {
        "id": "catapult",
        "name": "Catapult",
        "cost": 4,
        "points": 3,
        "quote": "",
        "description": "End of turn: Roll a d20. On a roll of 19 or higher, destroy a random enemy card.",
        "effects": [
            {
                "trigger": "on_turn_end",
                "type": "destroy_card",
                "condition": {
                    "type": "roll",
                    "sides": 20,
                    "operator": "gte",
                    "value": 19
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
        "category": "misc"
    },
    "relinquished": {
        "id": "relinquished",
        "name": "Relinquished",
        "cost": 3,
        "points": 2,
        "quote": "",
        "description": "When an event ends: Destroy a random other friendly card. If destroyed, this card gains points equal to that card's points plus 1.",
        "effects": [
            {
                "trigger": "on_event_end",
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
                        "amount": {
                            "type": "previous_target_points",
                            "bonus": 1
                        },
                        "condition": {
                            "type": "previous_effect_succeeded",
                            "effectType": "destroy_card"
                        },
                        "target": "self"
                    }
                ]
            }
        ],
        "category": "misc"
    },
    "galleon": {
        "id": "galleon",
        "name": "Galleon",
        "cost": 3,
        "points": 3,
        "quote": "A ship, but bigger.",
        "description": "Whenever this card gains points from a modifier, it gains 1 additional points. points boosts do not trigger this effect.",
        "effects": [
            {
                "trigger": "on_points_modifier",
                "type": "add_points",
                "amount": 1,
                "target": "self"
            }
        ],
        "category": "misc"
    },
    "mystical": {
        "id": "mystical",
        "name": "Mystical",
        "cost": 4,
        "points": 4,
        "quote": "",
        "description": "On play: Draw 1 card.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "draw_cards",
                "amount": 1
            }
        ],
        "category": "misc"
    },
    "tubular": {
        "id": "tubular",
        "name": "Tubular",
        "cost": 1,
        "points": 0,
        "quote": "",
        "description": "Ongoing: Has points equal to the number of cards in both hands, up to 5 points.",
        "effects": [
            {
                "trigger": "ongoing",
                "type": "scale_points",
                "amount": 1,
                "maxPoints": 5,
                "scaleType": "target_count",
                "countTargets": {
                    "owner": "both",
                    "zones": [
                        "hand"
                    ],
                    "selection": "all"
                }
            }
        ],
        "category": "misc"
    },
    "apex": {
        "id": "apex",
        "name": "Apex",
        "cost": 5,
        "points": 0,
        "quote": "",
        "description": "Ongoing: Gains 1 point for each card played this game, up to 15 points.",
        "effects": [
            {
                "trigger": "ongoing",
                "type": "scale_points",
                "amount": 1,
                "maxPoints": 15,
                "scaleType": "stat_count",
                "stat": "totalCardsPlayed"
            }
        ],
        "category": "misc"
    },
    "mimicry": {
        "id": "mimicry",
        "name": "Mimicry",
        "cost": 4,
        "points": 0,
        "quote": "",
        "description": "Ongoing: Has points equal to the highest points of any card in play, with no maximum",
        "effects": [
            {
                "trigger": "ongoing",
                "type": "scale_points",
                "amount": 1,
                "scaleType": "target_points",
                "countTargets": {
                    "owner": "both",
                    "zones": [
                        "active"
                    ],
                    "selection": "highest_points"
                },
                "excludeSelf": true
            }
        ],
        "category": "misc"
    },
    "telescopic": {
        "id": "telescopic",
        "name": "Telescopic",
        "cost": 3,
        "points": 1,
        "quote": "",
        "description": "End of turn: If you have unspent energy, reduce the highest points enemy card by 2 points.",
        "effects": [
            {
                "trigger": "on_turn_end",
                "type": "reduce_points",
                "amount": 2,
                "condition": {
                    "type": "unspent_energy"
                },
                "target": {
                    "owner": "enemy",
                    "zones": [
                        "active"
                    ],
                    "selection": "highest_points",
                    "count": 1
                }
            }
        ],
        "category": "misc"
    },
    "gamma": {
        "id": "gamma",
        "name": "Gamma",
        "cost": 5,
        "points": 0,
        "quote": "Ionizing radiation is quite potent.",
        "description": "End of turn: Roll a d20. If you roll more than 15, give this card 2 points and reduce a random enemy card by 2 points.",
        "effects": [
            {
                "trigger": "on_turn_end",
                "type": "multiple",
                "condition": {
                    "type": "roll",
                    "sides": 20,
                    "operator": "gt",
                    "value": 15
                },
                "effects": [
                    {
                        "type": "add_points",
                        "amount": 2,
                        "target": "self"
                    },
                    {
                        "type": "reduce_points",
                        "amount": 2,
                        "excludeSelf": true,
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
            }
        ],
        "category": "misc"
    },
    "spherical": {
        "id": "spherical",
        "name": "Spherical",
        "cost": 1,
        "points": 2,
        "quote": "Round and smooth.",
        "category": "misc"
    },
    "helical": {
        "id": "helical",
        "name": "Helical",
        "cost": 2,
        "points": 3,
        "quote": "Coiled and spiraling.",
        "category": "misc"
    },
    "plush": {
        "id": "plush",
        "name": "Plush",
        "cost": 2,
        "points": 3,
        "quote": "Soft and cuddly.",
        "category": "misc"
    },
    "cacao": {
        "id": "cacao",
        "name": "Cacao",
        "cost": 1,
        "points": 2,
        "quote": "Native to the deep tropical regions of Central and South America.",
        "category": "misc"
    },
    "chocolate": {
        "id": "chocolate",
        "name": "Chocolate",
        "cost": 2,
        "points": 4,
        "quote": "Sweet and rich, though it is only chocolate if it contains at least 10% cacao.",
        "category": "misc"
    },
    "banana": {
        "id": "banana",
        "name": "Banana",
        "cost": 1,
        "points": 2,
        "quote": "Potassium.",
        "category": "misc"
    },
    "quadrapedal": {
        "id": "quadrapedal",
        "name": "Quadrapedal",
        "cost": 1,
        "points": 3,
        "quote": "Better than bipedalism, right?",
        "category": "misc"
    },
    "striped": {
        "id": "striped",
        "name": "Striped",
        "cost": 2,
        "points": 3,
        "quote": "Striped like a tiger or maybe a zebra.",
        "category": "misc"
    },
    "streamlined": {
        "id": "streamlined",
        "name": "Streamlined",
        "cost": 3,
        "points": 5,
        "quote": "Sleek fins.",
        "category": "misc"
    },
    "aerodynamic": {
        "id": "aerodynamic",
        "name": "Aerodynamic",
        "cost": 3,
        "points": 5,
        "quote": "Angled wings.",
        "category": "misc"
    },
    "big": {
        "id": "big",
        "name": "Big",
        "cost": 4,
        "points": 7,
        "quote": "",
        "category": "misc"
    },
    "small": {
        "id": "small",
        "name": "Small",
        "cost": 1,
        "points": 2,
        "quote": "",
        "category": "misc"
    },
    "huge": {
        "id": "huge",
        "name": "Huge",
        "cost": 6,
        "points": 11,
        "quote": "",
        "category": "misc"
    },
    "giant": {
        "id": "giant",
        "name": "Giant",
        "cost": 8,
        "points": 15,
        "quote": "This refers to the size of creatures, not a massive unit.",
        "category": "misc"
    },
    "medium": {
        "id": "medium",
        "name": "Medium",
        "cost": 2,
        "points": 4,
        "quote": "This either means size or a psychic medium, but probably size... probably.",
        "category": "misc"
    },
    "plastic": {
        "id": "plastic",
        "name": "Plastic",
        "cost": 2,
        "points": 3,
        "quote": "Made from synthetic materials.",
        "category": "misc"
    },
    "oily": {
        "id": "oily",
        "name": "Oily",
        "cost": 2,
        "points": 3,
        "quote": "What a wasteful way to use oil.",
        "category": "misc"
    },
    "chewy": {
        "id": "chewy",
        "name": "Chewy",
        "cost": 1,
        "points": 1,
        "quote": "",
        "description": "On play: This card gains 1 points.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "add_points",
                "amount": 1,
                "target": "self"
            }
        ],
        "category": "misc"
    },
    "crunchy": {
        "id": "crunchy",
        "name": "Crunchy",
        "cost": 1,
        "points": 1,
        "quote": "This might break your teeth.",
        "description": "On play: Reduce a random enemy card's points by 1.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "reduce_points",
                "amount": 1,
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
        "category": "misc"
    },
    "savory": {
        "id": "savory",
        "name": "Savory",
        "cost": 2,
        "points": 2,
        "quote": "",
        "description": "On play: Restore 1 lost points to your cards in play.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "heal_points",
                "amount": 1,
                "target": {
                    "owner": "self",
                    "zones": [
                        "active"
                    ],
                    "selection": "all"
                }
            }
        ],
        "category": "misc"
    },
    "tough": {
        "id": "tough",
        "name": "Tough",
        "cost": 2,
        "points": 4,
        "quote": "",
        "description": "This card has a 50% chance to resist points reduction.",
        "effects": [
            {
                "trigger": "ongoing",
                "type": "points_protection",
                "chance": 50,
                "target": "self"
            }
        ],
        "category": "misc"
    },
    "juicy": {
        "id": "juicy",
        "name": "Juicy",
        "cost": 2,
        "points": 2,
        "quote": "",
        "description": "On play: Draw a card.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "draw_cards",
                "amount": 1
            }
        ],
        "category": "misc"
    },
    "bitter": {
        "id": "bitter",
        "name": "Bitter",
        "cost": 2,
        "points": 3,
        "quote": "",
        "description": "On play: Reduce the highest points enemy card by 1.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "reduce_points",
                "amount": 1,
                "target": {
                    "owner": "enemy",
                    "zones": [
                        "active"
                    ],
                    "selection": "highest_points",
                    "count": 1
                }
            }
        ],
        "category": "misc"
    },
    "sweet": {
        "id": "sweet",
        "name": "Sweet",
        "cost": 2,
        "points": 1,
        "quote": "",
        "description": "On play: Give 1 point to up to 2 random friendly cards in play.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "add_points",
                "amount": 1,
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
        "category": "misc"
    },
    "sour": {
        "id": "sour",
        "name": "Sour",
        "cost": 2,
        "points": 2,
        "quote": "",
        "description": "End of turn: Reduce a random enemy card's points by 1.",
        "effects": [
            {
                "trigger": "on_turn_end",
                "type": "reduce_points",
                "amount": 1,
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
        "category": "misc"
    },
    "salty": {
        "id": "salty",
        "name": "Salty",
        "cost": 2,
        "points": 2,
        "quote": "",
        "description": "When destroyed: Draw a card.",
        "effects": [
            {
                "trigger": "on_destroy",
                "type": "draw_cards",
                "amount": 1
            }
        ],
        "category": "misc"
    },
    "spicy": {
        "id": "spicy",
        "name": "Spicy",
        "cost": 3,
        "points": 2,
        "quote": "Hot, hot, hot!",
        "description": "On play: Reduce up to 2 random enemy cards' points by 1.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "reduce_points",
                "amount": 1,
                "target": {
                    "owner": "enemy",
                    "zones": [
                        "active"
                    ],
                    "selection": "random",
                    "count": 2
                }
            }
        ],
        "category": "misc"
    },
    "bland": {
        "id": "bland",
        "name": "Bland",
        "cost": 1,
        "points": 2,
        "quote": "Nothing to see here.",
        "description": "On play: This card gains 1 points.",
        "effects": [
            {
                "trigger": "on_play",
                "type": "add_points",
                "amount": 1,
                "target": "self"
            }
        ],
        "category": "misc"
    },
    "rancid": {
        "id": "rancid",
        "name": "Rancid",
        "cost": 3,
        "points": 3,
        "quote": "",
        "description": "When destroyed: Reduce up to 2 random enemy cards' points by 1.",
        "effects": [
            {
                "trigger": "on_destroy",
                "type": "reduce_points",
                "amount": 1,
                "target": {
                    "owner": "enemy",
                    "zones": [
                        "active"
                    ],
                    "selection": "random",
                    "count": 2
                }
            }
        ],
        "category": "misc"
    },
    "fresh": {
        "id": "fresh",
        "name": "Fresh",
        "cost": 2,
        "points": 2,
        "quote": "When does this expire?",
        "description": "When drawn: This card gains 1 points.",
        "effects": [
            {
                "trigger": "on_draw",
                "type": "add_points",
                "amount": 1,
                "target": "self"
            }
        ],
        "category": "misc"
    },
    "energy_reserves": {
        "id": "energy_reserves",
        "name": "Energy Reserves",
        "cost": 3,
        "points": 3,
        "quote": "",
        "description": "End of turn: Gain 1 energy next turn for each point of unspent energy this turn, up to 3 energy.",
        "effects": [
            {
                "trigger": "on_turn_end",
                "type": "modify_energy",
                "amount": 1,
                "duration": "next_turn",
                "condition": {
                    "type": "unspent_energy",
                    "operator": "gte",
                    "value": 1
                }
            },
            {
                "trigger": "on_turn_end",
                "type": "modify_energy",
                "amount": 1,
                "duration": "next_turn",
                "condition": {
                    "type": "unspent_energy",
                    "operator": "gte",
                    "value": 2
                }
            },
            {
                "trigger": "on_turn_end",
                "type": "modify_energy",
                "amount": 1,
                "duration": "next_turn",
                "condition": {
                    "type": "unspent_energy",
                    "operator": "gte",
                    "value": 3
                }
            }
        ],
        "category": "misc"
    },
    "bovine": {
        "id": "bovine",
        "name": "Bovine",
        "cost": 4,
        "points": 7,
        "quote": "",
        "category": "misc"
    },
    "shell": {
        "id": "shell",
        "name": "Shell",
        "cost": 2,
        "points": 3,
        "quote": "",
        "category": "misc"
    }
};

globalThis.MISC_CARDS = MISC_CARDS;
