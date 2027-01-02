import type { IOrder, IUser } from "@/App";
import type { Product } from "@/components/products/types";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface publicState {
    allPublicPartners: IUser[];
    allPublicProducts: Product[];
    allOrders: IOrder[];
}

const initialState: publicState = {
    allPublicPartners: [],
    allPublicProducts: [],
    allOrders: []
}



const publicSlice = createSlice({
    name: "public",
    initialState,
    reducers: {
        setAllPublicPartners: (state, action: PayloadAction<IUser[]>) => {
            state.allPublicPartners = action.payload;
        },

        setAllPublicProducts: (state, action: PayloadAction<Product[]>) => {
            state.allPublicProducts = action.payload;
        },

        setAllOrdersData: (state, action: PayloadAction<IOrder[]>) => {
            state.allOrders = action.payload;
        }
    }
})

export const { setAllPublicPartners, setAllPublicProducts, setAllOrdersData } = publicSlice.actions;

export default publicSlice.reducer;