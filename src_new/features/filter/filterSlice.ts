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
    name: 'filter',
    initialState,
    reducers: {

        setRefreshId(state, action: PayloadAction<number>) {
            state.refreshId = action.payload;
        },

        setSearchValue(state, action: PayloadAction<string>) {
            state.search = action.payload;
        },

        setSelectedSort(state, action: PayloadAction<string>) {
            state.selectedSort = action.payload;
        },

        setSelectedLeftFilter(state, action: PayloadAction<FilterKey>) {
            state.selectedLeftFilter = action.payload
        },

        // toggle a single value on/off for a given filter key (checkbox behavior)
        toggleFilterValue(state, action: PayloadAction<{ key: FilterKey; value: string }>) {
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
        setSingleFilterValue(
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
        setFilterValues(state, action: PayloadAction<{ key: FilterKey; values: string[] }>) {
            state.selectedFilters[action.payload.key] = action.payload.values
        },

        // clear one filter key
        clearFilter(state, action: PayloadAction<FilterKey>) {
            state.selectedFilters[action.payload] = [];
        },

        // clear all filters
        clearAllFilters(state) {
            state.selectedFilters = emptyFilters
            state.selectedSort = 'nosort'
        },
    }
})

export const {
    setRefreshId,
    setSearchValue,
    setSelectedSort,
    setSelectedLeftFilter,
    toggleFilterValue,
    setSingleFilterValue,
    setFilterValues,
    clearFilter,
    clearAllFilters,
} = filterSlice.actions
export default filterSlice.reducer