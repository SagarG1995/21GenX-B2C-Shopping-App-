import { StyleSheet, } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useState } from 'react'
import WebView from 'react-native-webview'
import { SCREEN_HEIGHT } from '../../../shared/constants/dimensions'
import { colors } from '../../../shared/constants/colors'
import { INJECTED_JAVASCRIPT_FOR_BRAND_CMS } from '../../../shared/constants/webviewScripts'
import { useNavigation } from '@react-navigation/native'

interface CMSWebViewRenderer {
    brandSlug?: string
}

const CMSWebViewRenderer: FC<CMSWebViewRenderer> = ({
    brandSlug
}) => {

    const navigation = useNavigation<any>()
    const [_loading, setLoading] = useState(true);
    const [height, setHeight] = useState(SCREEN_HEIGHT)
    const [uri, setUri] = useState('')

    useEffect(() => {
        if (!brandSlug) return;
        setLoading(true);
        setHeight(SCREEN_HEIGHT);
        let url =
            `https://www.21genx.com/web-view-aplus/brand?slug=${brandSlug}`;
        setUri(url);
    }, [brandSlug]);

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

    const handleNavigation = useCallback((request: { url: any }) => {

        const url = request.url;
        console.log(url);

        if (url === uri) {
            return true;
        }

        if (url.includes('/product/')) {
            const slug = url.split('/').pop();
            navigation.navigate('productdetails', {
                product_id: slug,
            });

            return false;
        }

        if (url.includes('/brand/')) {
            const slug = url.split('/brand/')[1];
            // navigation.navigate('BrandDetails', {
            //     brand_slug: slug,
            // });
            return false;
        }
        // Linking.openURL(url);
        return false;

    }, [navigation, uri])

    if (!brandSlug) return
    return (
        <WebView
            key={uri}
            source={{ uri }}
            originWhitelist={['*']}
            style={[styles.container, { height }]}
            javaScriptEnabled
            bounces={false}
            scrollEnabled={true}
            overScrollMode="never"
            domStorageEnabled
            cacheEnabled
            injectedJavaScript={INJECTED_JAVASCRIPT_FOR_BRAND_CMS}
            onMessage={handleMessage}
            injectedJavaScriptBeforeContentLoaded={runFirst}
            javaScriptEnabledAndroid={true}
            allowsInlineMediaPlayback={true}
            allowsPictureInPictureMediaPlayback={false}
            mediaPlaybackRequiresUserAction={false}
            mediaCapturePermissionGrantType={'grant'}
            mixedContentMode="always"
            allowsFullscreenVideo={false}
            onLoadStart={() => setLoading(true)}
            onLoadEnd={() => setLoading(false)}
            onError={() => setLoading(false)}
            startInLoadingState={true}
            nestedScrollEnabled={false}
            setSupportMultipleWindows={false}
            onShouldStartLoadWithRequest={handleNavigation}
        // scro
        />
    )
}

export default memo(CMSWebViewRenderer)

const styles = StyleSheet.create({
    container: {
        // flex: 1,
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
