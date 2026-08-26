import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { INSULIN_GROUPS } from '../../data/insulinData'; // Adjust path if needed

interface SearchState {
    filters: {
        insulinTypes: string[];
        insulinFormats: { vial: boolean; cartridge: boolean; prefill: boolean };
        distance: number;
    };
    rawLocations: any[];
    searchCoords: { lng: number, lat: number } | null;
}

const initialState: SearchState = {
    filters: {
        insulinTypes: [],
        insulinFormats: { vial: true, cartridge: true, prefill: true },
        distance: 5,
    },
    rawLocations: [],
    searchCoords: null,
    // {
    // lng: -43.154554,
    // lat: -22.9494455,
    // },
};

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setFilters(state, action: PayloadAction<Partial<SearchState['filters']>>) {
            state.filters = { ...state.filters, ...action.payload };
        },
        setRawLocations(state, action: PayloadAction<any[]>) {
            state.rawLocations = action.payload;
        },
        setSearchCoords(state, action) {
            state.searchCoords = action.payload;
        }
    },
});

export const { setFilters, setRawLocations, setSearchCoords } = searchSlice.actions;
export default searchSlice.reducer;