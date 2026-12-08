import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React, { FC, memo } from 'react'
import { colors } from '../../../shared/constants/colors'
import { ms, nf } from '../../../shared/constants/scale'
import { fonts } from '../../../shared/constants/fonts'
import { icons } from '../../../shared/constants/icons'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { useNavigation } from '@react-navigation/native'
import { setSelectedCoupon } from '../cartSlice'
import { showToast } from '../../../shared/utils/toastConfig'

interface CouponsCardInterface {
    isBuyNow?: boolean
}

const CouponsCard: FC<CouponsCardInterface> = ({
    isBuyNow = false
}) => {

    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    const { selectedCoupon } = useAppSelector(state => state.cart)

    const removeCoupon = () => {
        dispatch(setSelectedCoupon(null))
        showToast('success', "Coupon Deleted ⚠️")
    }

    return (
        <View style={styles.container}>
            <View style={styles.rowBtw}>
                <Text style={styles.label}>Offers & Benefits</Text>
                {
                    selectedCoupon &&
                    <TouchableOpacity onPress={() => navigation.navigate('checkoutcoupons', { isBuyNow })}>
                        <Text style={styles.buttonLabel}>Change</Text>
                    </TouchableOpacity>
                }
            </View>
            <TouchableOpacity disabled={!!selectedCoupon} style={styles.card} onPress={() => navigation.navigate('checkoutcoupons', { isBuyNow })}>
                <Image source={icons.coupon} resizeMode='contain' style={styles.icon} />
                <View style={styles.flex1}>
                    {
                        selectedCoupon ?
                            <>
                                <Text style={styles.text}>Coupon Applied</Text>
                                <Text style={[styles.text, styles.coupon]}>{selectedCoupon?.coupon_code}</Text>
                            </>
                            :
                            <Text style={styles.text}>Enter your coupon code</Text>
                    }
                </View>
                {
                    selectedCoupon ?
                        <TouchableOpacity onPress={removeCoupon}>
                            <Text style={[styles.text, { color: colors.red1, fontFamily: fonts.semiBold }]}>Remove</Text>
                        </TouchableOpacity>
                        :
                        <Image source={icons.arrowleft} resizeMode='contain' style={[styles.icon, { transform: [{ rotate: '180deg' }] }]} />
                }

            </TouchableOpacity>
        </View>
    )
}

export default memo(CouponsCard)

const styles = StyleSheet.create({
    container: {
        marginTop: ms(30)
    },
    rowBtw: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    flex1: {
        flex: 1,
        paddingLeft: 10
    },
    label: {
        fontFamily: fonts.bold,
        fontSize: nf(14),
        color: colors.black
    },
    buttonLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.black,
        textDecorationLine: 'underline'
    },
    card: {
        padding: ms(15),
        backgroundColor: colors.white,
        marginTop: 8,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center'
    },
    icon: {
        width: ms(15),
        height: ms(15)
    },
    text: {
        fontFamily: fonts.medium,
        fontSize: nf(13),
    },
    coupon: {
        fontFamily: fonts.semiBold,
        color: colors.blue4,
        fontSize: nf(13),
        marginTop: 2
    }
})