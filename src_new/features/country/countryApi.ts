import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { setAlphabeticCountry, setCountry } from "./countrySlice";


export const getAllCountry = async () => {
    const response = await apiClient.get(endpoints.allcountryep + '?page=1&limit=500')
    if (response?.success) {
        const onlycountries = response?.data?.data?.flatMap((i: { countries: any[]; }) => i?.countries?.map((e: any) => e)) || []
        store.dispatch(setCountry(onlycountries))
        store.dispatch(setAlphabeticCountry(response?.data?.data ?? []));


    }
    return response;
};