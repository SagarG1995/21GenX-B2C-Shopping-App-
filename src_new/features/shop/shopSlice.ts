import { createSlice } from "@reduxjs/toolkit"

interface shopInterface {
    menu: any[]
}

const initialState: shopInterface = {
    menu: []
}

const shopSlice = createSlice({
    name: 'shop',
    initialState,
    reducers: {
        setShopMenu(state, action) {
            state.menu = action.payload
        },
        clearShop() {
            return initialState
        }
    }
})

export const { setShopMenu, clearShop } = shopSlice.actions
export default shopSlice.reducer