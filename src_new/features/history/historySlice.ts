import { createSlice } from "@reduxjs/toolkit"

interface brandInterface {
    selectedProducts: any[],
    selectedBrands: any[]
}

const initialState: brandInterface = {
    selectedBrands: [],
    selectedProducts: []
}

const historySlice = createSlice({
    name: 'history',
    initialState,
    reducers: {
        setBulkSelectedBrands(state, action) {
            state.selectedBrands = action.payload
        },
        setSelectedBrands(state, action) {
            if (state.selectedBrands?.includes(action.payload))
                state.selectedBrands = state.selectedBrands?.filter(i => i !== action.payload)
            else
                state.selectedBrands.push(action.payload)
        },
        setBulkSelectedProducts(state, action) {
            state.selectedProducts = action.payload
        },
        setSelectedProducts(state, action) {
            if (state.selectedProducts?.includes(action.payload))
                state.selectedProducts = state.selectedProducts?.filter(i => i !== action.payload)
            else
                state.selectedProducts.push(action.payload)
        },
        clearHistory() {
            return initialState
        }
    }
})

export const { setBulkSelectedBrands, setSelectedBrands, setBulkSelectedProducts, setSelectedProducts, clearHistory } = historySlice.actions
export default historySlice.reducer