import { StyleSheet, } from 'react-native'
import React, { FC, memo, useEffect, useState } from 'react'
import WebView from 'react-native-webview'
import { useAppSelector } from '../../../redux/store'
import { SCREEN_HEIGHT } from '../../../shared/constants/dimensions'
import { colors } from '../../../shared/constants/colors'
import { INJECTED_JAVASCRIPT_FOR_DOWNLOAD } from '../../../shared/constants/webviewScripts'
import { useRoute } from '@react-navigation/native'


const CMSWebViewRenderer: FC = ({

}) => {
    const route = useRoute<any>()
    const product_id = route?.params?.product_id
    const productDetailsMeta = useAppSelector(state => state.product.productDetailsMeta[product_id])
    const [_loading, setLoading] = useState(true);
    const [height, setHeight] = useState(SCREEN_HEIGHT)
    const [uri, setUri] = useState('')

    useEffect(() => {
        if (!productDetailsMeta?._id) return;

        setLoading(true);
        setHeight(SCREEN_HEIGHT);

        let url =
            `https://21genx.com/web-view-aplus?product_id=${productDetailsMeta._id}`;

        if (productDetailsMeta?.variation_group_id) {
            url += `&variation_group_id=${productDetailsMeta.variation_group_id}`;
        }

        setUri(url);

    }, [
        productDetailsMeta?._id,
        productDetailsMeta?.variation_group_id
    ]);

    const handleMessage = async (event: any) => {

        const data = event?.nativeEvent?.data;
        // console.log(data);

        if (data.startsWith('HEIGHT:')) {
            const h = Number(data.replace('HEIGHT:', ''));
            // console.log("height : ", h);
            if (!Number.isNaN(h) && h > 100) {
                setHeight((prev: number) => Math.max(prev, h));
            }
            return;
        }
    }

    const runFirst = `
      window.isNativeApp = true;
      true;
    `;

    if (productDetailsMeta === undefined) return
    return (
        <WebView
            key={uri}
            source={{ uri }}
            originWhitelist={['*']}
            style={[styles.container, { height }]}
            javaScriptEnabled
            bounces={false}
            scrollEnabled={false}
            overScrollMode="never"
            cacheEnabled={false}
            injectedJavaScript={INJECTED_JAVASCRIPT_FOR_DOWNLOAD}
            onMessage={handleMessage}
            injectedJavaScriptBeforeContentLoaded={runFirst}
            javaScriptEnabledAndroid={true}
            allowsInlineMediaPlayback={true}
            mediaPlaybackRequiresUserAction={false}
            mediaCapturePermissionGrantType={'grant'}
            mixedContentMode="always"
            allowsFullscreenVideo={false}
            onLoadStart={() => setLoading(true)}
            onLoadEnd={() => setLoading(false)}
            onError={() => setLoading(false)}
            startInLoadingState={true}
            nestedScrollEnabled={false}
        />
    )
}

export default memo(CMSWebViewRenderer)

const styles = StyleSheet.create({
    container: {
        // backgroundColor: 'pink'
    },
    loaderContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.transparentBlack2,
    },
    loader: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.transparentBlack
    }
})
