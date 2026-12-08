import ReactNativeBlobUtil from "react-native-blob-util";
import { isAndroid } from "../constants/dimensions";
import Share from 'react-native-share';
import { urlToBase64 } from "../utils/base64";
import { recordClevertapEvent } from "../clevertap/events";
import { Platform } from "react-native";


export const onShareProduct = async (data: any) => {

    const product_slug = data?.item_slug ?? data?.product_details?.item_slug
    const product_item_name = data?.item_name ?? data?.product_details?.item_name

    const deeplinkurl = 'https://www.21genx.com/share/product/' + product_slug + '/buy/' + (data?.product_id ?? data?._id)
    const message = 'Check this out\n' + product_item_name + ' ' + deeplinkurl + ' on 21GenX'
    const image = data?.item_image ?? data?.main_img ?? data?.product_image ?? data?.product_images?.main_img

    const res = await urlToBase64(image)
    if (res?.success) {
        const mime_type = res?.mimeType
        const base64Str = res?.base64Str

        const fileName = `product_${Date.now()}.jpg`;

        // Write base64 to file
        return await shareBase64File({
            base64: base64Str,
            mimeType: mime_type,
            fileName: fileName,
            message
        })
    } else {
        console.log(res);
        return false
    }
}

export const shareBase64File = async ({
    base64,
    mimeType,
    fileName = `share_${Date.now()}`,
    message = '',
}: any) => {
    try {
        if (!base64) {
            console.log('❌ Base64 data missing');
            return;
        }

        // Extract extension from mime
        const fileExtension = mimeType?.split('/')[1] || 'jpg';

        const path = `${ReactNativeBlobUtil.fs.dirs.CacheDir}/${fileName}.${fileExtension}`;

        // Remove base64 prefix if exists
        const cleanedBase64 = base64.replace(
            /^data:\w+\/\w+;base64,/,
            ''
        );

        // Write file
        await ReactNativeBlobUtil.fs.writeFile(
            path,
            cleanedBase64,
            'base64'
        );

        const shareOptions = {
            title: '21GenX Product',
            message,
            url: isAndroid ? 'file://' + path : path,
            type: mimeType,
            failOnCancel: false,
        };

        return await Share.open(shareOptions).then(res => {

            setTimeout(() => {
                ReactNativeBlobUtil.fs.unlink(path).catch(() => { });
            }, 2000);
            if (res?.success) {
                recordClevertapEvent('product_shared', { message, platform: res?.message, os: Platform.OS })
            }
            return res?.success

        }).catch(err => {
            console.log('Could not share: ', err);
            return false
        })

    } catch (error) {
        console.log('❌ Share Error:', error);
        return false
    }
};