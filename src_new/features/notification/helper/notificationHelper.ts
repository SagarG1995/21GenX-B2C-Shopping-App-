import { requestNotifications } from "react-native-permissions";
import { store } from "../../../redux/store";
import { isIOS } from "../../../shared/constants/dimensions";
import { setNotificationGranted } from "../notificationSlice";
import { Linking } from "react-native";

const CleverTap = require('clevertap-react-native');



export const createNotificationChannel = () => {
    CleverTap.createNotificationChannel(
        'Genx21NotifChannel',
        'Genx-Notif-Channel',
        '21GenX Notif Channel',
        5,
        true,
    );
};
export const checkCleverTapNotificationPermission = async () => {
    try {
        CleverTap.isPushPermissionGranted((err: any, res: any) => {
            if (err) return
            store.dispatch(setNotificationGranted(res));
            if (res === true) {
                createNotificationChannel();
            }
        });
    } catch (error) {
        console.log('notificaiton error : ', error);

    }
};


export const deleteNotificationChannel = () => {
    CleverTap.deleteNotificationChannel('Genx21NotifChannel');
};



export const askcleverTapNotificationPermission = async () => {
    const isNotificationGranted = store.getState().notification.isNotificationGranted;
    if (!isNotificationGranted) {
        if (isIOS) {
            CleverTap.promptForPushPermission(true);
            store.dispatch(setNotificationGranted(true));
        } else {
            requestNotifications(['alert', 'sound'])
                .then(res => {
                    if (res?.status === 'blocked' || res?.status === 'limited') {
                        Linking.openSettings();
                    } else if (res.status === 'granted') {
                        store.dispatch(setNotificationGranted(true));
                    }
                })
                .catch(err => {
                    console.log('requestNotifications error : ', err);
                });
        }
    }
};