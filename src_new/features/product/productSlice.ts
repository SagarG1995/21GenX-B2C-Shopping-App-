import { createSlice } from "@reduxjs/toolkit"

const MAX_CACHED_PRODUCTS = 10;

interface productInterface {
    productIds: Array<any>
    productDetailsMeta: Record<string, any>,
    recentViewProducts: Array<any>
    notifyProductsIds: Array<any>
    notifyRequestProductId?: string
    showProductNotifyModal?: boolean
}
const initialState: productInterface = {
    productIds: [],
    productDetailsMeta: {},
    recentViewProducts: [],
    notifyProductsIds: [],
    notifyRequestProductId: '',
    showProductNotifyModal: false
}

const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
        setProductDetailsMeta(state, action) {
            const product = action.payload;
            const id = product._id;
            // If already cached, just update
            if (state.productDetailsMeta[id]) {
                state.productDetailsMeta[id] = product;
                return;
            }

            // Evict oldest if over limit
            if (state.productIds.length >= MAX_CACHED_PRODUCTS) {
                const oldestId = state.productIds.shift();   // remove from front
                delete state.productDetailsMeta[oldestId];            // free memory
            }

            state.productDetailsMeta[id] = product;
            state.productIds.push(id);
        },
        setRecentViewProducts(state, action) {
            if (state.recentViewProducts?.length <= 10) {
                if (state.recentViewProducts?.includes(action.payload) === false) {
                    state.recentViewProducts.push(action.payload)
                }
            }
        },
        setNotifyProductIds(state, action) {
            if (!state.notifyProductsIds.includes(action.payload))
                state.notifyProductsIds.push(action.payload)
        },
        setNotifyRequestProductId(state, action) {
            state.notifyRequestProductId = action.payload
        },
        setShowProductNotifyModal(state, action) {
            state.showProductNotifyModal = action.payload
        },
        clearProduct() {
            return initialState
        }
    }
})

export const {
    setRecentViewProducts,
    setProductDetailsMeta,
    setNotifyProductIds,
    setShowProductNotifyModal,
    setNotifyRequestProductId,
    clearProduct
} = productSlice.actions
export default productSlice.reducer