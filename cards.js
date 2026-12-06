// Card category modules must be loaded before this file.
const CARDS_BY_CATEGORY = {
    units: globalThis.UNIT_CARDS || {},
    miscellaneous: globalThis.MISC_CARDS || {},
    lands: globalThis.LAND_CARDS || {}
};

const CARDS = {
    ...CARDS_BY_CATEGORY.miscellaneous,
    ...CARDS_BY_CATEGORY.units,
    ...CARDS_BY_CATEGORY.lands
};
