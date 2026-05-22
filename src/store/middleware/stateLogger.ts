import { Middleware } from '@reduxjs/toolkit';

export const stateLogger: Middleware = (store) => (next) => (action: any) => {
    // 1. Get state BEFORE the action
    const prevState = store.getState();

    // 2. Let the action reach the reducers
    const result = next(action);

    // 3. Get state AFTER the action
    const nextState = store.getState();

    console.group(`Action: ${action.type}`);
    console.log('%c Prev State:', 'color: #9E9E9E; font-weight: bold;', prevState);
    console.log('%c Action Payload:', 'color: #03A9F4; font-weight: bold;', action.payload);
    console.log('%c Next State:', 'color: #4CAF50; font-weight: bold;', nextState);
    console.groupEnd();

    return result;
};
