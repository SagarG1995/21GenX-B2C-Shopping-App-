import { createSlice } from "@reduxjs/toolkit"

interface brandInterface {
    brands: any[],
    alphabeticBrands: any[]
}

const initialState: brandInterface = {
    brands: [],
    alphabeticBrands: []
}

const brandSlice = createSlice({
    name: 'brand',
    initialState,
    reducers: {
        setBrands(state, action) {
            state.brands = action.payload
        },
        setAlphabeticBrands(state, action) {
            state.alphabeticBrands = action.payload
        },
        clearBrand() {
            return initialState
        }
    }
})

export const { setBrands, setAlphabeticBrands, clearBrand } = brandSlice.actions
export default brandSlice.reducer