import type { IUser } from "@/App";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


interface IUserState {
    user: IUser | null,
    loading: boolean
}

const inititalState: IUserState = {
    user: null,
    loading: true
}


const userSlice = createSlice({
    name: "user",
    initialState: inititalState,
    reducers: {

        setUserData: (state, action: PayloadAction<IUser | null>) => {
            state.user = action.payload
        },

        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload
        },

        logoutUser: (state) => {
            state.user = null
        }

    }
    
})

export const {setUserData, setLoading, logoutUser} = userSlice.actions;
export default userSlice.reducer;
