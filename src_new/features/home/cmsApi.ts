import { store } from '../../redux/store'
import { getProductsByIds } from '../product/productApi'
import { getDebutBrands, getFilterContent, getRandomProduct } from './homeApi'
import { setCmsData } from './homeSlice'


export const fetchTemplatesData = async (section: any) => {

    const cmsdata = store.getState()?.home?.cmsData

    switch (section?.component) {
        case 'CategoryTemplate1': {
            // if (cmsdata?.[section?.id]) { return }
            return await getCategoryTemplate1Data(section)
        }

        case 'TrendingWorldWide': {
            // if (cmsdata?.[section?.id]) { return }
            return await getTrandingWorldwideProducts(section)
        }

        case 'RecomandedSection': {
            // if (cmsdata?.[section?.id]) { return }
            const newcms = {
                id: section?.id,
                data: {
                    id: section?.id,
                    heading: section?.data?.heading,
                    subHeading: section?.data?.sub_heading_1,
                    subHeading2: section?.data?.sub_heading_2,
                    tagline: section?.data?.tagline,
                    slider: section?.data?.slider_images,
                    showInLiner: section?.data?.showInLiner
                }
            }
            store.dispatch(setCmsData(newcms))
            break;
        }

        case 'SaleCampaignSlider': {
            // if (cmsdata?.[section?.id]) { return }
            const newcms = {
                id: section?.id,
                data: {
                    id: section?.data?.id,
                    heading: section?.data?.heading,
                    subHeading: section?.data?.subHeading,
                    slider: section?.data?.slider_images
                }
            }
            store.dispatch(setCmsData(newcms))
            break;
        }

        case 'WFHTemplate1': {
            // if (cmsdata?.[section?.id]) { return }
            return await getWfhTemplate1Data(section)
        }

        case 'BrandTemplate4': {
            // if (cmsdata?.[section?.id]) { return }
            // console.log(section);

            const newcms = {
                id: section?.id,
                data: {
                    id: section?.id,
                    heading: section?.data?.heading,
                    subHeading: section?.data?.sub_heading,
                    section_name: section?.data?.section_name || 'brand',
                    ids: section?.data?.ids,
                    showMarque: section?.data?.showMarque
                }
            }
            store.dispatch(setCmsData(newcms))
            break;
        }

        case 'HeroSection': {
            // if (cmsdata?.[section?.id]) { return }
            const newcms = {
                id: section?.id,
                data: {
                    id: section?.id,
                    heading: section?.data?.heading,
                    subHeading: section?.data?.subHeading,
                    slider: section?.data?.slider_images
                }
            }
            store.dispatch(setCmsData(newcms))
            break;
        }

        case 'DebutBrandSection': {
            // if (cmsdata?.[section?.id]) { return }
            return await getDebutTemplateData(section)
        }

        case 'BrandTemplate1': {
            // if (cmsdata?.[section?.id]) { return }
            return await getBrandTemplate1Data(section)
        }

        case 'AwardTemplate1': {
            // if (cmsdata?.[section?.id]) { return }
            return await getAwardTemplate1Data(section)
        }

        case 'UtilityTemplate1': {
            // if (cmsdata?.[section?.id]) { return }
            return await getUtilityTemplate1Data(section)
        }

        case 'HomepageBanner': {
            // if (cmsdata?.[section?.id]) { return }
            const newcms = {
                id: section?.id,
                data: {
                    id: section?.id,
                    data: section?.data
                }
            }
            store.dispatch(setCmsData(newcms))
            break;
        }

        case 'CountryTemplate1': {
            // if (cmsdata?.[section?.id]) { return }
            return await getCountryTemplate1Data(section)
        }

        case 'Reel': {
            // if (cmsdata?.[section?.id]) { return }
            // console.log(section);

            const newcms = {
                id: section?.id,
                data: {
                    id: section?.id,
                    videos: section?.data?.videos,
                    heading: section?.data?.heading,
                    subHeading: section?.data?.sub_heading,
                    section_name: section?.data?.section_name || 'reel',
                }
            }
            store.dispatch(setCmsData(newcms))
            break;
        }

        default:
            break;
    }
}

export const getCategoryTemplate1Data = async (section: any) => {

    let ids = section?.data?.ids?.map((item: any) => item?.id).join('","')
    ids = '["' + ids + '"]'
    const res = await getFilterContent(section?.section_name, ids)

    if (res?.success) {
        const firstCategoryId = res?.data?.response?.data?.[0]?._id
        const productres = await getRandomProduct('parent_category_id', firstCategoryId)
        // console.log('productres', productres);

        const newcms = {
            id: section?.id,
            data: {
                id: section?.id,
                heading: section?.data?.heading,
                subHeading: section?.data?.sub_heading,
                parentCategory: res?.data?.response?.data,
                productList: productres?.success ? productres?.data?.productList : []
            }
        }
        store.dispatch(setCmsData(newcms))
    }
}

export const getWfhTemplate1Data = async (section: any) => {

    let ids = section?.data?.ids?.map((item: any) => item?.id).join('","')
    ids = '["' + ids + '"]'
    const res = await getFilterContent(section?.section_name, ids)

    if (res?.success) {
        const newcms = {
            // ...cmsdata,
            id: section?.id,
            data: {
                id: section?.id,
                heading: section?.data?.heading,
                subHeading: section?.data?.sub_heading,
                banner: section?.data?.mob_image,
                app_url: section?.data?.app_url,
                parentCategory: res?.data?.response?.data,
            }
        }
        store.dispatch(setCmsData(newcms))
    }
}

export const getDebutTemplateData = async (section: any) => {

    const brandres = await getDebutBrands()
    if (brandres?.success) {
        const newcms = {
            // ...cmsdata,
            id: section?.id,
            data: {
                id: section?.id,
                heading: section?.data?.heading,
                subHeading: section?.data?.subHeading,
                banner: section?.data?.mob_image,
                brands: brandres?.data?.data ?? []
            }
        }
        store.dispatch(setCmsData(newcms))
    }
}

export const getBrandTemplate1Data = async (section: any) => {

    let ids = section?.data?.ids?.map((item: any) => item?.id).join('","')
    ids = '["' + ids + '"]'
    const res = await getFilterContent(section?.section_name, ids)

    if (res?.success) {
        const brand_id = res?.data?.response?.data?.[0]?._id
        const productres = await getRandomProduct('brand_id', brand_id)

        const newcms = {
            // ...cmsdata,
            id: section?.id,
            data: {
                id: section?.id,
                heading: section?.data?.heading,
                subHeading: section?.data?.sub_heading,
                brands: res?.data?.response?.data,
                productList: productres?.success ? productres?.data?.productList?.slice(0, 4) : []
            }
        }
        store.dispatch(setCmsData(newcms))
    }
}

export const getAwardTemplate1Data = async (section: any) => {

    let ids = section?.data?.ids?.map((item: any) => item?.id).join('","')
    ids = '["' + ids + '"]'
    const res = await getFilterContent(section?.section_name, ids)

    if (res?.success) {
        const award_id = res?.data?.response?.data?.[0]?._id
        const productres = await getRandomProduct('awards', award_id)

        const newcms = {
            // ...cmsdata,
            id: section?.id,
            data: {
                id: section?.id,
                heading: section?.data?.heading,
                subHeading: section?.data?.sub_heading,
                awards: res?.data?.response?.data,
                productList: productres?.success ? productres?.data?.productList : []
            }
        }
        store.dispatch(setCmsData(newcms))
    }
}

export const getUtilityTemplate1Data = async (section: any) => {

    let ids = section?.data?.ids?.map((item: any) => item?.id).join('","')
    ids = '["' + ids + '"]'
    const res = await getFilterContent(section?.section_name, ids)

    if (res?.success) {

        const newcms = {
            // ...cmsdata,
            id: section?.id,
            data: {
                id: section?.id,
                heading: section?.data?.heading,
                subHeading: section?.data?.sub_heading,
                utilities: res?.data?.response?.data,
            }
        }
        store.dispatch(setCmsData(newcms))
    }
}

export const getCountryTemplate1Data = async (section: any) => {

    let ids = section?.data?.ids?.map((item: any) => item?.id).join('","')
    ids = '["' + ids + '"]'
    // console.log('getCountryTemplate1Data ', section?.section_name);

    const res = await getFilterContent(section?.section_name, ids)

    if (res?.success) {

        const country_id = res?.data?.response?.data?.[0]?._id
        const productres = await getRandomProduct('country_id', country_id)

        const newcms = {
            // ...cmsdata,
            id: section?.id,
            data: {
                id: section?.id,
                heading: section?.data?.heading,
                subHeading: section?.data?.sub_heading,
                countries: res?.data?.response?.data,
                productList: productres?.success ? productres?.data?.productList : []
            }
        }
        store.dispatch(setCmsData(newcms))
    }
}

export const getTrandingWorldwideProducts = async (section: any) => {

    let ids = section?.data?.productIds?.join('","')
    ids = '["' + ids + '"]'
    const products = await getProductsByIds(ids)
    const newcms = {
        id: section?.id,
        data: {
            id: section?.id,
            heading: section?.data?.heading,
            subHeading: section?.data?.sub_heading,
            productList: products?.success ? products?.data?.productList : []
        }
    }
    store.dispatch(setCmsData(newcms))

}
