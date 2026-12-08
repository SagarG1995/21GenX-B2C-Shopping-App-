import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";


export const verifyUpi = async (vpa: string) => {
    return await apiClient.post(endpoints.verifyvpa, { vpa: vpa });
};

export const pollOrderStatus = async (
    razorpayOrderId: string,
    {
        intervalMs = 3000,
        timeoutMs = 120000,
    }: {
        intervalMs?: number;
        timeoutMs?: number;
    } = {}
) => {
    const deadline = Date.now() + timeoutMs;

    while (Date.now() < deadline) {
        try {
            const res = await apiClient.get(
                endpoints.verifyorder + razorpayOrderId,
                {
                    timeout: timeoutMs,
                }
            );
            console.log('verify order API response => ', res);

            const data = res?.data;
            // console.log('pollOrderStatus response:', res);
            // Payment/order confirmed by backend webhook
            if (
                res?.status === 200 &&
                res?.success
            ) {
                return {
                    success: true,
                    ...data,
                    message: ""
                };
            }

            // Webhook has not updated the order yet
            if (!res?.success) {
                await new Promise(resolve =>
                    setTimeout(resolve, intervalMs)
                );
                continue;
            }

            // Backend returned an actual failure
            throw new Error(
                data?.message || 'Order verification failed'
            );
        } catch (error: any) {
            throw error;
        }
    }

    // IMPORTANT:
    // Timeout does NOT mean payment failed.
    return {
        success: false,
        timeout: true,
        message:
            'Payment is being confirmed. We will notify you once your order is confirmed.',
    };
};


export const verifyPayment = async (data: { razorpay_payment_id: any; payment_id: any; razorpay_order_id: any; order_id: any; razorpay_signature: any; }, isBuynow = false) => {
    const addressStore = store.getState().address?.defaultAddress;
    let isWalletAdded = store.getState()?.cart?.isWalletAdded ?? false;
    let couponCode = store.getState()?.cart?.selectedCoupon ?? null;

    const param = {
        razorpay_payment_id: data?.razorpay_payment_id ?? data?.payment_id ?? '',
        razorpay_order_id: data?.razorpay_order_id ?? data?.order_id ?? '',
        razorpay_signature: data?.razorpay_signature ?? '',
        billing_address_id: addressStore?._id,
        buy_now: isBuynow,
        select_wallet: isWalletAdded,
        shipping_address_id: addressStore?._id,
        coupon_id: couponCode?._id ?? '',
    };

    const response = await apiClient.post(endpoints.verifypayment, param);
    return response;
};
