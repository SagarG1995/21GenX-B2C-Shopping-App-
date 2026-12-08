import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { setShopMenu } from "./shopSlice";


export const getShopMenu = async () => {
    const res = await apiClient.get(endpoints.bannerep + "?title=Category,Brand,Awards,Utility,Country")
    if (res?.success) {
        store.dispatch(setShopMenu(res?.data?.response || []))
    }
    return res
};

export const getShopData = async () => {
    return await apiClient.get(endpoints.shop)
};