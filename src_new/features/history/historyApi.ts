import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";



export const getProductHistory = async (date: string) => {
    const url = (!date) ? endpoints.getproducthistoryep : endpoints.getproducthistoryep + "?date=" + date
    const response = await apiClient.get(url);
    return response;
}


export const getBrandHistory = async (date: string) => {
    const url = !date ? endpoints.getbrandhistoryep : endpoints.getbrandhistoryep + "?date=" + date
    const response = await apiClient.get(url);
    return response;
}


export const deleteBrandHistory = async (param: {} | undefined) => {
    const response = await apiClient.post(endpoints.deletebrandhistory, param);
    return response;
}


export const deleteProductHistory = async (param: any) => {
    const response = await apiClient.post(endpoints.deleteproducthistory, param);
    return response;
}
