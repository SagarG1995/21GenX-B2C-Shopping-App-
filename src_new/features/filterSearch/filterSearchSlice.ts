import { createSlice, PayloadAction } from "@reduxjs/toolkit"

export type FilterKey = 'category' | 'gender' | 'brand' | 'price';

type SelectedFilters = Record<FilterKey, string[]>;

interface filterInterface {
    selectedLeftFilter: FilterKey,
    selectedFilters: SelectedFilters
    selectedSort: string
    search: string
    filters: Record<FilterKey, string[]>
}

const createEmptyFilters = (): SelectedFilters => ({
    category: [],
    gender: [],
    brand: [],
    price: []
});

const initialState: filterInterface = {
    selectedLeftFilter: 'category',
    selectedFilters: createEmptyFilters(),
    selectedSort: 'nosort',
    search: '',
    filters: createEmptyFilters(),
}

const filterSlice = createSlice({
    name: 'filtersearch',
    initialState,
    reducers: {
        setSearchFilters(state, action: PayloadAction<{ key: FilterKey; value: string[] }>) {
            state.filters = {
                ...state.filters,
                [action.payload.key]: action.payload.value,
            };
        },
        setSearchValue(state, action: PayloadAction<string>) {
            state.search = action.payload;
        },
        setSelectedSearchProductSort(state, action: PayloadAction<string>) {
            state.selectedSort = action.payload;
        },
        setSelectedSearchProductLeftFilter(state, action: PayloadAction<FilterKey>) {
            state.selectedLeftFilter = action.payload
        },
        // toggle a single value on/off for a given filter key (checkbox behavior)
        toggleSearchProductFilterValue(state, action: PayloadAction<{ key: FilterKey; value: string }>) {
            const { key, value } = action.payload;
            const list = state.selectedFilters[key];
            const index = list.indexOf(value);
            if (index === -1) {
                list.push(value);
            } else {
                list.splice(index, 1);
            }
        },
        // replace all selected values for one filter key at once
        setSearchProductFilterValues(state, action: PayloadAction<{ key: FilterKey; values: string[] }>) {
            state.selectedFilters[action.payload.key] = action.payload.values
        },
        // clear one filter key
        clearSearchProductFilter(state, action: PayloadAction<FilterKey>) {
            state.selectedFilters[action.payload] = [];
        },
        // clear all filters
        clearSearchProductAllFilters(state) {
            state.selectedFilters = createEmptyFilters()
            state.selectedSort = 'nosort'
        },
        clearFilterSearch() {
            return initialState
        }
    }
})

export const {
    setSearchFilters,
    setSearchValue,
    setSelectedSearchProductSort,
    setSelectedSearchProductLeftFilter,
    toggleSearchProductFilterValue,
    setSearchProductFilterValues,
    clearSearchProductFilter,
    clearSearchProductAllFilters,
    clearFilterSearch
} = filterSlice.actions
export default filterSlice.reducer