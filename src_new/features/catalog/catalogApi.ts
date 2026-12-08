import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";

export const getBannerData = async (data: {
    type: string,
    data: any
}) => {
    let url = ''
    if (data?.type === 'category') {
        url = endpoints.childcategoryData + data?.data?.category_slug;
    }
    if (data?.type === 'country') {
        url = endpoints.allproductslug + 'country/' + data?.data?.country_id + '?page=1&limit=1&random=yes';
    }
    if (data?.type === 'award') {
        url = endpoints.allproductslug + 'award/' + data?.data?.award_id + '?page=1&limit=1&random=yes';
    }
    if (data?.type === 'utility') {
        url = endpoints.getproductlist + '?utility_tag=' + data?.data?.utility_tag + '&page=1&limit=1&random=yes';
    }
    const res = await apiClient.get(url)
    return res
};


export const getChildCategoryProducts = async (
    child_category: string,
    sub_category_slug: string,
) => {
    let p_url = endpoints.getproductlist + '?page=1&limit=500&child_category=' + child_category + '&sub_category_slug=' + sub_category_slug;
    console.log(p_url);

    return await apiClient.get(p_url)
};

export const getAllUtilityProducts = async (
    utility_tag: string,
) => {
    let p_url = endpoints.getproductlist + '?page=1&limit=500&utility_tags=["' + utility_tag + '"]'
    return await apiClient.get(p_url)
};

export const getAllAwardsProducts = async (
    award_slug: string,
) => {
    let p_url = endpoints.getproductlist + '?page=1&limit=500&award=' + award_slug + ''
    // console.log(p_url);
    return await apiClient.get(p_url)
};

export const getAllCountryProducts = async (
    award_slug: string,
) => {
    let p_url = endpoints.getproductlist + '?page=1&limit=500&country=' + award_slug + ''
    return await apiClient.get(p_url)
};