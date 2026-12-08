import { createSlice, PayloadAction } from "@reduxjs/toolkit"

export type FilterKey = 'category' | 'gender' | 'brand' | 'country' | 'award' | 'utility' | 'price';

type SelectedFilters = Record<FilterKey, string[]>;

interface filterInterface {
    promotionFilterLists: SelectedFilters
    selectedLeftPromotionFilter: FilterKey | string
    selectedPromotionFilters: SelectedFilters,
    selectedPromotionSort: string
    search: string
    refreshId: number;
}

const emptyFilters: SelectedFilters = {
    category: [],
    gender: [],
    brand: [],
    country: [],
    award: [],
    utility: [],
    price: []
};

const initialState: filterInterface = {
    promotionFilterLists: emptyFilters,
    selectedLeftPromotionFilter: 'category',
    selectedPromotionFilters: emptyFilters,
    selectedPromotionSort: 'nosort',
    search: '',
    refreshId: 0,
}

const promotionSlice = createSlice({
    name: 'promotion',
    initialState,
    reducers: {

        setPromotionFilterLists(state, action: PayloadAction<any>) {
            state.promotionFilterLists = action.payload
        },

        setRefreshId(state, action: PayloadAction<number>) {
            state.refreshId = action.payload;
        },

        setSearchPromotionValue(state, action: PayloadAction<string>) {
            state.search = action.payload;
        },

        setSelectedPromotionSort(state, action: PayloadAction<string>) {
            state.selectedPromotionSort = action.payload;
        },

        setSelectedLeftPromotionFilter(state, action: PayloadAction<FilterKey>) {
            state.selectedLeftPromotionFilter = action.payload
        },

        // toggle a single value on/off for a given filter key (checkbox behavior)
        togglePromotionFilterValue(state, action: PayloadAction<{ key: FilterKey; value: string }>) {
            const { key, value } = action.payload;
            const list = state.selectedPromotionFilters[key];
            const index = list.indexOf(value);
            if (index === -1) {
                list.push(value);
            } else {
                list.splice(index, 1);
            }
        },

        // replace all selected values for one filter key at once
        setPromotionFilterValues(state, action: PayloadAction<{ key: FilterKey; values: string[] }>) {
            state.selectedPromotionFilters[action.payload.key] = action.payload.values
        },

        // clear one filter key
        clearPromotionFilter(state, action: PayloadAction<FilterKey>) {
            state.selectedPromotionFilters[action.payload] = [];
        },

        // clear all filters
        clearAllPromotionFilters(state) {
            state.selectedPromotionFilters = {
                category: [],
                gender: [],
                brand: [],
                country: [],
                award: [],
                utility: [],
                price: []
            };
            state.selectedPromotionSort = 'nosort'
        },
    }
})

export const {
    setPromotionFilterLists,
    setRefreshId,
    setSearchPromotionValue,
    setSelectedPromotionSort,
    setSelectedLeftPromotionFilter,
    togglePromotionFilterValue,
    setPromotionFilterValues,
    clearPromotionFilter,
    clearAllPromotionFilters,
} = promotionSlice.actions
export default promotionSlice.reducer