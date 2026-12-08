import chatAxiosInstance from "../../api/chatAxiosInstance";
import { endpoints } from "../../api/endpoints";
import { store } from "../../redux/store";
import { setBrandList } from "./chatSlice";


export const getAllBrands = async () => {
    const res = await chatAxiosInstance.get(endpoints.chatBrandList);
    // console.log(res?.data);

    if (res?.data) {
        store.dispatch(setBrandList(res?.data?.response ?? []));
    }
    return res;
};


export const getChatHistory = async (param: { chatId: string; tz: string; limit: number; cursor: string | null; }) => {
    let url =
        endpoints.chatHistory +
        '?chatId=' +
        param?.chatId +
        '&tz=' +
        param?.tz +
        '&limit=' +
        param?.limit;
    if (param?.cursor) {
        url = url + '&cursor=' + param?.cursor;
    }

    return await chatAxiosInstance.get(url);
};

export const mapApiToGifted = (sections: any[]) => {
    const messages: any[] = [];

    sections.forEach(section => {
        section.messages.forEach((m: { _id: any; messageText: any; sentAt: string | number | Date; sender: any; }) => {
            messages.push({
                _id: m._id,
                text: m.messageText,
                createdAt: new Date(m.sentAt),
                data: m,
                user: {
                    // _id: m.sender === 'user' ? 'user' : 'salesperson'
                    _id: m.sender,
                    name: m.sender,
                },
            });
        });
    });

    // GiftedChat needs newest first
    return messages.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
};

export const getDateSection = (dateString: string | number | Date) => {
    const date = new Date(dateString);

    const dateKey = date.toISOString().split('T')[0];

    const today = new Date();
    const isToday = dateKey === today.toISOString().split('T')[0];

    const label = isToday
        ? 'Today'
        : date.toLocaleDateString('en-US', { weekday: 'long' });

    return { dateKey, label };
};