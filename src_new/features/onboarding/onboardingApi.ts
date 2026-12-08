import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";


export const onboardingData = async () => {
    const response = await apiClient.get(endpoints.splashscreen + '?status=true');
    return response;
}