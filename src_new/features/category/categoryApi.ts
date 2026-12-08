import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { setAllCategoryFilterMenu, setParentCategoryMenu } from "./categorySlice";


export const getParentCategoryMenu = async () => {
    const res = await apiClient.get(endpoints.getCategoryep)
    if (res?.success) {
        store.dispatch(setParentCategoryMenu(res?.data?.data || []))
    }
}

export const getAllCategoriesFilterMenus = async () => {
    const response = await apiClient.get(endpoints.getfiltercategoriesep);
    store.dispatch(setAllCategoryFilterMenu(response?.data?.data ?? []));
    return response;
};

export const getCategoryContent = async (parentCategory: string) => {
    let url = endpoints.categoryep + parentCategory
    return await apiClient.get(url)
}
