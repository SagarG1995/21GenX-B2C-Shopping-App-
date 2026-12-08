import { createSlice } from '@reduxjs/toolkit';

type Type = {
    brands: Array<any>
    unreadChatCount: number
}

const initialState: Type = {
    brands: [],
    unreadChatCount: 0
};

const chatSlice = createSlice({
    name: 'chat',
    initialState,
    reducers: {
        setBrandList: (state, action) => {
            state.brands = action.payload
        },
        setUnReadChatsCount: (state, action) => {
            state.unreadChatCount = action.payload
        },
        clearChats: () => {
            return initialState
        }
    }

});

export const { setBrandList, setUnReadChatsCount, clearChats } = chatSlice.actions;
export default chatSlice.reducer;