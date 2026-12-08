import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { memo } from 'react'
import moment from 'moment'
import Clipboard from '@react-native-clipboard/clipboard'
import { showToast } from '../../../shared/utils/toastConfig'
import { icons } from '../../../shared/constants/icons'
import { colors } from '../../../shared/constants/colors'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'
import { fonts } from '../../../shared/constants/fonts'

const CouponBubble = ({
    coupon,
    displayTime
}: any) => {


    const copyCode = (code: string) => {
        Clipboard.setString(code)
        showToast('success', 'Copied!!!')
    }

    return (
        <View
            style={[
                styles.container, styles.cardContainer,
            ]}
        >
            <View style={styles.row}>
                <View style={styles.iconContainer}>
                    <Image source={icons.tag} style={styles.icon} resizeMode="contain" tintColor={colors.white} />
                </View>
                <View style={styles.ml_5}>
                    <Text style={[styles.text2, styles.bold, { color: colors.blue1 }]}>GET ₹{coupon?.discount} OFF</Text>
                    <Text style={[styles.text, styles.mt_3]}>Coupon Discount</Text>
                </View>
            </View>

            <View style={[styles.couponCard,]}>
                <Text style={[styles.text2, { textAlign: 'center' }]}>Coupon Code</Text>
                <View style={[styles.row, styles.mt_5, { justifyContent: 'center' }]}>
                    <View style={styles.codeContainer}>
                        <Text style={[styles.text2, styles.bold, { color: colors.blue1 }]} numberOfLines={1} adjustsFontSizeToFit>{coupon?.coupon_code}</Text>
                    </View>
                    <TouchableOpacity style={[styles.copyButton]} onPress={() => copyCode(coupon?.coupon_code)}>
                        <Image source={icons.copy} resizeMode="contain" style={[{ width: 15, height: 15, tintColor: colors.white }]} />
                    </TouchableOpacity>
                </View>
                {/*
                <View style={[styles.row, styles.mt_5, { justifyContent: 'space-between' }]}>
                    <Text style={[styles.text]}>Description</Text>
                    <Text style={[styles.text]}>{coupon?.description}</Text>
                </View> */}
            </View>

            <Text style={[styles.text, styles.mt_10, { textAlign: 'center' }]}>Expires on: {moment(coupon?.end_date).format('DD MMM YYYY')}</Text>
            <Text style={[styles.time, styles.mt_5, { textAlign: 'right' }]}>{displayTime}</Text>
        </View>
    )
}

export default memo(CouponBubble)

const styles = StyleSheet.create({
    container: {
        marginVertical: 4,
        overflow: 'hidden',
        backgroundColor: colors.white
    },
    ml_5: { marginLeft: 5 },
    mt_3: { marginTop: 3 },
    mt_5: { marginTop: 5 },
    mt_10: { marginTop: 10 },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    iconContainer: {
        backgroundColor: colors.blue1,
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center'
    },
    icon: {
        width: 15,
        height: 15,
        tintColor: colors.white
    },
    couponCard: {

        padding: 10,
        marginTop: 10,
        borderRadius: 10,
        borderStyle: 'dashed',
        borderWidth: 1,
        borderColor: colors.blue1
    },
    codeContainer: {
        height: 30,
        width: '60%',
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: colors.blue2,
        borderWidth: 1,
        borderStyle: 'dotted',
        borderRadius: 10,
        paddingHorizontal: 10,
        backgroundColor: colors.blue6
    },
    copyButton: {
        backgroundColor: colors.blue1,
        flexDirection: 'row',
        height: 30,
        alignItems: 'center',
        borderRadius: 10,
        justifyContent: 'center',
        paddingHorizontal: 10,
        marginLeft: 5
    },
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
        fontSize: 10,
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
    time: {
        fontFamily: fonts.medium,
        fontSize: 10,
        color: colors.black2,
        marginLeft: 4
    },
})