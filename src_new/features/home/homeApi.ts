import apiClient from '../../api/client';
import { endpoints } from '../../api/endpoints';
import { store } from '../../redux/store';
import { supportedComponents } from '../../shared/cms/filter';
import { setBanners, setCMS } from './homeSlice';



export const getSlider = async (slug = '') => {
    let images = []
    const response = await apiClient.get(endpoints.bannerep + slug);
    if (response?.success) {
        if (response?.data?.response[0].type === 'slider') {
            images = response?.data?.response[0]?.slider_images;
        } else if (response?.data?.response[0].type === 'single') {
            images = response?.data?.response[0]?.image;
        }
        if (slug === '?title=Top Section') {
            store.dispatch(setBanners(images))
        }
        return images
    }
    return response
}


export const getHomePageCMS = async () => {
    const response = await apiClient.get(endpoints.homePageCmsEp);
    // console.log(response);

    if (response?.success) {
        const cms = response?.data?.response?.data ?? []
        //filtering CMS data
        const filterCms = (cms || [])?.filter((i: { component: string; }) => supportedComponents.has(i?.component))
        store.dispatch(setCMS(filterCms ?? []))
    }
    return response;
}

export const getFilterContent = async (filterType = '', ids = '') => {
    if (!filterType || !ids) return
    const url =
        endpoints.getFilterContentEp +
        '?filter_type=' +
        filterType +
        '&ids=' +
        ids +
        '&limit=20';

    const response = await apiClient.get(url);
    return response;
};

export const getRandomProduct = async (
    filter_type: any = null,
    id: string | null | any = null,
    limit = 8,
) => {
    let url = '';
    if (filter_type) {
        url =
            endpoints.getAllProducts +
            '?filter[' +
            filter_type +
            '][$eq]=' +
            id +
            '&page=1&limit=' +
            limit +
            '&random=yes&stock_product=true';
    } else {
        url =
            endpoints.getAllProducts +
            '?page=1&limit=' +
            limit +
            '&random=yes&stock_product=true';
    }
    const response = await apiClient.get(url);
    return response;
};

export const getDebutBrands = async () => {
    const url = endpoints.getallbrand + '?page=1&limit=10';
    const response = await apiClient.get(url);
    return response;
}
