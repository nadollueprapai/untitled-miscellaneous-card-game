const EVENTS = {
    spores: {
        id: "spores",
        name: "Spores",
        quote: "placeholder",
        description: "When this event begins, each player draws 2 cards and destroys a random card in hand.",
        effects: [
            {
                type: "draw_cards",
                amount: 2
            },
            {
                type: "destroy_random_card",
                amount: 1,
                zone: "hand"
            }
        ]
    },

    alien_terraforming: {
        id: "alien_terraforming",
        name: "Alien Terraforming",
        quote: "placeholder",
        description: "When this event begins, each player draws 1 land card and summons a random card from their hand.",
        effects: [
            {
                type: "draw_filtered_cards",
                amount: 1,
                filter: {
                    operator: "and",
                    conditions: [
                        {
                            property: "category",
                            operator: "eq",
                            value: "land"
                        }
                    ]
                }
            },
            {
                type: "summon_random_card",
                amount: 1,
                zone: "hand"
            }
        ]
    },

    age_of_dragons: {
        id: "age_of_dragons",
        name: "Age Of Dragons",
        quote: "placeholder",
        description: "When this event begins, each player draws a unit that costs more than 5.",
        effects: [
            {
                type: "draw_filtered_cards",
                amount: 1,
                filter: {
                    operator: "and",
                    conditions: [
                        {
                            property: "category",
                            operator: "eq",
                            value: "unit"
                        },
                        {
                            property: "cost",
                            operator: "gt",
                            value: 5
                        }
                    ]
                }
            }
        ]
    },

    age_of_crabs: {
        id: "age_of_crabs",
        name: "Age Of Crabs",
        quote: "placeholder",
        description: "When this event begins, each player draws 2 units that costs less than 3.",
        effects: [
            {
                type: "draw_filtered_cards",
                amount: 2,
                filter: {
                    operator: "and",
                    conditions: [
                        {
                            property: "category",
                            operator: "eq",
                            value: "unit"
                        },
                        {
                            property: "cost",
                            operator: "lt",
                            value: 3
                        }
                    ]
                }
            }
        ]
    },

    storm: {
        id: "storm",
        name: "Storm",
        quote: "placeholder",
        description: "When this event begins, each card in play has a 10% chance of being destroyed.",
        effects: [
            {
                type: "destroy_chance",
                chance: 10
            }
        ]
    },

    glacial_shift: {
        id: "glacial_shift",
        name: "Glacial Shift",
        quote: "placeholder",
        description: "Cards cost 1 more energy to play while this event is in play.",
        effects: [
            {
                type: "modify_turn",
                cardCost: 1
            }
        ]
    },

    showers: {
        id: "showers",
        name: "Showers",
        quote: "placeholder",
        description: "Players gain 1 energy at the start of each turn while this event is in play.",
        effects: [
            {
                type: "modify_turn",
                energy: 1
            }
        ]
    },

    depletion: {
        id: "depletion",
        name: "Depletion",
        quote: "placeholder",
        description: "Drawing costs 1 more energy while this event is in play.",
        effects: [
            {
                type: "modify_turn",
                drawCost: 1
            }
        ]
    },

    depression: {
        id: "depression",
        name: "Depression",
        quote: "placeholder",
        description: "Players lose 1 energy at the start of each turn while this event is in play.",
        effects: [
            {
                type: "modify_turn",
                energy: -1
            }
        ]
    },

    eruption: {
        id: "eruption",
        name: "Eruption",
        quote: "placeholder",
        description: "When this event begins, players draw or destroy random cards until each has 5 cards in hand.",
        effects: [
            {
                type: "set_hand_size",
                handSize: 5
            }
        ]
    },

    prosperity: {
        id: "prosperity",
        name: "Prosperity",
        quote: "placeholder",
        description: "Each player gains 1 energy at the start of each turn.",
        effects: [
            { type: "modify_turn", energy: 1 }
        ]
    },

    lunar_eclipse: {
        id: "lunar_eclipse",
        name: "Lunar Eclipse",
        quote: "placeholder",
        description: "At the start of each turn, there is a 50% chance to destroy a random card on each side.",
        effects: [
            { type: "modify_turn", eclipseDestruction: true }
        ]
    },

    lunar_retreat: {
        id: "lunar_retreat",
        name: "Lunar Retreat",
        quote: "placeholder",
        description: "Cards cost 1 less energy while this event is in play.",
        effects: [
            { type: "modify_turn", cardCost: -1 }
        ]
    },

    lunar_advance: {
        id: "lunar_advance",
        name: "Lunar Advance",
        quote: "placeholder",
        description: "Each player draws 1 additional card whenever they draw.",
        effects: [
            { type: "modify_turn", drawBonus: 1 }
        ]
    },

    enlightenment: {
        id: "enlightenment",
        name: "Enlightenment",
        quote: "placeholder",
        description: "Players draw an additional card whenever they draw while this event is in play.",
        effects: [
            {
                type: "modify_turn",
                drawBonus: 1
            }
        ]
    },

    asteroid_impact: {
        id: "asteroid_impact",
        name: "Asteroid Impact",
        quote: "placeholder",
        description: "When this event begins, there is a 50% chance to destroy the highest-points card on each side.",
        effects: [
            {
                type: "multiple",
                condition: {
                    type: "roll",
                    sides: 100,
                    operator: "lte",
                    value: 50
                },
                effects: [
                    {
                        type: "destroy_card",
                        target: {
                            owner: "self",
                            zones: ["active"],
                            selection: "highest_points",
                            count: 1
                        }
                    },
                    {
                        type: "destroy_card",
                        target: {
                            owner: "enemy",
                            zones: ["active"],
                            selection: "highest_points",
                            count: 1
                        }
                    }
                ]
            }
        ]
    },

    overpopulation: {
        id: "overpopulation",
        name: "Overpopulation",
        quote: "placeholder",
        description: "1 unit card is destroyed at the end of each player's turn.",
        effects: [
            { type: "destroy_random_unit", amount: 1 }
        ]
    },

    atmospheric_thickening: {
        id: "atmospheric_thickening",
        name: "Atmospheric Thickening",
        quote: "placeholder",
        description: "End of turn effects do not trigger.",
        effects: [
            { type: "modify_turn", suppressEndTurnEffects: true }
        ]
    },

    harmony: {
        id: "harmony",
        name: "Harmony",
        quote: "placeholder",
        description: "No cards can be destroyed while this is in play.",
        effects: [
            { type: "modify_turn", destructionProtection: true }
        ]
    },

    
};
