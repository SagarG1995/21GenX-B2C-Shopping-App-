import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { setRecentSearch } from "./searchSlice";


export const getSearchHistory = async (param: string) => {
    const response = await apiClient.get(endpoints.searchhistory + param);
    return response;
};

export const getSearchSuggestion = async (param: string) => {
    const response = await apiClient?.get(endpoints?.searchep + param);
    return response;
};


export const addSuggestionHistory = async (param: any) => {
    const response = await apiClient.post(endpoints.addsearchhistory, param);
    return response;
};