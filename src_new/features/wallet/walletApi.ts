import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { openRazorPayUI } from "../payment/razoyPay";

export const getWalletBalance = async () => {
    const response = await apiClient.get(endpoints.walletbalance);
    return response;
};

export const getWalletTransaction = async (status: string) => {
    const url = `${endpoints.wallettransaction}?status=` + status;
    const response = await apiClient.get(url);
    return response;
};

export const onStartPayment = async (param: {} | undefined) => {

    const ores = await apiClient.post(endpoints.createwalletorderid, param);
    const order_id = ores?.data?.order?.id
    if (order_id) {
        // console.log('ores ', ores);

        const razorpayresponse = await openRazorPayUI(ores?.data);
        console.log('razorpayresponse ', razorpayresponse);

        if (
            razorpayresponse?.success === true &&
            razorpayresponse?.razorpay_payment_id
        ) {
            // if payment success
            const verifyresponse = await verifyWalletPayment(razorpayresponse);
            // console.log('verifyresponse ', verifyresponse);

            if (verifyresponse?.success) {
                // if payment verified success
                return { success: true, message: verifyresponse?.message };
            } else {
                // if payment verified failed
                return {
                    success: false,
                    message: verifyresponse?.message ?? 'Payment could not verified.',
                };
            }
        } else if (
            razorpayresponse?.success === false &&
            razorpayresponse?.metadata?.payment_id
        ) {
            await verifyWalletPayment(razorpayresponse.metadata);
            return { success: false, message: razorpayresponse?.message };
        }
        else {
            // await verifyPayment(razorpayresponse?.data?.error?.metadata);
            return { success: false, message: razorpayresponse?.message };
        }
    } else {
        return { success: false, message: 'Order not generated. Try again.' };
    }
};

export const verifyWalletPayment = async (data: { razorpay_payment_id: any; payment_id: any; razorpay_order_id: any; order_id: any; razorpay_signature: any; }) => {
    const param = {
        razorpay_payment_id: data?.razorpay_payment_id ?? data?.payment_id ?? '',
        razorpay_order_id: data?.razorpay_order_id ?? data?.order_id ?? '',
        razorpay_signature: data?.razorpay_signature ?? '',
    };
    console.log(param);
    // return
    const response = await apiClient.post(endpoints.verifywalletrecharge, param);
    console.log(response);

    return response;
};
