import moment from "moment";
import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { setAddress, setDefaultAddress, setPincodeAvailablility } from "./addressSlice";


export const getAddressList = async () => {
    const res = await apiClient.get(endpoints.allAddressep + '?page=1&limit=100');
    if (res?.success) {
        const add = res?.data?.data || []
        store.dispatch(setAddress(add || []))
        const defaultAddr = add?.filter((i: { isDefault: boolean; }) => i?.isDefault === true)
        if (defaultAddr?.length) {
            store.dispatch(setDefaultAddress(defaultAddr?.[0] || {}))
        }
    }

    return res;
};

export const updateDefaultAddress = async (address_id: string) => {
    const response = await apiClient.post(endpoints?.defaultAddressep + address_id);
    if (response?.success) {
        getAddressList()
        store.dispatch(setPincodeAvailablility({ pincode: response?.data?.data?.pincode }))
    }
    return response;
};

export const getAddressByPincode = async (pincode: any) => {
    const url = `${endpoints.getaddressbypincode}${pincode}`;
    const response = await apiClient.get(url);
    return response;
};

export const addAddress = async (param: {} | undefined) => {
    const response = await apiClient.post(endpoints.addAddressep, param);
    if (response?.success) {
        getAddressList()
    }
    return response;
};

export const editAddress = async (id: any, data: {} | undefined) => {
    const url = `${endpoints.editAddressep}${id}`;
    const response = await apiClient.post(url, data);
    if (response?.success) {
        getAddressList()
    }
    return response;
};

export const deleteAddress = async (id: string) => {
    const url = `${endpoints.deleteAddressep}${id}`;
    const response = await apiClient.post(url);
    if (response?.success) {
        store.dispatch(setDefaultAddress({}))
        getAddressList()
    }
    return response;
};


export const getDeliverDate = async (sellerId: string, productId: string) => {

    const { pincodeAvailablility, defaultAddress } = store.getState()?.address
    const pincode = pincodeAvailablility?.pincode || defaultAddress?.pincode || ''
    // console.log(pincodeAvailablility);
    const isLoggedIn = store.getState()?.auth?.isLoggedIn

    if (!isLoggedIn && !pincode) {
        store.dispatch(setPincodeAvailablility({
            pincode: '',
            deliveryDate: moment(new Date()).add(5, 'days').format("ddd, DD MMM")
        }))
        return
    }

    const url = endpoints.deliverydateep +
        '?sellerId=' +
        sellerId +
        '&pincode=' +
        pincode +
        '&productId=' +
        productId

    // console.log(url);

    const res = await apiClient.get(url)
    if (res?.success) {
        var delivery_date = moment(new Date(), "DD-MM-YYYY").add(+res?.data?.estimated_delivery_days, 'days').format("ddd, DD MMM")
        store.dispatch(setPincodeAvailablility({
            pincode: res?.data?.pincode,
            deliveryDate: delivery_date
        }))
    }
    return res
};