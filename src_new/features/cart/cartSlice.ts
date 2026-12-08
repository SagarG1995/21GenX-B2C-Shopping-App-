import { createSlice } from "@reduxjs/toolkit"

interface Interface {
    saveLaterProducts: any[]
    cartProductIds: any[]
    cartItems: any[]
    cartMetaData?: Record<string, any>
    isWalletAdded?: boolean
    selectedCoupon?: Record<string, any> | null
    engravingData: Record<string, any>
    giftPackagingData?: Record<string, any> | null
}

const initialState: Interface = {
    saveLaterProducts: [],
    cartProductIds: [],
    cartItems: [],
    cartMetaData: {},
    isWalletAdded: false,
    selectedCoupon: null,
    engravingData: {},
    giftPackagingData: null
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {

        setCartItems(state, action) {
            state.cartItems = action.payload
        },
        setCartMetaData(state, action) {
            state.cartMetaData = action.payload
        },
        setSelectedCoupon(state, action) {
            state.selectedCoupon = action.payload
        },
        setIsWalletAdded(state, action) {
            state.isWalletAdded = action.payload
        },
        setEngraving: (state, action) => {
            state.engravingData = { ...state.engravingData, ...action.payload }
        },
        removeEngraving: (state, action) => {
            if (state.engravingData)
                delete state.engravingData[action.payload]
        },
        setGiftPackagingData(state, action) {
            state.giftPackagingData = action.payload
        },
        setBulkAddToCartProductIds(state, action) {
            state.cartProductIds = action.payload
        },
        setAddToCartProductIds(state, action) {
            if (!state.cartProductIds.includes(action.payload))
                state.cartProductIds.push(action.payload)
        },
        setDeleteCartProductIds(state, action) {
            if (state.cartProductIds.includes(action.payload)) {
                state.cartProductIds = state.cartProductIds?.filter(i => i !== action.payload)
            }
        },

        setSaveLaterProducts(state, action) {
            state.saveLaterProducts = action.payload;
        },
        clearCart() {
            return initialState
        }
    }
})

export const { setBulkAddToCartProductIds, setAddToCartProductIds, setSaveLaterProducts, setDeleteCartProductIds, setEngraving, removeEngraving, setGiftPackagingData, setCartMetaData, setSelectedCoupon, setIsWalletAdded, setCartItems, clearCart } = cartSlice.actions
export default cartSlice.reducer