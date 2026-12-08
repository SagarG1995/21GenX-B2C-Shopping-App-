import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { setAlphabeticAwards, setAwards } from "./awardSlice";

export const getAllAwards = async () => {
    const response = await apiClient.get(endpoints.allawardep)
    if (response?.success) {
        const onlyawards = response?.data?.data?.flatMap((i: { awards: any[]; }) => i?.awards?.map((e: any) => e)) || []
        store.dispatch(setAwards(onlyawards))
        store.dispatch(setAlphabeticAwards(response?.data?.data ?? []));
    }
    return response;
};