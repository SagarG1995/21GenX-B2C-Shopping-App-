import { setIsCleverTapAccountCreated } from "../../features/notification/notificationSlice";
import { store } from "../../redux/store";
const CleverTap = require('clevertap-react-native');

export const createCleverTapUser = async (data: any) => {
    const isCleverTapAccountCreated =
        store.getState().notification?.isCleverTapAccountCreated;
    if (isCleverTapAccountCreated === false) {
        const props = {
            Name: data?.name ?? '',
            Identity: data?._id,
            Email: data?.email ?? '',
            Phone: data?.phone ?? '',
            Gender: data?.gender ?? '',
            DOB: data.dob ? new Date(data.dob) : undefined,
            'MSG-push': true,
            'MSG-whatsapp': true,
            'MSG-email': true,
            'MSG-sms': true,
        };
        console.log('clever tap user create ===> ', props);
        CleverTap.onUserLogin(props);
        store.dispatch(setIsCleverTapAccountCreated(true));
    }
}

export const updateCleverTapUser = (data: { name: any; email: any; phone: any; gender: any; dob: any; }) => {
    CleverTap.getCleverTapID((id: any) => {
        console.log('CleverTap ID:', id);
    });
    // const userdata = store.getState().profileReducer.data;
    const props = {
        Name: data?.name ?? '',
        Email: data?.email ?? '',
        Phone: data?.phone ?? '',
        Gender: data?.gender ?? '',
        DOB: data.dob ? new Date(data.dob) : undefined,
    };
    console.log('clever tap user update ===> ', props);
    CleverTap.profileSet(props);
};

export const recordClevertapEvent = (event_name: string, data?: any) => {
    if (__DEV__) return
    if (data) {
        CleverTap.recordEvent(event_name, data)
        return
    }
    CleverTap.recordEvent(event_name)
}