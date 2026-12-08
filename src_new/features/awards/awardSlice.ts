import { createSlice } from "@reduxjs/toolkit"

interface Interface {
    awards: Array<any>,
    alphabeticAwards: Array<any>
}

const initialState: Interface = {
    awards: [],
    alphabeticAwards: []
}

const awardsSlice = createSlice({
    name: 'award',
    initialState,
    reducers: {
        setAlphabeticAwards(state, action) {
            state.alphabeticAwards = action.payload
        },
        setAwards(state, action) {
            state.awards = action.payload
        },
        clearAwards() {
            return initialState
        }
    }
})

export const { setAlphabeticAwards, setAwards, clearAwards } = awardsSlice.actions
export default awardsSlice.reducer