import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { setUtilityMenu } from "./utilitySlice";


export const getUtility = async () => {
    const res = await apiClient.get(endpoints.utilityep)
    if (res?.success) {
        store.dispatch(setUtilityMenu(res?.data?.utility))
    }
    return res
};
