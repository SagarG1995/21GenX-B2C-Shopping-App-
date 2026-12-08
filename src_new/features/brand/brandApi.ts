
import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { setAlphabeticBrands, setBrands } from "./brandSlice";


export const getAllBrands = async (page = 1, limit = 500) => {
    const url = endpoints.getallbrand + '?page=' + page + '&limit=' + limit;
    const res = await apiClient.get(url)
    if (res?.success) {
        store.dispatch(setBrands(res?.data?.data || []));
    }
    return res;
};

export const getAllBrandsForPage = async (page = 1, limit = 500) => {
    const url = endpoints.allbrandsep + '?page=' + page + '&limit=' + limit;
    const res = await apiClient.get(url)
    if (res?.success) {
        store.dispatch(setAlphabeticBrands(res?.data?.data || []));
    }
    return res;
};

export const getProductByBrands = async (brand_slug: string) => {
    return await apiClient.get(
        endpoints.getproductlist + '?page=1&limit=10&brand=' + brand_slug,
    );
};


export const addToRecentViewBrand = async (brand_id: string) => {
    const param = {
        brandId: brand_id
    }
    const res = await apiClient.post(endpoints.addtorecentbrandviewep, param)
    return res
}

export const getBrandCMSData = async (brand_slug: string) => {
    const url = endpoints.individualbrandcmswithslug + '?slug=' + brand_slug;
    // console.log(url);

    return await apiClient.get(url)
};