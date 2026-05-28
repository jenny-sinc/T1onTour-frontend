import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './slices/uiSlice';
import searchReducer from './slices/searchSlice';
import submitReducer from './slices/submitSlice';
import { stateLogger } from './middleware/stateLogger';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    search: searchReducer,
    submit: submitReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(stateLogger)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
