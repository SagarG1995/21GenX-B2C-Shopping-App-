import { createSlice } from "@reduxjs/toolkit"

interface utilityInterface {
    utilityMenu: any[]
}

const initialState: utilityInterface = {
    utilityMenu: []
}

const utilitySlice = createSlice({
    name: 'utility',
    initialState,
    reducers: {
        setUtilityMenu(state, action) {
            state.utilityMenu = action.payload
        },
        clearUtility() {
            return initialState
        }
    }
})

export const { setUtilityMenu, clearUtility } = utilitySlice.actions
export default utilitySlice.reducer