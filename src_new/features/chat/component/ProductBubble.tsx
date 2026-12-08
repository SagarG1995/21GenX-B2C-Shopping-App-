import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { memo, useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { icons } from '../../../shared/constants/icons'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import CacheImage from '../../../shared/component/CacheImage'

const ProductBubble = ({
    product,
    displayTime,
}: any) => {

    const navigation = useNavigation<any>()


    const redirectToProduct = useCallback(() => {
        navigation.navigate('productdetails', { product_id: product?.product_id })
    }, [product?.product_id, navigation])

    return (
        <TouchableOpacity style={[styles.container, styles.cardContainer]} onPress={redirectToProduct}>
            {/* <Text style={styles.text}>How can I help you with this product today?</Text> */}
            <View style={[styles.row, styles.productBorder]}>
                <CacheImage
                    uri={product?.main_img}
                    resizeMode='cover'
                    style={{ width: 60, height: 60, borderRadius: 10 }}
                />
                <View style={[styles.ml_5, { flex: 1 }]}>
                    <Text style={[styles.text2, styles.bold]} numberOfLines={2}>{product?.item_name}</Text>
                    {/* <Text style={[styles.text, styles.mt_3]} numberOfLines={2}>{product?.product_description}</Text> */}
                    <View style={[styles.row, { justifyContent: 'space-between' }]}>
                        <Text style={[styles.text2, styles.bold, styles.mt_3, { color: colors.blue1 }]}>₹{product?.list_price}</Text>
                        <View style={styles.openLinkButton}>
                            <Image
                                source={icons.openlink}
                                style={[styles.icon2]}
                                resizeMode="contain"
                                tintColor={colors.black}
                            />
                        </View>
                    </View>
                </View>
            </View>
            <Text style={[styles.time, styles.mt_10, { textAlign: 'right', marginRight: 10 }]}>{displayTime}</Text>
        </TouchableOpacity>
    )
}

export default memo(ProductBubble)

const styles = StyleSheet.create({
    container: {
        marginVertical: 4,
        overflow: 'hidden',
        backgroundColor: colors.white
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    productBorder: {
        // borderColor: colors.grey39,
        // borderWidth: 1,
        // padding: 8,
        borderRadius: 10
    },
    ml_5: { marginLeft: 5 },
    mt_3: { marginTop: 3 },
    mt_5: { marginTop: 5 },
    mt_10: { marginTop: 10 },
    ownerContainer: {
        alignSelf: 'flex-end',
    },
    receiverContainer: {
        alignSelf: 'flex-start',
    },
    cardContainer: {
        padding: 10,
        borderWidth: 1,
        borderColor: colors.grey8,
        alignSelf: 'flex-start',
        borderRadius: 10,
        width: SCREEN_WIDTH * 0.8
    },
    text: {
        flexShrink: 1,
        flexWrap: 'wrap',
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black
    },
    text2: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black
    },
    bold: {
        fontFamily: fonts.bold
    },
    openLinkButton: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: colors.grey6,
        justifyContent: 'center',
        alignItems: 'center',
        // position: 'absolute',
        bottom: -5,
        right: 0
    },
    time: {
        fontFamily: fonts.medium,
        fontSize: 10,
        color: colors.black2,
        marginLeft: 4
    },
    icon2: {
        width: 15,
        height: 15,
    },
})