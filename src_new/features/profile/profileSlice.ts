import { createSlice } from "@reduxjs/toolkit"

interface brandInterface {
    me: Record<string, any>
    showAppUpdateModal?: boolean
}

const initialState: brandInterface = {
    me: {},
    showAppUpdateModal: false,
}

const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        setShowAppUpdateModal(state, action) {
            state.showAppUpdateModal = action.payload
        },
        setMe(state, action) {
            state.me = action.payload
        },
        clearProfile() {
            return initialState
        }
    }
})

export const { setShowAppUpdateModal, setMe, clearProfile } = profileSlice.actions
export default profileSlice.reducer