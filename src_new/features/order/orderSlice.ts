import { createSlice, PayloadAction } from "@reduxjs/toolkit"

interface Interface {
    returnOrderIds: Array<any>
    orderDetails?: Record<string, any> | null
    feedbackMedia: {
        images: any[],
        video: any | null
    }
}

const initialState: Interface = {
    returnOrderIds: [],
    orderDetails: null,
    feedbackMedia: {
        images: [],
        video: null
    }
}

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        setFeedbackMedia(state, action: PayloadAction<{ type: 'image' | 'video', media: any }>) {
            const { type, media } = action.payload;
            if (type === 'image') {
                state.feedbackMedia.images = media; // media = array
            }
            if (type === 'video') {
                state.feedbackMedia.video = media; // media = object or null
            }
        },
        clearFeedbackMedia(state) {
            state.feedbackMedia.images = [];
            state.feedbackMedia.video = null; // media = object or null
        },
        setReturnOrderIds(state, action: PayloadAction<string>) {
            if (state.returnOrderIds?.includes(action.payload)) {
                state.returnOrderIds = state.returnOrderIds.filter(i => i !== action.payload)
            } else {
                state.returnOrderIds.push(action.payload)
            }
        },
        setOrderDetails(state, action) {
            state.orderDetails = action.payload
        },
        clearOrder() {
            return initialState
        }
    }
})

export const {
    setReturnOrderIds,
    clearFeedbackMedia,
    setOrderDetails,
    setFeedbackMedia,
    clearOrder
} = orderSlice.actions
export default orderSlice.reducer