import { createSelector } from '@reduxjs/toolkit';
import { RootState } from './index';

const selectRawLocations = (state: RootState) => state.search.rawLocations;
const selectFilters = (state: RootState) => state.search.filters;

// ─── DEFINE MEDICINE ID CATEGORY MAPS ──────────────────────────────────────
// These group your granular brand IDs into your legacy DB categories
// to create a reliable functional bridge.
const LONG_ACTING_IDS = ['lantus', 'levemir', 'tresiba', 'abasaglar', 'semglee', 'toujeo'];
const RAPID_ACTING_IDS = ['novorapid', 'humalog', 'apidra', 'fiasp', 'actrapid', 'humulin-s', 'insuman-rapid', 'hypurin-bovine-neutral', 'hypurin-porcine-neutral'];
const MIXED_IDS = ['humalog-mix25', 'humalog-mix50', 'novomix-30', 'humulin-m3', 'insuman-comb-25', 'insuman-comb-15', 'insuman-comb-50', 'hypurin-porcine-mix'];
const INTERMEDIATE_IDS = ['insuman-basal', 'insulatard', 'humulin-i', 'hypurin-bovine-iso', 'hypurin-porcine-iso', 'hypurin-bovine-lente'];

export const selectVisibleMarkers = createSelector(
    [selectRawLocations, selectFilters],
    (locations, filters) => {
        return locations.filter(loc => {
            // 1. REFACTORED: Match Insulin Type Category against Selected String IDs
            const typeMatch = (() => {
                if (!filters.insulinTypes || filters.insulinTypes.length === 0) return false;

                if (loc.insulin_type === 'Long Acting') {
                    return filters.insulinTypes.some(id => LONG_ACTING_IDS.includes(id));
                }

                if (loc.insulin_type === 'Rapid Acting') {
                    return filters.insulinTypes.some(id => RAPID_ACTING_IDS.includes(id));
                }

                if (loc.insulin_type === 'Mixed') {
                    // Falls back to true if any Mixed OR Rapid acting brand mappings are selected
                    return filters.insulinTypes.some(id => MIXED_IDS.includes(id) || RAPID_ACTING_IDS.includes(id));
                }

                // If the DB has an unmapped or custom type category, let it pass by default
                return true;
            })();

            // 2. Match Format (Kept identical to your working logic)
            // Mapping 'pen' from DB to 'prefill' in UI
            const formatMatch =
                (loc.format === 'vial' && filters.insulinFormats.vial) ||
                (loc.format === 'cartridge' && filters.insulinFormats.cartridge) ||
                (loc.format === 'pen' && filters.insulinFormats.prefill);

            // Return true only if it matches a selected Type AND a selected Format
            return typeMatch && formatMatch;
        });
    }
);
