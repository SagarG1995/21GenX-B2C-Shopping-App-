
import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { showToast } from "../../shared/utils/toastConfig";
import { setAddToCartProductIds, setBulkAddToCartProductIds, setCartItems, setCartMetaData, setDeleteCartProductIds, setIsWalletAdded, setSaveLaterProducts, setSelectedCoupon } from "./cartSlice";
import { openRazorPayUI } from "../payment/razoyPay";
import { pollOrderStatus } from "../payment/paymentApi";
import { recordClevertapEvent } from "../../shared/clevertap/events";
import { logAnalyticsBeginCheckout, logAnalyticsCartView, logAnalyticsPurchase } from "../../shared/analytics/events";
import { isLoggedIn } from "../../redux/helper";
import { setShowAuthModal } from "../auth/authSlice";
import { clearEmi } from "../emi/emiSlice";
import { clearPayment } from "../payment/paymentSlice";

export const getCartListCount = async () => {
    const response = await apiClient.get(endpoints.getCartIds);
    // console.log('getCartListCount', response);

    if (response?.success) {
        const p_ids = response?.data?.product_ids
        store.dispatch(setBulkAddToCartProductIds(p_ids))
    }
    return response;
};

export const getCartItems = async (buyNow = false) => {

    // CHECKING PAYMENT METHOD
    const payment_method = store.getState()?.payment?.paymentMode?.mode

    // CHECING WALLET IF ADDED
    let isWalletAdded = store.getState()?.cart.isWalletAdded

    // CHECKING COUPON CODE
    let couponCodeID = store.getState()?.cart.selectedCoupon?._id

    let url = (payment_method !== 'cod' || payment_method !== undefined)
        ? endpoints.getCartListep + '&payment_method=online'
        : endpoints.getCartListep

    if (couponCodeID !== undefined && couponCodeID !== null && couponCodeID !== '') {
        url += '&coupon_id=' + couponCodeID
    }

    if (buyNow) {
        url = url + '&buy_now=true';
    }
    if (isWalletAdded) {
        url = url + '&select_wallet=true';
    }
    // console.log(url);

    const res = await apiClient.get(url)
    // console.log(res);

    if (res?.success) {
        const { cart_products, ...cartData } = res?.data;
        store.dispatch(setCartItems(cart_products))
        store.dispatch(setCartMetaData(cartData))
        logAnalyticsCartView(cart_products, cartData)
    } else {
        showToast('error', "couldn't Load Cart!!!", res?.message)
    }
};

export const applyGiftOptions = async (param: {} | undefined) => {
    return await apiClient.post(endpoints.updategiftoption, param);
};

export const getCheckoutCoupons = async (isBuyNow = false) => {
    let url = endpoints?.couponlist;
    if (isBuyNow) {
        url += '?buy_now=true';
    }
    return await apiClient.get(url)
};

export const applyCustomCoupon = async (isBuyNow = false, coupon_code = '') => {
    let url = endpoints.applycoupon + '?';
    if (isBuyNow) {
        url += 'buy_now=' + isBuyNow;
    }
    if (coupon_code) {
        url += '&coupon_code=' + coupon_code;
    }
    console.log(url);

    return apiClient.get(url)
};

export const deleteCartProduct = async (param: {} | undefined, productId: string, isBuyNow: boolean) => {
    const res = await apiClient.post(endpoints.deleteCartep, param)
    if (res?.success) {
        recordClevertapEvent('remove_from_cart', { product_id: productId })
        store.dispatch(setDeleteCartProductIds(productId))
        getCartItems(isBuyNow)
    }
    return res
};

export const addToSaveForLater = async (param: { product_id: string } | undefined, isBuyNow: boolean) => {

    if (!isLoggedIn()) {
        store.dispatch(setShowAuthModal(true))
        return
    }
    const res = await apiClient.post(endpoints.addsaveforlater, param)
    if (res?.success) {
        recordClevertapEvent('remove_from_cart', { product_id: param?.product_id })
        store.dispatch(setDeleteCartProductIds(param?.product_id))
        getSaveForLaterList()
        getCartItems(isBuyNow)
        showToast('success', res?.message)
    } else {
        showToast('error', res?.message)
    }
    return res
};

export const changeQty = async (param: {} | undefined, cart_id: string, isBuyNow: boolean) => {
    const res = await apiClient.post(endpoints.quantityUpdateep + cart_id, param)
    if (res?.success) {
        getCartItems(isBuyNow)
    }
    return res
};

export const getSaveForLaterList = async () => {
    const res = await apiClient.get(endpoints.getsaveforlater)
    if (res?.success) {
        const products = res.data.products
        store.dispatch(setSaveLaterProducts(products));
    }
    return res
};

export const addBackToCart = async (param: { product_id: string } | undefined, isBuyNow: boolean) => {
    const res = await apiClient.post(endpoints.addbacktocart, param)
    if (res?.success) {
        recordClevertapEvent('add_to_cart', { product_id: param?.product_id })
        store.dispatch(setAddToCartProductIds(param?.product_id))
        getSaveForLaterList()
        getCartItems(isBuyNow)
    }
    return res
};

export const deleteFromSaveLater = async (param: { product_id: string } | undefined, isBuyNow: boolean) => {
    const res = await apiClient.post(endpoints.deletefromsavelater, param)
    if (res?.success) {
        getSaveForLaterList()
        getCartItems(isBuyNow)
    }
    return res
};

export const startOnlinePayment = async (
    param: {} | undefined
) => {

    const { cartItems, cartMetaData } = store.getState()?.cart
    recordClevertapEvent('checkout_started')
    logAnalyticsBeginCheckout(cartItems, cartMetaData)

    const ores = await apiClient.post(
        endpoints.onlinepaymentep,
        param
    );
    const order_id = ores?.data?.data?.id;

    if (!order_id || ores?.success === false) {
        return {
            ...ores,
            heading: 'Order Cancelled',
            orderPrice: cartMetaData?.grand_total,
            subHeading: "Order couldn't be created due technical issue.\nPlease try again.",
            order_created: false
        };
    }

    recordClevertapEvent('payment_initiated');
    const razorres = await openRazorPayUI(ores?.data);
    console.log('razor pay SDK response ==> ', razorres);

    if (!razorres?.success) {
        recordClevertapEvent('payment_failed');
        return razorres;
    }

    const verification = await pollOrderStatus(order_id, {
        intervalMs: 3000,
        timeoutMs: 120000,
    });
    if (
        verification?.success
    ) {
        const razorpay_order_id = razorres?.razorpay_order_id ?? order_id
        recordClevertapEvent('payment_success');
        logAnalyticsPurchase(cartItems, cartMetaData, razorpay_order_id)
        store.dispatch(setSelectedCoupon(null))
        store.dispatch(setIsWalletAdded(false))
        store.dispatch(clearEmi())
        store.dispatch(clearPayment())
        return {
            ...verification,
            order_verified: true,
            payment_received: true,
            orderPrice: cartMetaData?.grand_total,
            payment_id: razorres?.razorpay_payment_id,
            razorpay_order_id: razorpay_order_id,
            heading: "Order Confirmed",
            subHeading: 'Thank you for your order. You will receive order confirmation notification shortly.',

        };
    }

    if (verification?.timeout) {
        recordClevertapEvent('payment_timeout');
        return {
            ...verification,
            payment_id:
                razorres?.razorpay_payment_id,
            razorpay_order_id:
                razorres?.razorpay_order_id ?? order_id,
            order_verified: false,
            payment_received: true,
            orderPrice: cartMetaData?.grand_total,
            heading: "Payment Received",
            subHeading:
                'Your payment was received and is being confirmed. We will notify you once your order is confirmed.',
        };
    }

    recordClevertapEvent('payment_failed');
    return {
        ...verification,
        order_verified: false,
        payment_received: false,
        orderPrice: cartMetaData?.grand_total,
        heading: "Order Verification Failed",
        subHeading: "We couldn’t verify your order. Your payment status may still be processing."

    };
};


export const onCodOrder = async (data: {} | undefined) => {
    const { cartItems, cartMetaData } = store.getState()?.cart
    const response = await apiClient.post(endpoints.codorderep, data);
    if (response?.success) {
        recordClevertapEvent('cod');
        store.dispatch(setSelectedCoupon(null))
        store.dispatch(setIsWalletAdded(false))
        logAnalyticsPurchase(cartItems, cartMetaData, 'cod')
        return {
            ...response?.data,
            order_verified: true,
            payment_received: true,
            heading: "Order Confirmed",
            subHeading: 'Your order has been placed successfully',
            payment_method: 'COD',
            payment_id: 'COD',
            message: '',
            orderPrice: cartMetaData?.grand_total,
        };
    }
    return {
        ...response?.data,
        order_verified: false,
        payment_received: false,
        heading: "Order Couldn't be placed",
        subHeading: 'We couldn’t place your order. Please try again.',
        payment_method: 'COD',
        payment_id: '',
        message: response?.message,
        orderPrice: cartMetaData?.grand_total,
    };
};