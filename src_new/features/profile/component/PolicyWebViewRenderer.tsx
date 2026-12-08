
import React, { FC, memo, useEffect, useState } from 'react'
import WebView, { WebViewMessageEvent } from 'react-native-webview';
import { DEFAULT_INJECTED_JAVASCRIPT } from '../../../shared/constants/webviewScripts';
import { colors } from '../../../shared/constants/colors';

interface WebViewRenderInterface {
    html?: any,
    isUrl?: boolean,
    style?: any,
    adjustAutoHeight?: boolean,
    injectedJavaScript?: string,
    nestedScrollEnabled?: boolean,
    showFixedHeight?: boolean
}

const PolicyWebViewRenderer: FC<WebViewRenderInterface> = ({
    html,
    isUrl = false,
    style,
    adjustAutoHeight = false,
    nestedScrollEnabled = false,
    injectedJavaScript = DEFAULT_INJECTED_JAVASCRIPT,
    // showFixedHeight = false
}) => {

    const [webviewHeight, setWebViewHeight] = useState(1)
    const [source, setSource] = useState<any>(null)


    useEffect(() => {
        if (isUrl) {
            setSource({
                uri: html
            })
        } else {
            setSource({
                html:
                    `<!DOCTYPE html>\n
                            <html>
                            <head>
                                <title>Web View</title>
                                <meta http-equiv="content-type" content="text/html; charset=utf-8">
                                <meta name="viewport" content="width=device-width user-scalable=no">
                                <style type="text/css">
                                body {
                                    margin: 0 !important;
                                    padding: 0 !important;
                                }
                                li {
                                    color: black; font-size: 12px;
                                }
                                p {
                                    color: black; font-size: 12px;
                                }
                                h1{
                                    text-align: center;
                                }
                                h3{
                                    text-align: center;
                                    font-size: 15px;
                                }
                                </style>
                                
                            </head>
                            <body>
                                ${html}
                            </body>
                        </html>`
            })
        }
    }, [html, isUrl])

    const onWebViewMessage = (event: WebViewMessageEvent) => {
        // console.log('onWebViewMessage ==> 123 ', event);
        setWebViewHeight(Number(event.nativeEvent.data) + 40)
    }

    const runFirst = `
      window.isNativeApp = true;
      true; // note: this is required, or you'll sometimes get silent failures
    `;

    if (!source) {
        return null
    }


    return (
        <WebView
            originWhitelist={['*']}
            source={source}
            onError={(e: any) => {
                console.log('webview load error => ', e);
            }}
            javaScriptEnabled
            domStorageEnabled={true}
            scalesPageToFit={true}
            // scrollEnabled
            nestedScrollEnabled={nestedScrollEnabled}
            decelerationRate={0.99}
            hardwareAccelerationDisabledAndroid={true}
            javaScriptEnabledAndroid={true}
            injectedJavaScript={injectedJavaScript}
            injectedJavaScriptBeforeContentLoaded={runFirst}
            automaticallyAdjustContentInsets={false}
            showsVerticalScrollIndicator={false}
            onMessage={onWebViewMessage}
            style={[
                {
                    backgroundColor: colors.bgcolor
                },
                style,
                adjustAutoHeight && {
                    height: webviewHeight
                }
            ]}
        />
    )
}

export default memo(PolicyWebViewRenderer)