import { getAnalytics, getAppInstanceId, logEvent, setUserId, setUserProperties } from "@react-native-firebase/analytics";
import { store } from "../../redux/store";

const analytics = getAnalytics();


export const setAnalyticsConsentMode = async () => {
    await analytics.setAnalyticsCollectionEnabled(true);
    await analytics.setConsent({
        analytics_storage: true,
        ad_storage: true,
        ad_user_data: true,
        ad_personalization: true,
    });
};

export const logAnalyticsAppOpen = async () => {
    if (__DEV__) return
    const appid = await getAppInstanceId(analytics);
    console.log('analytics app id ==> ', appid);
    await logEvent(analytics, 'app_open');
};

export const setAnalyticsUserId = async () => {
    if (__DEV__) return
    if (store.getState()?.auth?.isLoggedIn) {
        const userdata = store.getState()?.profile?.me;
        await setUserId(analytics, userdata?._id);
        await setUserProperties(analytics, {
            name: userdata?.name,
        });
    }
};

export const logAnalyticsLogin = async (event_name: string = '') => {
    if (__DEV__) return
    if (event_name !== '') {
        await logEvent(analytics, 'login', { method: event_name });
    }
};

export const logAnalyticsSignup = async (event_name: string = '') => {
    if (__DEV__) return
    if (event_name !== '') {
        await logEvent(analytics, 'sign_up', { method: event_name });
    }
};

export const logAnalyticsViewProductItem = async (data: any) => {
    if (__DEV__) return

    if (store.getState()?.auth?.isLoggedIn) {
        const currency = 'INR';
        const value = +data?.inventory?.list_price;
        const product_item = [
            {
                item_id: data?._id,
                item_name: data?.item_name,
                price: data?.inventory?.list_price,
                item_brand: data?.brand?.brand_name,
                item_category: data?.parent_category?.category_name,
                item_variant: data?.variation_value1 ?? '',
            },
        ];
        await logEvent(analytics, 'view_item', {
            currency: currency,
            value: value,
            items: product_item,
        }).catch(err => {
            console.log(err);
        });
        // console.log('view_item');
    }
};

export const logAnalyticsAddToCart = async (product_data: any) => {
    if (__DEV__) return

    if (product_data && store.getState()?.auth?.isLoggedIn) {
        const data = product_data;
        const currency = 'INR';
        const value = data?.inventory?.list_price;
        const product_item = [
            {
                item_id: data?._id,
                item_name: data?.item_name,
                price: data?.inventory?.list_price,
                item_brand: data?.brand?.brand_name,
                item_category: data?.parent_category?.category_name ?? '',
                item_variant: data?.variation_value1 ?? '',
                quantity: 1,
            },
        ];

        await logEvent(analytics, 'add_to_cart', {
            currency: currency,
            value: value,
            items: product_item,
        }).catch((err: any) => {
            console.log(err);
        });
        // console.log('add_to_cart');
    }
};

export const logAnalyticsRemoveFromCart = async (product_data: Record<string, any> | undefined) => {
    if (__DEV__) return

    if (product_data && store.getState()?.auth?.isLoggedIn) {
        const currency = 'INR';
        const value = +product_data?.list_price * +product_data?.order_qty;
        const product_item: any = [
            {
                item_id: product_data?.product_id,
                item_name: product_data?.product_name,
                price: +product_data?.list_price * +product_data?.order_qty,
                item_brand: product_data?.brand_id,
                item_category: product_data?.child_category_id,
                quantity: product_data?.order_qty,
            },
        ];

        await logEvent(analytics, 'remove_from_cart', {
            currency: currency,
            value: value,
            items: product_item,
        }).catch(err => {
            console.log(err);
        });
        // console.log('remove_from_cart');
    }
};

export const logAnalyticsCartView = async (cart_items: string | any[], cartData: any) => {
    if (__DEV__) return
    const currency = 'INR';
    const item_list = [];
    for (let index = 0; index < cart_items.length; index++) {
        const element = cart_items[index];
        const brand_name = element?.brand_name;
        for (let idx = 0; idx < element?.products.length; idx++) {
            const products = element?.products[idx];
            item_list?.push({
                item_id: products?.product_id,
                item_name: products?.product_name,
                price: +products?.unit_price * +products?.order_qty,
                item_brand: brand_name,
                quantity: products?.order_qty,
            });
        }
    }
    await logEvent(analytics, 'view_cart', {
        currency: currency,
        value: cartData?.grand_total,
        items: item_list,
    });
    // console.log('view_cart');
};

export const logAnalyticsBeginCheckout = async (cart_items: string | any[], cartData: any) => {
    if (__DEV__) return
    const currency = 'INR';
    const item_list = [];
    const coupon =
        store.getState()?.cart?.selectedCoupon?._id ?? undefined;
    for (let index = 0; index < cart_items.length; index++) {
        const element = cart_items[index];
        const brand_name = element?.brand_name;
        for (let idx = 0; idx < element?.products.length; idx++) {
            const products = element?.products[idx];
            item_list?.push({
                item_id: products?.product_id,
                item_name: products?.product_name,
                price: +products?.unit_price * +products?.order_qty,
                item_brand: brand_name,
                quantity: products?.order_qty,
            });
        }
    }

    await logEvent(analytics, 'begin_checkout', {
        coupon: coupon,
        currency: currency,
        value: cartData?.grand_total,
        items: item_list,
    });
    // console.log('begin_checkout');
};

export const logAnalyticsPurchase = async (cart_items: string | any[], cartData: any, transaction_id: any) => {
    if (__DEV__) return
    const currency = 'INR';
    const item_list = [];
    const coupon =
        store.getState()?.cart?.selectedCoupon?._id ?? undefined;
    for (let index = 0; index < cart_items.length; index++) {
        const element = cart_items[index];
        const brand_name = element?.brand_name;
        for (let idx = 0; idx < element?.products.length; idx++) {
            const products = element?.products[idx];
            item_list?.push({
                item_id: products?.product_id,
                item_name: products?.product_name,
                price: +products?.unit_price * +products?.order_qty,
                item_brand: brand_name,
                quantity: products?.order_qty,
            });
        }
    }

    await logEvent(analytics, 'purchase', {
        coupon: coupon,
        currency: currency,
        value: cartData?.grand_total,
        items: item_list,
        transaction_id: transaction_id,
    });

    // console.log('purchase');
};

export const logAnalyticsAddToWishlist = async (product_data: any) => {
    if (__DEV__) return
    if (product_data) {
        const data = product_data;
        const currency = 'INR';
        const value = data?.inventory?.list_price ?? data?.list_price;
        const product_item = [
            {
                item_id: data?._id ?? data?.product_id,
                item_name: data?.item_name ?? data?.product_name,
                price: value,
                item_brand: data?.brand?.brand_name ?? data?.brand_id,
                item_category: data?.parent_category?.category_name ?? data?.child_category_id,
                item_variant: data?.variation_value1 ?? '',
                quantity: 1,
            },
        ];
        await logEvent(analytics, 'add_to_wishlist', {
            currency: currency,
            value: value,
            items: product_item,
        }).catch(err => {
            console.log(err);
        });
    }
};

export const logAnalyticsRemoveFromWishlist = async (product_data: any) => {
    if (__DEV__) return
    if (product_data) {
        const data = product_data;
        const value = data?.inventory?.list_price ?? data?.list_price;
        const product_item = {
            item_id: data?._id ?? data?.product_id,
            item_name: data?.item_name ?? data?.product_name,
            price: value,
            item_brand: data?.brand?.brand_name ?? data?.brand_id,
            item_category: data?.parent_category?.category_name ?? data?.child_category_id,
            item_variant: data?.variation_value1 ?? '',
            quantity: 1,
        };
        await logEvent(analytics, 'remove_from_wishlist', {
            currency: 'INR',
            value: value,
            items: [product_item],
        }).catch(err => {
            console.log(err);
        });
    }
};