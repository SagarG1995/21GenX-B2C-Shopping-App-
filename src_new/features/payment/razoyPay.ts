// import RazorpayCheckout from 'react-native-razorpay';
import Razorpay from 'react-native-customui';
import { isIOS } from '../../shared/constants/dimensions';
import { store } from '../../redux/store';
import { setBanks, setUpiApps, setWallets } from './paymentSlice';
import apiClient from '../../api/client';
import { endpoints } from '../../api/endpoints';
import { isObjectEmpty } from '../../shared/utils/validator';
import env from '../../api/env';
import { relativebanksimages, relativewalletsimages } from '../../shared/constants/relativeImages';
// import { icons } from '../../shared/constants/icons';


export const getAvailableUPIapps = async () => {
    try {
        const res = await Razorpay.getAppsWhichSupportUPI()

        if (res?.data && res?.data?.length > 0) {
            let apps: any[] = []
            res.data?.map((item: any) => apps.push({
                name: isIOS ? item?.appName?.appName : item.appName + ' UPI',
                image: isIOS ? item?.appName?.appLogo : item?.appLogo,
                method: 'upi',
                package: isIOS ? item?.appName?.appPackageName : item?.packageName
            }))
            store.dispatch(setUpiApps(apps || []))
        }
    } catch (error) {
        console.log('getAvailableUPIapps => ', error);

    }
};

export const getNetBankingOptions = async () => {
    const res = await apiClient.get(endpoints.netbankingoptions)
    if (res?.success) {
        const netbanking = res?.data?.netbanking
        const b = Object.entries(netbanking).map(([key, value]) => {
            const filterbanks = relativebanksimages?.filter(i => i?.code === key)
            if (filterbanks?.length > 0) {
                return { code: key, name: key, method: 'netbanking', icon: filterbanks[0]?.icon };
            }
            return { code: key, name: value, method: 'netbanking' };
        });

        const wallets = res?.data?.wallet
        const w = Object.entries(wallets).map(([key, value]) => {
            if (value === true) {
                const filterwallet = relativewalletsimages?.filter(i => i?.code === key)
                if (filterwallet?.length > 0) {
                    return { code: key, name: key, method: 'wallet', icon: filterwallet[0]?.icon };
                }
                return { code: key, name: key, method: 'wallet' };
            }
        });
        store.dispatch(setBanks(b))
        store.dispatch(setWallets(w))
    }
};

export const openRazorPayUI = async (orderobj: any) => {
    const { cartMetaData } = store.getState()?.cart
    const paymentObj = await getPaymentObject(orderobj);

    if (isObjectEmpty(paymentObj)) {
        return {
            success: false,
            data: paymentObj,
            payment_received: false,
            orderPrice: cartMetaData?.grand_total,
            heading: "Something Went Wrong",
            subHeading: "Due to network issue data couldn't be loaded.\nPlease trye again."
        };
    }
    console.log('paymentObj ', paymentObj);

    try {
        return await Razorpay.open(paymentObj).
            then((res: any) => {
                // console.log('Razorpay SDK response : ', res);
                return {
                    ...res,
                    success: true,
                    payment_failed: false,
                    orderPrice: cartMetaData?.grand_total,
                }
            }).
            catch((error: any) => {
                // console.log("Razorpay SDK Error:", error);

                let message = "Something went wrong";
                let metadata = {};

                if (typeof error?.description === "string") {
                    try {
                        const parsed = JSON.parse(error.description);
                        message = parsed?.error?.description ?? error.description;
                        metadata = parsed?.error?.metadata ?? {};
                    } catch {
                        message = error.description;
                    }
                } else {
                    message =
                        error?.error?.description ??
                        error?.description ??
                        message;

                    metadata =
                        error?.error?.metadata ??
                        {};
                }
                return {
                    success: false,
                    payment_received: false,
                    heading: "Payment Failed",
                    subHeading: "Payment couldn't not be continued.",
                    message: message,
                    orderPrice: cartMetaData?.grand_total,
                    metadata
                }
            })
    } catch (error) {
        console.log('error opening razorpay: ', error);

    }
};

export const getPaymentObject = async (orderobj: any) => {
    let paymentMode = store.getState()?.payment?.paymentMode

    if (isObjectEmpty(paymentMode)) {
        return
        // return { success: false, message: 'Payment option not selected.' };
    }
    if (paymentMode?.mode === 'upi') {
        return getUPIObject(paymentMode, orderobj);
    }
    if (paymentMode?.mode === 'wallet') {
        return getWalletObject(paymentMode, orderobj);
    }
    if (paymentMode?.mode === 'netbanking') {
        return getNetbankingObject(paymentMode, orderobj);
    }
    if (paymentMode?.mode === 'card') {
        return getCardObject(paymentMode, orderobj);
    }
    if (paymentMode?.mode === 'vpa') {
        return getVpaObject(paymentMode, orderobj);
    }
    if (paymentMode?.mode === 'emi') {
        return getEmiObject(paymentMode, orderobj);
    }
};

export const getUPIObject = (paymentData: { mode?: "emi" | "cod" | "wallet" | "netbanking" | "card" | "upi" | "online" | "vpa"; data?: Record<string, any>; code?: any; }, orderobj: { data: { currency: any; id: any; amount: any; }; order: { currency: any; id: any; amount: any; }; prefill: { email: any; contact: any; }; }) => {

    const optionsupi = {
        description: 'Credits towards Genx21',
        currency: orderobj?.data?.currency ?? orderobj?.order?.currency,
        key_id: env.razorpaykey,
        order_id: orderobj?.data?.id ?? orderobj?.order?.id,
        amount: orderobj?.data?.amount ?? orderobj?.order?.amount, // amount in currency subunits. Defaults to INR. 100 = 100 paise = INR 1.
        email: orderobj?.prefill?.email,
        contact: orderobj?.prefill?.contact,
        method: 'upi',
        upi_app_package_name: paymentData?.data?.package,
        '_[flow]': 'intent',
    };
    return optionsupi;
};

export const getWalletObject = (paymentData: { mode?: "emi" | "cod" | "wallet" | "netbanking" | "card" | "upi" | "online" | "vpa"; data?: Record<string, any>; code?: any; }, orderobj: { data: { currency: any; id: any; amount: any; }; order: { currency: any; id: any; amount: any; }; prefill: { email: any; contact: any; }; }) => {

    const optionswallet = {
        description: 'Credits towards Genx21',
        currency: orderobj?.data?.currency ?? orderobj?.order?.currency,
        key_id: env.razorpaykey,
        order_id: orderobj?.data?.id ?? orderobj?.order?.id,
        amount: orderobj?.data?.amount ?? orderobj?.order?.amount,
        email: orderobj?.prefill?.email,
        contact: orderobj?.prefill?.contact,
        method: 'wallet',
        wallet: paymentData?.data?.code,
    };
    return optionswallet;
};

export const getNetbankingObject = (paymentData: { mode?: "emi" | "cod" | "wallet" | "netbanking" | "card" | "upi" | "online" | "vpa"; data?: Record<string, any>; code?: any; }, orderobj: { data: { currency: any; id: any; amount: any; }; order: { currency: any; id: any; amount: any; }; prefill: { email: any; contact: any; }; }) => {
    const optionsnetbanking = {
        description: 'Credits towards Genx21',
        currency: orderobj?.data?.currency ?? orderobj?.order?.currency,
        key_id: env.razorpaykey,
        order_id: orderobj?.data?.id ?? orderobj?.order?.id,
        amount: orderobj?.data?.amount ?? orderobj?.order?.amount,
        email: orderobj?.prefill?.email,
        contact: orderobj?.prefill?.contact,
        method: 'netbanking',
        bank: paymentData?.data?.code,
    };
    return optionsnetbanking;
};

export const getCardObject = (paymentdata: { mode?: "emi" | "netbanking" | "card" | "upi" | "vpa" | "cod" | "wallet" | "online"; data?: Record<string, any>; carddata?: any; }, orderobj: { data: { currency: any; id: any; amount: any; }; order: { currency: any; id: any; amount: any; }; customer_id: any; prefill: { email: any; contact: any; }; }) => {
    let optionscard = {
        description: 'Credits towards Genx21',
        currency: orderobj?.data?.currency ?? orderobj?.order?.currency,
        key_id: env.razorpaykey,
        customer_id: orderobj?.customer_id,
        order_id: orderobj?.data?.id ?? orderobj?.order?.id,
        amount: orderobj?.data?.amount ?? orderobj?.order?.amount,
        email: orderobj?.prefill?.email,
        contact: orderobj?.prefill?.contact,
        method: 'card',
        'card[name]': paymentdata?.data?.customerName,
        'card[number]': paymentdata?.data?.cardNumber,
        'card[expiry_month]': paymentdata?.data?.month,
        'card[expiry_year]': paymentdata?.data?.year,
        'card[cvv]': paymentdata?.data?.cvv,
        save: 1
    };
    return optionscard;
};

export const getVpaObject = (paymentdata: { mode?: "emi" | "netbanking" | "card" | "upi" | "vpa" | "cod" | "wallet" | "online"; data?: Record<string, any>; vpadata?: any; }, orderobj: { customer_id: any; data: { currency: any; id: any; amount: any; }; order: { currency: any; id: any; amount: any; }; prefill: { email: any; contact: any; }; }) => {
    let optionsvpa = {
        description: 'Credits towards Genx21',
        customer_id: orderobj?.customer_id,
        currency: orderobj?.data?.currency ?? orderobj?.order?.currency,
        key_id: env.razorpaykey,
        order_id: orderobj?.data?.id ?? orderobj?.order?.id,
        amount: orderobj?.data?.amount ?? orderobj?.order?.amount,
        email: orderobj?.prefill?.email,
        contact: orderobj?.prefill?.contact,
        method: 'upi',
        // vpa: paymentdata?.data?.upi,
        upi: {
            vpa: paymentdata?.data?.upi,
            flow: 'collect'
        },
        save: 1
    };
    return optionsvpa;
};


export const getEmiObject = (paymentdata: { mode?: "emi" | "cod" | "wallet" | "netbanking" | "card" | "upi" | "online" | "vpa"; data?: Record<string, any>; code?: any; }, orderobj: { data: { currency: any; id: any; amount: any; }; order: { currency: any; id: any; amount: any; }; prefill: { email: any; contact: any; }; }) => {
    console.log('paymentData : ', paymentdata);

    const optionsemi = {
        description: 'Credits towards Genx21',
        currency: orderobj?.data?.currency ?? orderobj?.order?.currency,
        key_id: env.razorpaykey,
        order_id: orderobj?.data?.id ?? orderobj?.order?.id,
        amount: orderobj?.data?.amount ?? orderobj?.order?.amount,
        email: orderobj?.prefill?.email,
        contact: orderobj?.prefill?.contact,
        method: 'emi',
        emi_duration: store.getState()?.emi?.selectedEmiPlanData?.tenure,
        'card[name]': paymentdata?.data?.customerName,
        'card[number]': paymentdata?.data?.cardNumber,
        'card[expiry_month]': paymentdata?.data?.month,
        'card[expiry_year]': paymentdata?.data?.year,
        'card[cvv]': paymentdata?.data?.cvv,
    };
    // console.log('optionsemi', optionsemi);

    return optionsemi;
};