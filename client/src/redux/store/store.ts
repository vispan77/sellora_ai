import { configureStore } from "@reduxjs/toolkit";
import userSlice from "../slice/userSlice";
import publicSlice from "../slice/publicSlice";

const store = configureStore({
    reducer: {
        user: userSlice,
        public: publicSlice
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store

