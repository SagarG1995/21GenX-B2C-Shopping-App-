import { createSlice } from "@reduxjs/toolkit"

interface Interface {
    wishlistIds: Array<any>
}

const initialState: Interface = {
    wishlistIds: []
}

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState,
    reducers: {

        setToWishlistIds(state, action) {
            state.wishlistIds = action.payload
        },
        pushToWishlistIds(state, action) {
            const id = action.payload
            const find = state.wishlistIds?.findIndex(i => i === id)
            if (find === -1) {
                state.wishlistIds?.push(action.payload)
            }
        },
        removeFromWishlistIds(state, action) {
            state.wishlistIds = state.wishlistIds?.filter(i => i !== action.payload)
        },
        clearWishlist() {
            return initialState
        }
    }
})

export const { setToWishlistIds, pushToWishlistIds, removeFromWishlistIds, clearWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer