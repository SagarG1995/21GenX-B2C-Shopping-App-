import { createSlice } from "@reduxjs/toolkit"

interface Type {
    isNotificationGranted: boolean,
    isCleverTapAccountCreated: boolean
    notifications?: any[]
}

const initialState: Type = {
    isNotificationGranted: false,
    isCleverTapAccountCreated: false,
    notifications: []
}

const notificationSlice = createSlice({
    name: 'notification',
    initialState,
    reducers: {
        setNotifications(state, action) {
            state.notifications = action.payload
        },
        setNotificationGranted(state, action) {
            state.isNotificationGranted = action.payload
        },
        setIsCleverTapAccountCreated: (state, action) => {
            state.isCleverTapAccountCreated = action.payload
        },
        clearNotification(state) {
            state.notifications = []
        }
    }
})

export const { setNotifications, setNotificationGranted, setIsCleverTapAccountCreated, clearNotification } = notificationSlice.actions
export default notificationSlice.reducer