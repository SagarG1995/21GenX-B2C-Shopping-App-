import { createSlice } from "@reduxjs/toolkit"

interface Interface {
    address: Array<any>,
    defaultAddress: Record<string, any>
    pincodeAvailablility?: { pincode: string, deliveryDate: string } | null
}

const initialState: Interface = {
    address: [],
    defaultAddress: {},
    pincodeAvailablility: null
}

const addressSlice = createSlice({
    name: 'address',
    initialState,
    reducers: {
        setAddress(state, action) {
            state.address = action.payload
        },
        setDefaultAddress(state, action) {
            state.defaultAddress = action.payload
        },
        setPincodeAvailablility(state, action) {
            state.pincodeAvailablility = action.payload
        },
        clearAddress() {
            return initialState
        }
    }
})

export const { setAddress, setPincodeAvailablility, setDefaultAddress, clearAddress } = addressSlice.actions
export default addressSlice.reducer