import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './CounterState/CounterSlice' // ✅ DEFAULT IMPORT

export const makeStore = () => {
    return configureStore({
        reducer: {
            counter: counterReducer, // ✅ reducer function
        },
    })
}

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
