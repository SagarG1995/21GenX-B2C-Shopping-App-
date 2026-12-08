import apiClient from "../../api/client"
import { endpoints } from "../../api/endpoints"
import { store } from "../../redux/store";
import { sortoption } from "../filter/variables";
import { clearAllPromotionFilters, setPromotionFilterLists, setPromotionFilterValues, setSelectedPromotionSort } from "./promotionSlice";

export const getPromotionFilter = async (param: any) => {

    const slug = param?.slug
    const category = param?.category
    const sort = param?.sort

    store.dispatch(clearAllPromotionFilters())

    if (sort) {
        store.dispatch(setSelectedPromotionSort(sortoption.filter(i => i?.tag?.includes(sort))[0]?.slug || 'nosort'))
    }
    if (category) {
        store.dispatch(setPromotionFilterValues({
            key: 'category',
            values: category?.split(",")
        }))
    }

    const res = await apiClient.get(endpoints.promotionfilter + slug)
    // console.log('filter api response => ', res);

    if (res?.success) {
        const brands = res?.data?.filters?.brands
        const categories = res?.data?.filters?.child_categories
        const genders = res?.data?.filters?.genders || []
        store.dispatch(setPromotionFilterLists({
            brand: brands,
            category: categories,
            gender: genders?.map((i: any) => { return { _id: i, name: i, slug: i } }),
        }))
    }
    return res
}

const buildArrayParam = (key: any, arr: string | any[]) => {
    if (!arr?.length) {
        return '';
    }
    return `&${key}=${JSON.stringify(arr)}`;
};

export const getPromotionProducts = async (page = 1, filterType: string = '', categorySlug: any[] = [], brandSlug: any[] = [], productIds: any[] = []) => {

    let slug = '';
    const { selectedPromotionFilters, selectedPromotionSort, search } = store.getState()?.promotion
    const {
        category,
        brand,
        gender,
        award,
        country,
        utility,
        price
    } = selectedPromotionFilters || {}

    if (filterType === 'category' && category?.length === 0) {
        slug += '&child_category=' + JSON.stringify(categorySlug)
    } else if (category?.length > 0) {
        slug += buildArrayParam('child_category', category);
    }
    if (filterType === 'brand' && brand?.length === 0) {
        slug += '&brand=' + JSON.stringify(brandSlug)
    } else if (brand?.length > 0) {
        slug += buildArrayParam('brand', brand);
    }

    slug += buildArrayParam('award', award);
    slug += buildArrayParam('country', country);
    slug += buildArrayParam('utility_tags', utility);
    slug += buildArrayParam('gender', gender);

    if (filterType === 'product') {
        slug += "&session_ids=" + JSON.stringify(productIds)
    }

    if (price?.length) {
        const [minPrice, maxPrice] = price[0].split('-');

        slug += `&min_price=${minPrice}`;
        slug += `&max_price=${maxPrice}`;
    }

    if (search) {
        slug += `&search_query=${encodeURIComponent(search)}`;
    }
    if (selectedPromotionSort !== 'nosort') {
        slug += '&' + (selectedPromotionSort);
    }
    const url = endpoints.getproductlist + "?page=" + page + "&limit=24" + slug
    console.log('product URL => ', url);

    const res = await apiClient.get(url);
    console.log(res);
    return res
}