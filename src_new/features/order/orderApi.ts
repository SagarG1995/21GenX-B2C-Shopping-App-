import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { clearFeedbackMedia, setOrderDetails } from "./orderSlice";

export const getOrders = async (filter: string, page = 1) => {
    const url =
        filter !== 'all'
            ? endpoints.orderlist + '?' + filter + '&page=' + page + '&limit=5'
            : endpoints.orderlist + '?page=' + page + '&limit=10';

    // console.log(url);

    try {
        const response = await apiClient.get(url);
        return response;
    } catch (error) {
        console.error('Error getOrders :', error);
        throw error;
    }
};

export const reOrder = async (param: any) => {
    const response = await apiClient.post(endpoints.reorder, param);
    return response;
};

export const getOrderDetails = async (order_id: any) => {
    const response = await apiClient.get(endpoints?.orderdetails + order_id);
    console.log(response);

    if (response?.success) {
        store.dispatch(setOrderDetails(response?.data?.response?.[0] || null))
    }
    return response;
};

export const cancelOrder = async (param: {} | undefined) => {
    const response = await apiClient.post(endpoints.cancelorder, param);
    return response;
};

export const returnOrder = async (param: {} | undefined) => {
    const response = await apiClient.post(endpoints.returnorder, param);
    return response;
};


export const addFeedback = async (param: {} | undefined) => {
    const response = await apiClient.post(endpoints?.orderfeedback, param)
    if (response?.success) {
        // await getOrderDetails(store.getState()?.order?.orderDetails?.user_order_id)
        store.dispatch(clearFeedbackMedia())
    }
    return response
}

export const updateFeedback = async (reviewId: string, param: {} | undefined) => {
    const response = await apiClient.patch(endpoints?.orderfeedback + '/' + reviewId, param)
    if (response?.success) {
        // await getOrderDetails(store.getState()?.order?.orderDetails?.user_order_id)
        store.dispatch(clearFeedbackMedia())
    }
    return response
}

export const checkReviewExists = async (order_id: string, user_id: string) => {
    // console.log(endpoints.review + 'order/' + order_id + '?user_id=' + user_id);
    return await apiClient.get(endpoints.review + 'order/' + order_id + '?user_id=' + user_id)
}

export const submitReview = async (param: {} | undefined) => {
    return await apiClient.post(endpoints.review, param)
}