import { createSelector } from '@reduxjs/toolkit';
import { RootState } from './index';

const selectRawLocations = (state: RootState) => state.search.rawLocations;
const selectFilters = (state: RootState) => state.search.filters;

export const selectVisibleMarkers = createSelector(
    [selectRawLocations, selectFilters],
    (locations, filters) => {
        return locations.filter(loc => {
            // 1. Match Insulin Type 
            // Using 'Rapid Acting' to match your Supabase logs
            const typeMatch =
                (loc.insulin_type === 'Long Acting' && filters.insulinTypes.longActing) ||
                (loc.insulin_type === 'Rapid Acting' && filters.insulinTypes.rapidActing) ||
                (loc.insulin_type === 'Mixed' && filters.insulinTypes.rapidActing);

            // 2. Match Format
            // Mapping 'pen' from DB to 'prefill' in UI
            const formatMatch =
                (loc.format === 'vial' && filters.insulinFormats.vial) ||
                (loc.format === 'cartridge' && filters.insulinFormats.cartridge) ||
                (loc.format === 'pen' && filters.insulinFormats.prefill) ||
                (loc.format === 'vial' && filters.insulinFormats.vial);

            // Return true only if it matches a selected Type AND a selected Format
            return typeMatch && formatMatch;
        });
    }
);
