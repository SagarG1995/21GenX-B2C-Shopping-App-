import { createSlice } from "@reduxjs/toolkit"

interface homeInterface {
    banners: any[]
    cms: any[],
    cmsData: Record<string, any>
}

const initialState: homeInterface = {
    banners: [],
    cms: [],
    cmsData: {},
}

const homeSlice = createSlice({
    name: 'home',
    initialState,
    reducers: {
        setBanners(state, action) {
            state.banners = action.payload
        },
        setCMS(state, action) {
            state.cms = action.payload
        },
        setCmsData(state, action) {
            // console.log('action.payload', action.payload);

            const { id, data } = action.payload
            state.cmsData[id] = data
        },
        clearHome() {
            return initialState
        }
    }
})

export const { setBanners, setCMS, setCmsData, clearHome } = homeSlice.actions
export default homeSlice.reducer