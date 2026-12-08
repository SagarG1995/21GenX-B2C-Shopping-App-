import { Platform } from "react-native";
import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { setMe, setShowAppUpdateModal } from "./profileSlice";
import { appUpdateComparison } from "./helper";
import { createCleverTapUser, recordClevertapEvent, updateCleverTapUser } from "../../shared/clevertap/events";


export const getMe = async (isUpdate = false) => {
    const response = await apiClient.get(endpoints.profiledataep);
    if (response?.data?.userDetails) {
        const data = response?.data?.userDetails;
        // console.log(data);
        if (isUpdate) {
            updateCleverTapUser(data);
            recordClevertapEvent('profile_updated')
        } else {
            createCleverTapUser(data);
        }
        store.dispatch(setMe(data));
    }
    return response;
};

export const updateMe = async (param: {} | undefined) => {
    const response = await apiClient.post(endpoints?.updateProfileep, param);
    return response;
};

export const sendOtpForEmail = async (param: {} | undefined) => {
    const response = await apiClient.post(endpoints.sendOtpForEmailep, param);
    return response;
};

export const verifyOtpForEmail = async (param: {} | undefined) => {
    const response = await apiClient.post(endpoints.verifyEmailep, param);
    return response;
};

export const sendOtpForPhone = async (param: {} | undefined) => {
    const response = await apiClient.post(endpoints.sendOtpForPhoneep, param);
    return response;
};

export const verifyOtpForPhone = async (param: {} | undefined) => {
    const response = await apiClient.post(endpoints.verifyPhoneep, param);
    return response;
};

export const messageUs = async (param: {} | undefined) => {
    return await apiClient.post(endpoints.contactUs, param)
}

export const getPolicyUrl = async (url: string) => {
    return await apiClient.get(url)
}

export const getAllCouponList = async () => {
    return await apiClient.get(endpoints.allcouponlist)
};

export const getFaqData = async () => {
    return await apiClient.get(endpoints.getfaq)
};

export const getAppVersion = async () => {
    const response = await apiClient.get(endpoints.appversion + Platform.OS);
    // console.log('getAppVersion ===> ', response?.data?.data);
    if (response?.success) {
        const data = response?.data?.data
        const update = appUpdateComparison(data);
        store.dispatch(setShowAppUpdateModal(update));
    }
    return response;
};

export const getLoginDetails = async () => {
    return await apiClient.get(endpoints.logindetails)
};

export const sendDeleteOtp = async (param: {} | undefined) => {
    return await apiClient.post(endpoints.deleteaccountotpsend, param)
};

export const deleteAccount = async (param: {} | undefined) => {
    return await apiClient.post(endpoints.deleteaccount, param)
};