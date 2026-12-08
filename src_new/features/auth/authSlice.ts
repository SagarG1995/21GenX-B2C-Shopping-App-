import { createSlice } from '@reduxjs/toolkit';

interface PendingAuthAction {
    type: 'BUY_NOW' | 'ADD_TO_CART' | null;
    productId?: string;
}


interface authInterface {
    authData?: any | null,
    isLoggedIn: boolean,
    showAuthModal: boolean
    showCountryCodeModal: boolean
    selectedCountryMeta?: any
    pendingAction: PendingAuthAction
}

const initialState: authInterface = {
    authData: null,
    isLoggedIn: false,
    showAuthModal: false,
    showCountryCodeModal: false,
    selectedCountryMeta: null,
    pendingAction: {
        type: null,
    }
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setIsLoggedin: (state, action) => {
            state.isLoggedIn = action.payload
        },
        setShowAuthModal: (state, action) => {
            state.showAuthModal = action.payload
        },
        setShowCountryCodeModal: (state, action) => {
            state.showCountryCodeModal = action.payload
        },
        setSelectedCountryMeta(state, action) {
            state.selectedCountryMeta = action.payload
        },
        setAuthData(state, action) {
            state.authData = action.payload
        },
        setPendingAction(state, action) {
            state.pendingAction = action.payload;
        },
        clearPendingAction(state) {
            state.pendingAction = { type: null };
        },
        clearAuth() {
            return initialState
        },
    },
});

export const { setIsLoggedin, setPendingAction, clearPendingAction, setSelectedCountryMeta, setShowCountryCodeModal, setShowAuthModal, setAuthData, clearAuth } = authSlice.actions;
export default authSlice.reducer;