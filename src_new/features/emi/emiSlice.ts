import { createSlice } from "@reduxjs/toolkit"

interface Interface {
    checkoutEmiPlans: Array<any>,
    selectedEmiPlanData: {
        bankcode: string
        bankname: string
        tenure: string
        monthly: string
        interestrate: string
        interestpayable: string
        totalpayable: string
    }
}

const initialState: Interface = {
    checkoutEmiPlans: [],
    selectedEmiPlanData: {
        bankname: '',
        bankcode: '',
        tenure: '',
        monthly: '',
        interestrate: '',
        interestpayable: '',
        totalpayable: ''
    }
}

const emiSlice = createSlice({
    name: 'emi',
    initialState,
    reducers: {
        setCheckoutEmiPlans(state, action) {
            state.checkoutEmiPlans = action.payload
        },
        setSelectedEmiPlanData(state, action) {
            state.selectedEmiPlanData = {
                ...state.selectedEmiPlanData,
                ...action.payload
            }
        },
        clearEmi() {
            return initialState
        }
    }
})

export const {
    setCheckoutEmiPlans,
    setSelectedEmiPlanData,
    clearEmi
} = emiSlice.actions
export default emiSlice.reducer