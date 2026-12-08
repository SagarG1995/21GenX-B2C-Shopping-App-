import { createSlice } from "@reduxjs/toolkit"

interface Interface {
    paymentMode?: {
        mode: 'cod' | 'wallet' | 'netbanking' | 'card' | 'upi' | 'online' | 'vpa' | 'emi',
        data: Record<string, any>
    }
    upiApps?: Array<any>
    banks?: Array<any>,
    wallets?: Array<any>,
    savedUPIs: any[]
    savedCards: any[]
    // emiOption?: {
    //     interest: number,
    //     minAmount: number,
    //     monthlyAmount: number,
    //     totalPayable: number,
    //     interestPayable: number,
    // },
    // emiCard: {
    //     duration: number,
    //     card_number: number,
    //     name: string,
    //     expiry_month: number,
    //     expiry_year: number,
    //     cvv: number
    // }
}

const initialState: Interface = {
    paymentMode: {
        mode: 'online',
        data: {}
    },
    upiApps: [],
    banks: [],
    wallets: [],
    savedCards: [],
    savedUPIs: [],
    // emiOption: {
    //     interest: 0,
    //     minAmount: 0,
    //     monthlyAmount: 0,
    //     totalPayable: 0,
    //     interestPayable: 0,
    // },
    // emiCard: {
    //     duration: 0,
    //     card_number: 0,
    //     name: '',
    //     expiry_month: 0,
    //     expiry_year: 0,
    //     cvv: 0
    // }
}

const paymentSlice = createSlice({
    name: 'payment',
    initialState,
    reducers: {
        setPaymentMode(state, action) {
            state.paymentMode = action.payload
        },
        setBanks(state, action) {
            state.banks = action.payload
        },
        setWallets(state, action) {
            state.wallets = action.payload
        },
        setUpiApps(state, action) {
            state.upiApps = action.payload
        },
        // setEmiOption(state, action) {
        //     state.emiOption = action.payload
        // },
        // clearEmiOption(state) {
        //     state.emiOption = initialState.emiOption
        // },
        // setEmiCard(state, action) {
        //     state.emiCard = action.payload
        // },
        // clearEmiCard(state) {
        //     state.emiCard = initialState.emiCard
        // },

        setSavedUPIs(state, action) {
            const { upi, data } = action.payload;
            state.savedUPIs ??= [];
            const exists = state.savedUPIs?.some(i => i?.upi === upi)
            if (!exists)
                state.savedUPIs?.push(data)
        },
        setDeleteUpi(state, action) {
            state.savedUPIs = state.savedUPIs.filter(
                i => i?.upi !== action.payload
            );
        },
        setSaveCards(state, action) {
            const { cardNumber, data } = action.payload;
            state.savedCards ??= [];
            const exists = state.savedCards?.some(i => i?.cardNumber === cardNumber)
            if (!exists)
                state.savedCards?.push(data)
        },
        setDeleteCard(state, action) {
            state.savedCards = state.savedCards.filter(
                i => i?.cardNumber !== action.payload
            );
        },
        clearPayment() {
            return initialState
        }
    }
})

export const {
    setPaymentMode,
    setBanks,
    setWallets,
    setUpiApps,
    // setEmiOption,
    // clearEmiOption,
    // setEmiCard,
    // clearEmiCard,
    setSavedUPIs,
    setDeleteUpi,
    setSaveCards,
    setDeleteCard,
    clearPayment
} = paymentSlice.actions
export default paymentSlice.reducer