import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo, useState } from 'react'
import { icons } from '../../../shared/constants/icons'
import PolicyWebViewRenderer from './PolicyWebViewRenderer'
import { A_PLUS_INJECTED_JAVASCRIPT } from '../../../shared/constants/webviewScripts'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'

interface CollapsableFaqButtonInterface {
    data?: any
}

const CollapsableFaqButton: FC<CollapsableFaqButtonInterface> = ({
    data
}) => {

    // console.log("data.description ==> ",data);

    const [isCollaps, setIsCollaps] = useState(true)

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.btn} onPress={() => setIsCollaps(!isCollaps)}>
                <Text style={styles.ques} numberOfLines={1}>{data?.section}</Text>
                {
                    isCollaps ?
                        <Image source={icons.rightarrow} style={{ width: 20, height: 20 }} />
                        :
                        <Image source={icons.arrowleft} style={{ width: 15, height: 15, transform: [{ rotate: '90deg' }] }} />
                }
            </TouchableOpacity>
            {
                !isCollaps &&
                <View style={{}}>
                    <PolicyWebViewRenderer
                        adjustAutoHeight
                        html={data?.description}
                        injectedJavaScript={A_PLUS_INJECTED_JAVASCRIPT}
                        style={{
                            backgroundColor: colors.white,
                            paddingVertical: 15,
                        }}
                    />
                </View>
            }
            {
                !isCollaps &&
                <View style={styles.collapsContainer}>
                    {
                        data?.faqSubData?.map((item: any, index: number) =>
                            <View key={index + "QA"}>
                                <Text style={[styles.value, { fontFamily: fonts.bold }]}>{item?.question}</Text>
                                <PolicyWebViewRenderer
                                    adjustAutoHeight
                                    html={item?.description}
                                    // html="<p>21genX offers a wide range of products, from lifestyle essentials to office accessories, along with fashion items. This platform is filled with global brands, bringing international products right to your fingertips.</p>"
                                    injectedJavaScript={A_PLUS_INJECTED_JAVASCRIPT}
                                    style={{
                                        backgroundColor: colors.white,
                                    }}
                                />
                            </View>
                        )
                    }
                    {/* <Text style={styles.value}>Lorem ipsum dolor: Lorem ipsum dolor sit amet consectetur. Bibendum dolor adipiscing tellus amet mattis amet. Quis fusce cras dui consequat mollis.</Text> */}
                </View>
            }

        </View>
    )
}

export default memo(CollapsableFaqButton)

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        marginTop: 15,
        borderRadius: 8,
        paddingHorizontal: 16,
        // paddingVertical: 12,
    },
    collapsContainer: {
        paddingVertical: 16,
        borderTopColor: colors.grey12,
        borderTopWidth: 1,
        marginTop: 10
    },
    btn: {
        height: 52,
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        // backgroundColor: 'pink',     
    },
    ques: {
        fontFamily: fonts.semiBold,
        fontSize: 14,
        color: colors.black
    },
    value: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black
    }
})