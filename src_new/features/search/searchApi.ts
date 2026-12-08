import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { setSearchFilters } from "../filterSearch/filterSearchSlice";
import { setRecentSearch, setTrendingSearch, setWeeklyTrending } from "./searchSlice";


export const getSearchHistory = async (param: string) => {
    const response = await apiClient.get(endpoints.searchhistory + param);
    if (response?.success) {
        const search = response?.data?.data?.[0]?.searches ?? []
        store.dispatch(setRecentSearch(search))
    }
    return response;
};

export const getSearchSuggestion = async (param: string) => {
    const response = await apiClient?.get(endpoints?.searchep + param);
    return response;
};

export const getSearchSuggestion2 = async (param: string) => {
    // console.log(endpoints?.suggession + param);

    const response = await apiClient?.get(endpoints?.suggession + param);
    return response;
};


export const addSuggestionHistory = async (param: any) => {
    const response = await apiClient.post(endpoints.addsearchhistory, param);
    return response;
};

export const getWeeklyTrendings = async () => {
    const response = await apiClient.get(endpoints.weeklytrending);
    if (response?.success) {
        store.dispatch(setWeeklyTrending(response?.data?.data ?? []))
    }
    return response;
};

export const getTrendingSearchs = async () => {
    const response = await apiClient.get(endpoints.topcategory);
    if (response?.success) {
        store.dispatch(setTrendingSearch(response?.data?.response ?? []))
    }
    return response;
};


const buildArrayParam = (key: any, arr: string[]) => {
    if (!arr?.length) {
        return '';
    }
    return `&${key}=${encodeURIComponent(arr.join(','))}`;
};

export const getSearchedProductsList = async (page: number) => {
    let slug = '';
    const { selectedFilters, search, selectedSort } = store.getState()?.filtersearch

    slug += buildArrayParam('category', selectedFilters?.category);
    slug += buildArrayParam('brand', selectedFilters?.brand);
    slug += buildArrayParam('gender', selectedFilters?.gender);

    if (selectedFilters?.price?.length) {
        const [minPrice, maxPrice] = selectedFilters?.price[0].split('-');

        slug += `&min_price=${minPrice}`;
        slug += `&max_price=${maxPrice}`;
    }
    if (search) {
        slug += `&q=${encodeURIComponent(search)}`;
    }
    if (selectedSort !== 'nosort') {
        slug += '&sort=' + (selectedSort);
    }

    const isInitialSearch =
        !selectedFilters.category.length &&
        !selectedFilters.brand.length &&
        !selectedFilters.gender.length &&
        !selectedFilters.price.length;

    const url = endpoints.searchproductlist + "?page=" + page + "&limit=10" + slug
    const res = await apiClient.get(url);
    console.log((url));
    console.log(res);
    if (res?.success && isInitialSearch) {
        const facets = res?.data?.facets ?? {}
        const filters: Record<string, string[]> = {}
        Object.keys(facets).forEach((key) => {
            filters[key] = facets[key] ?? []
        })
        store.dispatch(setSearchFilters({ key: 'category', value: filters?.categories ?? [] }))
        store.dispatch(setSearchFilters({ key: 'brand', value: filters?.brands ?? [] }))
        store.dispatch(setSearchFilters({ key: 'gender', value: filters?.genders ?? [] }))

    }
    return res
};