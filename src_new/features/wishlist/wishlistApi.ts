import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { isLoggedIn } from "../../redux/helper";
import { store } from "../../redux/store";
import { recordClevertapEvent } from "../../shared/clevertap/events";
import { showToast } from "../../shared/utils/toastConfig";
import { setShowAuthModal } from "../auth/authSlice";
import { pushToWishlistIds, removeFromWishlistIds, setToWishlistIds } from "./wishlistSlice";


export const getAllWishlistCount = async () => {
    const response = await apiClient.get(endpoints.getWishListIds);
    // console.log(response);
    store.dispatch(setToWishlistIds(response?.data?.product_ids ?? []))
}

export const getWishlistItems = async (page = 1, limit = 500) => {
    const response = await apiClient.get(endpoints.getWishList + "?page=" + page + "&limit=" + limit);
    return response;
}

export const addToWishlist = async (product_id: string) => {
    if (!isLoggedIn()) {
        store.dispatch(setShowAuthModal(true))
        return
    }
    const param = {
        product_id,
        type: 'heart'
    }
    if (!product_id) return
    const response = await apiClient.post(endpoints.addToWishlist, param);
    if (response?.success) {
        recordClevertapEvent('wishlist_added', { product_id })
        showToast('success', 'Hurrah 😃', response?.message)
        store.dispatch(pushToWishlistIds(product_id))
    } else {
        showToast('error', response?.message)
    }
    return response;
}

export const deleteFromWishlist = async (product_id: string) => {
    if (!isLoggedIn()) {
        store.dispatch(setShowAuthModal(true))
        return
    }
    const response = await apiClient.post(endpoints?.removeWishlistep + product_id);
    if (response?.success) {
        recordClevertapEvent('wishlist_removed', { product_id })
        // showToast('success', 'Deleted!', response?.data?.msg)
        store.dispatch(removeFromWishlistIds(product_id))
    } else {
        showToast('error', response?.message)
    }
    return response;
}