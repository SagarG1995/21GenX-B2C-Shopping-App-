import { store } from "./store"


export const isLoggedIn = () => {
    return store.getState()?.auth?.isLoggedIn
}
