import { createSlice, PayloadAction } from "@reduxjs/toolkit"

export type FilterKey = 'category' | 'gender' | 'brand' | 'country' | 'award' | 'utility' | 'price';

type SelectedFilters = Record<FilterKey, string[]>;

interface filterInterface {
    selectedLeftFilter: FilterKey | string
    selectedFilters: SelectedFilters,
    selectedSort: string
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
    selectedLeftFilter: 'category',
    selectedFilters: emptyFilters,
    selectedSort: 'nosort',
    search: '',
    refreshId: 0,
}

const filterSlice = createSlice({
    name: 'productfilter',
    initialState,
    reducers: {

        setProductFilterRefreshId(state, action: PayloadAction<number>) {
            state.refreshId = action.payload;
        },

        setProductFilterSearchValue(state, action: PayloadAction<string>) {
            state.search = action.payload;
        },

        setSelectedProductFilterSort(state, action: PayloadAction<string>) {
            state.selectedSort = action.payload;
        },

        setSelectedLeftProductFilter(state, action: PayloadAction<FilterKey>) {
            state.selectedLeftFilter = action.payload
        },

        // toggle a single value on/off for a given filter key (checkbox behavior)
        toggleProductFilterValue(state, action: PayloadAction<{ key: FilterKey; value: string }>) {
            const { key, value } = action.payload;
            const list = state.selectedFilters[key];
            const index = list.indexOf(value);
            if (index === -1) {
                list.push(value);
            } else {
                list.splice(index, 1);
            }
        },

        // select only one value
        setSingleProductFilterValue(
            state,
            action: PayloadAction<{ key: FilterKey; value: string }>
        ) {
            const { key, value } = action.payload;

            // If clicking the already-selected value, unselect it
            if (state.selectedFilters[key][0] === value) {
                state.selectedFilters[key] = [];
            } else {
                state.selectedFilters[key] = [value];
            }
        },

        // replace all selected values for one filter key at once
        setProductFilterValues(state, action: PayloadAction<{ key: FilterKey; values: string[] }>) {
            state.selectedFilters[action.payload.key] = action.payload.values
        },

        // clear one filter key
        clearProductFilter(state, action: PayloadAction<FilterKey>) {
            state.selectedFilters[action.payload] = [];
        },

        // clear all filters
        clearAllProductFilters(state) {
            state.selectedFilters = emptyFilters
            state.selectedSort = 'nosort'
        },
    }
})

export const {
    setProductFilterRefreshId,
    setProductFilterSearchValue,
    setSelectedProductFilterSort,
    setSelectedLeftProductFilter,
    toggleProductFilterValue,
    setSingleProductFilterValue,
    setProductFilterValues,
    clearProductFilter,
    clearAllProductFilters,
} = filterSlice.actions
export default filterSlice.reducer