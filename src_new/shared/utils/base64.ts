import ReactNativeBlobUtil from "react-native-blob-util";

export const urlToBase64 = async (url: string) => {
    var extension = url.split('.').pop();
    return await ReactNativeBlobUtil.fetch('GET', url)
        .then(async res => {
            let status = res.info().status;

            if (status === 200) {
                let base64Str = await res.base64();

                const mime =
                    extension === 'jpg' || extension === 'jpeg'
                        ? 'jpeg'
                        : extension === 'svg'
                            ? 'svg'
                            : 'png';
                return {
                    base64Str: base64Str,
                    mimeType: 'image/' + mime,
                    success: true,
                };
            } else {
                // handle other status codes
                return {
                    status: status,
                    success: false,
                    base64Str: '',
                    mimeType: ''
                };
            }
        })
        // Something went wrong:
        .catch((error: { errorMessage: any, statusCode: any }) => {
            // error handling
            return {
                status: error?.statusCode,
                success: false,
                base64Str: '',
                mimeType: ''
            };
        });
};