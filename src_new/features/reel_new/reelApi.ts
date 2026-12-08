import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";


export const getAllReels = async (product_id: any, page: number) => {
    const url = endpoints.reels + product_id + '?page=' + page + '&limit=8';
    // console.log(url);

    const response = await apiClient.get(url);
    return response;
};