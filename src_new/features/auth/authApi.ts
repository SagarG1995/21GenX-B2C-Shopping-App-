import apiClient from '../../api/client';
import { endpoints } from '../../api/endpoints';



export const sendOTP = async (param: any) => {
    return await apiClient.post(endpoints.sendotp, param);
};

export const verifyOTP = async (param: any) => {
    const response = await apiClient.post(endpoints.verifyotp, param);
    return response;
};

export const googleLogin = async (data: {} | undefined) => {
    const response = await apiClient.post(endpoints.googleloginep, data);
    return response;
};

export const appleLogin = async (data: {} | undefined) => {
    const response = await apiClient.post(endpoints.appleloginep, data);
    return response;
};