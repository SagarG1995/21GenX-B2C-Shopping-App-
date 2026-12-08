import { createSlice } from "@reduxjs/toolkit"

interface Interface {
    country: Array<any>
    alphabeticCountry: Array<any>,
}

const initialState: Interface = {
    country: [],
    alphabeticCountry: []
}

const countrySlice = createSlice({
    name: 'country',
    initialState,
    reducers: {
        setAlphabeticCountry(state, action) {
            state.alphabeticCountry = action.payload
        },
        setCountry(state, action) {
            state.country = action.payload
        },
        clearCountry() {
            return initialState
        }
    }
})

export const { setAlphabeticCountry, setCountry, clearCountry } = countrySlice.actions
export default countrySlice.reducer