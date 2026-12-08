import { createSlice } from "@reduxjs/toolkit"


interface searchInterface {
    recentSearch: any[]
    trendingSearch: any[]
    weeklyTrending: any[]

    popularBrands: any[]
    recentVisitedProducts: any[]
}
const initialState: searchInterface = {
    recentSearch: [],
    trendingSearch: [],
    weeklyTrending: [],

    popularBrands: [],
    recentVisitedProducts: []
}

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setRecentSearch(state, action) {
            const search = action.payload;

            const recent = state.recentSearch.filter(
                item => item !== search
            );

            state.recentSearch = [
                search,
                ...recent,
            ].slice(0, 5);
        },
        deleteRecentSearch(state, action) {
            const recent = state.recentSearch.filter(i => i !== action.payload)
            state.recentSearch = recent
        },
        setTrendingSearch(state, action) {
            state.trendingSearch = action.payload
        },
        setWeeklyTrending(state, action) {
            state.weeklyTrending = action.payload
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

export const {
    setRecentSearch,
    deleteRecentSearch,
    setTrendingSearch,
    setWeeklyTrending,

    setPopularBrands,
    setRecentVisitedProducts,

    clearSearch
} = searchSlice.actions
export default searchSlice.reducer