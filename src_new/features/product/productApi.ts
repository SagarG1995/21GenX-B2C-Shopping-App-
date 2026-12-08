import apiClient from "../../api/client"
import { endpoints } from "../../api/endpoints"
import { setParams } from "../../app/navigation/NavigationRef";
import { isLoggedIn } from "../../redux/helper";
import { store } from "../../redux/store";
import { recordClevertapEvent } from "../../shared/clevertap/events";
import { showToast } from "../../shared/utils/toastConfig";
import { setPincodeAvailablility } from "../address/addressSlice";
import { setShowAuthModal } from "../auth/authSlice";
import { setAddToCartProductIds } from "../cart/cartSlice";
import { setProductDetailsMeta } from "./productSlice";


export const getProductDetails = async (product_id: string, saveInRedux: boolean = true) => {
    const res = await apiClient.get(endpoints.productdetailsep + product_id)
    if (res?.success && saveInRedux) {
        const data = res?.data?.[0] || null
        store.dispatch(setPincodeAvailablility(null))
        store.dispatch(setProductDetailsMeta(data))
    }
    return res
}

export const getVariations = async (v_id: string, p_id: string) => {
    const url =
        endpoints.variationsep2 +
        '?filter[variation_group_id][$eq]=' +
        v_id +
        '&productId=' +
        p_id;
    const response = await apiClient.get(url);
    return response;
};

export const getVariationsWiseProduct = async (param: {} | undefined) => {
    const response = await apiClient.post(endpoints?.variationProductep, param);
    if (response?.success) {
        if (response?.data?.product_detail) {
            const product = response?.data?.product_detail?.[0]
            if (product) {
                setParams({ product_id: product?._id });
                store.dispatch(setProductDetailsMeta(product))
            }
        }
    }
    return response;
};

export const getRecentProductView = async () => {
    const res = await apiClient.get(endpoints.recentProducts + '?limit=10');
    return res;
};

export const getSimilerProductView = async (parentCateId: string, subCateId: string, childCateId: string) => {
    const url =
        endpoints.getAllProducts +
        '?limit=20&page=1&filter[child_category_id][$in]=["' +
        childCateId +
        '"]&filter[sub_category_id][$in]=["' +
        subCateId +
        '"]&filter[parent_category_id][$in]=["' +
        parentCateId +
        '"]&random=true&stock_product=true';
    const res = await apiClient.get(url);
    return res;
};

export const getMoreProductByBrand = async (brand_id: string) => {
    const encode = '["' + brand_id + '"]'
    const res = await apiClient.get(endpoints.getAllProducts + '?limit=5&page=1&filter[brand_id][$in]=' + encode);
    return res;
};

export const getProductsByIds = async (ids: string) => {
    const url = endpoints.getAllProducts + '?page=1&limit=10&filter[_id][$in]=' + ids
    return await apiClient.get(url)
}

export const addToCart = async (product_id: string | undefined, buyNow = false) => {
    if (!product_id) return
    // if (!isLoggedIn()) {
    //     store.dispatch(setShowAuthModal(true))
    //     return
    // }
    const param = {
        product_id,
        order_qty: '1',
        buy_now: buyNow
    }
    const response = await apiClient.post(endpoints?.addToCartep, param);
    // console.log(response);
    if (response?.success) {
        recordClevertapEvent('add_to_cart', { product_id: product_id })
        store.dispatch(setAddToCartProductIds(product_id))
        showToast('success', "Hurrah 😃", "Product Added To Cart.")
    } else {
        showToast('error', "Oops 😞", "Could Not Added To Cart.")
    }
    return response;
};

export const notifyMe = async (param: any) => {
    if (!isLoggedIn()) {
        store.dispatch(setShowAuthModal(true))
        return
    }
    return await apiClient.post(endpoints.notifymeep, param);
};

export const getProductsByBrandSlug = async (slug: string, page = 1, limit = 100) => {
    const url = endpoints.getproductlist + '?brand=' + slug + '&page=' + page + '&limit=' + limit
    console.log(url);
    return await apiClient.get(url)
}

export const addToRecentProductView = async (productId: string) => {
    const param = {
        productId: productId
    }
    return await apiClient.post(endpoints.addtorecentproductviewep, param)
};

export const getRandomProducts = async (limit = 10) => {
    return await apiClient.get(endpoints.getproductlist + "?page=1&limit=" + limit + "&random=yes")
};

export const getProductSpecification = async (productId: any, categoryId: any) => {
    const url =
        endpoints.productSpecificationep +
        `?product_id=${productId}&category_id=${categoryId}`;
    const response = await apiClient.get(url);
    return response;
};

const buildArrayParam = (key: any, arr: string | any[]) => {
    if (!arr?.length) {
        return '';
    }
    if (key === 'gender') {
        return `&${key}=${Array.isArray(arr) ? arr[0] : arr}`;
    }
    return `&${key}=${JSON.stringify(arr)}`;
};

export const getFilteredProducts = async (page = 1) => {

    let slug = '';
    const { selectedFilters, search, selectedSort } = store.getState()?.filter

    slug += buildArrayParam('child_category', selectedFilters?.category);
    slug += buildArrayParam('brand', selectedFilters?.brand);
    slug += buildArrayParam('award', selectedFilters?.award);
    slug += buildArrayParam('country', selectedFilters?.country);
    slug += buildArrayParam('utility_tags', selectedFilters?.utility);
    slug += buildArrayParam('gender', selectedFilters?.gender?.[0])

    if (selectedFilters?.price?.length) {
        const [minPrice, maxPrice] = selectedFilters?.price[0].split('-');

        slug += `&min_price=${minPrice}`;
        slug += `&max_price=${maxPrice}`;
    }
    if (search) {
        slug += `&search_query=${encodeURIComponent(search)}`;
    }
    if (selectedSort !== 'nosort') {
        slug += '&' + (selectedSort);
    }

    const url = endpoints.getproductlist + "?page=" + page + "&limit=10" + slug
    console.log((url));
    try {
        const res = await apiClient.get(url);
        // console.log(res.data);
        return res;
    } catch (e: any) {
        console.log(e.response?.status);
        console.log(e.response?.data);
        throw e;
    }
};

export const getComboProducts = async (product_id: any) => {
    const url = `${endpoints?.comboproductep}?mainProductId=${product_id}&page=1&limit=100`;
    return await apiClient?.get(url)
};