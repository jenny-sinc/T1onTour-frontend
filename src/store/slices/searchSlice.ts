import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SearchState {
    filters: {
        insulinTypes: { longActing: boolean; rapidActing: boolean };
        insulinFormats: { vial: boolean; cartridge: boolean; prefill: boolean };
        distance: number;
    };
    rawLocations: any[];
    searchCoords: { lng: number, lat: number };
}

const initialState: SearchState = {
    filters: {
        insulinTypes: { longActing: true, rapidActing: true },
        insulinFormats: { vial: true, cartridge: true, prefill: true },
        distance: 5,
    },
    rawLocations: [],
    searchCoords: { lng: -1.548756, lat: 53.794253 },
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