import apiClient from "../../api/client";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { setNotifications } from "./notificationSlice";
const CleverTap = require('clevertap-react-native');

export const getTransactionalNotifications = async () => {
    const response = await apiClient.get(endpoints.allnotification + '?page=1&limit=1000');
    if (response?.success === true) {
        console.log(response.data);

        store.dispatch(setNotifications(response?.data?.notifications));
    }
    return response;
};

export const markReadNotification = async (notification_id: any) => {
    const param = {
        notificationIds: [notification_id],
    };
    const response = await apiClient.post(endpoints.markreadnotification, param);
    getTransactionalNotifications();
    return response;
};

export const getPromotionalNotifications = async () => {
    await CleverTap.getAllInboxMessages((err: any, res: any) => {
        console.log('All Inbox Messages: ', res, err);
        if (res && res?.length > 0) {
            let list = []
            for (let index = 0; index < res.length; index++) {
                const element = res[index];
                const obj = {
                    _id: element?._id,
                    body: element?.msg?.content?.[0]?.message?.text,
                    title: element?.msg?.content?.[0]?.title?.text,
                    read: element?.isRead,
                    createdAt: new Date(element?.date * 1000).toISOString(),
                    deepLink: (element?.msg?.custom_kv ?? [])?.filter((i: { key: string; }) => i?.key === 'deepLink')?.[0]?.value?.text ?? '',
                    icon: element?.msg?.content?.[0]?.icon?.url ?? '',
                    background_image: element?.msg?.content?.[0]?.media?.url ?? ''
                }
                list.push(obj)
            }
            store.dispatch(setNotifications(list));
        }
    });
};

export const markReadPromotionalNotification = async (notification_id: any) => {
    await CleverTap.markReadInboxMessageForId(notification_id)
    getPromotionalNotifications()
};