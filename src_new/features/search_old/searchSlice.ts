import { createSlice } from "@reduxjs/toolkit"

interface brandInterface {
    recentSearch: any[]
    popularBrands: any[]
    recentVisitedProducts: any[]
}

const initialState: brandInterface = {
    recentSearch: [],
    popularBrands: [],
    recentVisitedProducts: []
}

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setRecentSearch(state, action) {
            state.recentSearch = action.payload
        },
        setPopularBrands(state, action) {
            state.popularBrands = action.payload
        },
        setRecentVisitedProducts(state, action) {
            state.recentVisitedProducts = action.payload
        },
        clearSearch() {
            return initialState
        }
    }
})

export const { setRecentSearch, setPopularBrands, setRecentVisitedProducts, clearSearch } = searchSlice.actions
export default searchSlice.reducer