import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo, useState } from 'react'
import { images } from '../../../shared/constants/images'
import { fonts } from '../../../shared/constants/fonts'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { icons } from '../../../shared/constants/icons'
import { useAppDispatch } from '../../../redux/store'
import { setSelectedCoupon } from '../cartSlice'
import { useNavigation } from '@react-navigation/native'
import { showToast } from '../../../shared/utils/toastConfig'
import { recordClevertapEvent } from '../../../shared/clevertap/events'

interface CheckoutCouponCardInterface {
    data?: Record<string, any>
}

const CheckoutCouponCard: FC<CheckoutCouponCardInterface> = ({
    data
}) => {
    const dispatch = useAppDispatch()
    const navigation = useNavigation()
    const [textExceeds, setTextExceeds] = useState(false);

    const onTextLayout = (e: any) => {
        setTextExceeds(e.nativeEvent.lines.length > 3);
    };

    const applyCoupon = () => {
        dispatch(setSelectedCoupon(data))
        showToast('success', "Coupon Applied 🏷")
        recordClevertapEvent('coupon_applied', { coupon_code: data?.coupon_code })
        navigation.goBack()
    }

    return (
        <ImageBackground source={images.coupon} style={[styles.couponBg, { opacity: data?.isDisabled ? 0.5 : 1 }]} resizeMode="stretch">
            <View style={styles.couponBody}>
                <Text style={styles.name}>{data?.coupon_code}</Text>
                <Text
                    style={styles.description}
                    numberOfLines={3}
                    onTextLayout={onTextLayout}
                >{data?.description}</Text>
                {textExceeds ? (
                    <TouchableOpacity>
                        <Text style={styles.showMoreText}>Show more
                        </Text>
                    </TouchableOpacity>
                ) : null}
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                    <Image source={icons.couponfill} style={styles.icon} />
                    <Text style={styles.offer}> Get {data?.discount}{data?.discount_type === 'percentage' && '%'} OFF</Text>
                </View>
            </View>
            <TouchableOpacity style={styles.button} disabled={data?.isDisabled} onPress={applyCoupon}>
                <Text style={styles.buttonLabel}>
                    APPLY CODE
                </Text>
            </TouchableOpacity>
        </ImageBackground>
    )
}

export default memo(CheckoutCouponCard)

const styles = StyleSheet.create({
    container: {

    },
    couponBg: {
        width: '100%',
        height: 170,
        overflow: 'hidden',
    },
    couponBody: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: '8%',
        alignSelf: 'center'
    },
    name: {
        fontFamily: fonts.bold,
        fontSize: nf(13),
        color: colors.black,
    },
    description: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.grey26,
        marginTop: 8
    },
    showMoreText: {
        fontFamily: fonts.bold,
        fontSize: nf(13),
        color: colors.blue1,
        textDecorationLine: 'underline'
    },
    offer: {
        fontFamily: fonts.bold,
        fontSize: nf(13),
        color: colors.black,
    },
    icon: {
        width: 15,
        height: 15
    },
    button: {
        height: ms(35),
        backgroundColor: colors.grey22,
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10
    },
    buttonLabel: {
        fontFamily: fonts.bold,
        fontSize: nf(16),
        letterSpacing: 2,
        color: colors.grey23
    },
})