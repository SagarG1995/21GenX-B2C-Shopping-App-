import {
  firebase,
  getAnalytics,
  getAppInstanceId,
  logAddToCart,
  logAddToWishlist,
  logAppOpen,
  logBeginCheckout,
  logEvent,
  logLogin,
  logPurchase,
  logRemoveFromCart,
  logViewCart,
  logViewItem,
  setUserId,
  setUserProperties,
} from '@react-native-firebase/analytics';
import {env as config} from '../../api/env';
import {store} from '../../redux/store';

const analytics = getAnalytics();

export const _checkIsLogin = () => {
  const isLoggedIn = store.getState()?.auth.isLoggedIn;
  return isLoggedIn;
};

export const _setAnalyticsConsentMode = async () => {
  await firebase.analytics().setAnalyticsCollectionEnabled(true);
  await firebase.analytics().setConsent({
    analytics_storage: true,
    ad_storage: true,
    ad_user_data: true,
    ad_personalization: true,
  });
};

export const _logAnalyticsAppOpen = async () => {
  const appid = await getAppInstanceId(analytics);
  console.log('analytics app id ==> ', appid);
  await logEvent(analytics, 'app_open');
};

export const _setAnalyticsUserId = async () => {
  if (!config?.fireAnalyticsEvents) {
    return;
  }

  if (_checkIsLogin()) {
    const userdata = store.getState()?.auth?.authData?.user;
    await setUserId(analytics, userdata?.id);
    await setUserProperties(analytics, {
      name: userdata?.name,
    });
  }
};

export const _logAnalyticsLogin = async (event_name = null) => {
  if (!config?.fireAnalyticsEvents) {
    return;
  }

  if (event_name) {
    await logLogin(analytics, event_name);
  }
};

export const _logAnalyticsViewProductItem = async product_data => {
  if (!config?.fireAnalyticsEvents) {
    return;
  }

  if (product_data && _checkIsLogin()) {
    const data = product_data;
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
    await logEvent(analytics, {
      currency: currency,
      value: value,
      items: product_item,
    }).catch(err => {
      console.log(err);
    });
    console.log('view_item');
  }
};

export const _logAnalyticsAddToCart = async product_data => {
  if (!config.fireAnalyticsEvents) {
    return;
  }
  console.log(product_data);

  if (product_data && _checkIsLogin()) {
    const data = product_data;
    const currency = 'INR';
    const value = data?.inventory?.list_price;
    const product_item = [
      {
        item_id: data?._id,
        item_name: data?.item_name,
        price: data?.inventory?.list_price,
        item_brand: data?.brand?.brand_name,
        item_category: data?.parent_category?.category_name,
        item_variant: data?.variation_value1 ?? '',
        quantity: 1,
      },
    ];
    console.log(product_item);

    await logAddToCart(analytics, {
      currency: currency,
      value: value,
      items: product_item,
    }).catch(err => {
      console.log(err);
    });
    console.log('add_to_cart');
  }
};

export const _logAnalyticsRemoveFromCart = async (product_data1, product_data2) => {
  if (!config?.fireAnalyticsEvents) {
    return;
  }

  if (product_data1 && product_data2 && _checkIsLogin()) {
    const currency = 'INR';
    const value = +product_data2?.list_price * +product_data2?.order_qty;
    const product_item = [
      {
        item_id: product_data2?.product_id,
        item_name: product_data2?.product_name,
        price: +product_data2?.list_price * +product_data2?.order_qty,
        item_brand: product_data1?.brand_name,
        item_category: product_data2?.child_category_id,
        quantity: product_data2?.order_qty,
      },
    ];

    await logRemoveFromCart(analytics, {
      currency: currency,
      value: value,
      items: product_item,
    }).catch(err => {
      console.log(err);
    });
    console.log('remove_from_cart');
  }
};

export const _logAnalyticsCartView = async cart_data => {
  if (!config?.fireAnalyticsEvents) {
    return;
  }

  const currency = 'INR';
  const item_list = [];
  let total_cart_price = 0;
  for (let index = 0; index < cart_data.length; index++) {
    const element = cart_data[index];
    const brand_name = element?.brand_name;
    total_cart_price += +element?.totalListPrice;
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

  await logViewCart(analytics, {
    currency: currency,
    value: total_cart_price,
    items: item_list,
  });

  console.log('view_cart');
};

export const _logAnalyticsBeginCheckout = async cart_data => {
  if (!config?.fireAnalyticsEvents) {
    return;
  }

  const currency = 'INR';
  const item_list = [];
  const coupon = store.getState()?.cartReducer?.selectedCoupon?._id ?? undefined;
  let total_cart_price = 0;
  for (let index = 0; index < cart_data.length; index++) {
    const element = cart_data[index];
    const brand_name = element?.brand_name;
    total_cart_price += +element?.totalListPrice;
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

  await logBeginCheckout(analytics, {
    coupon: coupon,
    currency: currency,
    value: total_cart_price,
    items: item_list,
  });

  console.log('begin_checkout');
};

export const _logAnalyticsPurchase = async (cart_data, transaction_id) => {
  if (!config?.fireAnalyticsEvents) {
    return;
  }

  const currency = 'INR';
  const item_list = [];
  const coupon = store.getState()?.cartReducer?.selectedCoupon?._id ?? undefined;
  let total_cart_price = 0;
  for (let index = 0; index < cart_data.length; index++) {
    const element = cart_data[index];
    const brand_name = element?.brand_name;
    total_cart_price += +element?.totalListPrice;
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

  await logPurchase(analytics, {
    coupon: coupon,
    currency: currency,
    value: total_cart_price,
    items: item_list,
    transaction_id: transaction_id,
  });

  console.log('purchase');
};

export const _logAnalyticsAddToWishlist = async product_data => {
  if (!config?.fireAnalyticsEvents) {
    return;
  }

  if (product_data && _checkIsLogin()) {
    const data = product_data;
    const currency = 'INR';
    const value = data?.inventory?.list_price;
    const product_item = [
      {
        item_id: data?._id,
        item_name: data?.item_name,
        price: data?.inventory?.list_price,
        item_brand: data?.brand?.brand_name,
        item_category: data?.parent_category?.category_name,
        item_variant: data?.variation_value1 ?? '',
        quantity: 1,
      },
    ];

    await logAddToWishlist(analytics, {
      currency: currency,
      value: value,
      items: product_item,
    }).catch(err => {
      console.log(err);
    });
    console.log('add_to_wishlist');
  }
};

export const _logAnalyticsRemoveFromWishlist = async product_data => {
  if (!config?.fireAnalyticsEvents) {
    return;
  }

  if (product_data && _checkIsLogin()) {
    const data = product_data;
    const product_item = {
      item_id: data?._id,
      item_name: data?.item_name,
      price: data?.inventory?.list_price,
      item_brand: data?.brand?.brand_name,
      item_category: data?.parent_category?.category_name,
      item_variant: data?.variation_value1 ?? '',
      quantity: 1,
    };
    logEvent;

    await logEvent(analytics, 'remove_from_wishlist', {
      ...product_item,
    }).catch(err => {
      console.log(err);
    });
    console.log('remove_from_wishlist');
  }
};
