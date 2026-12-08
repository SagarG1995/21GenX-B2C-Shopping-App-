import { createSlice } from "@reduxjs/toolkit"

interface categoryInterface {
    allCateogries: any[]
    parentCategoryMenu: any[],
}

const initialState: categoryInterface = {
    parentCategoryMenu: [],
    allCateogries: []
}

const categorySlice = createSlice({
    name: 'category',
    initialState,
    reducers: {
        setAllCategoryFilterMenu(state, action) {
            state.allCateogries = action.payload
        },
        setParentCategoryMenu(state, action) {
            state.parentCategoryMenu = action.payload
        },
        clearCategory() {
            return initialState
        }
    }
})

export const { setAllCategoryFilterMenu, setParentCategoryMenu, clearCategory } = categorySlice.actions
export default categorySlice.reducer