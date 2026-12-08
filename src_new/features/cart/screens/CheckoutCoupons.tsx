import { View, StyleSheet, FlatList, Keyboard } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import Header from '../component/Header'
import { useNavigation, useRoute } from '@react-navigation/native'
import { applyCustomCoupon, getCheckoutCoupons } from '../cartApi'
import { colors } from '../../../shared/constants/colors'
import { showToast } from '../../../shared/utils/toastConfig'
import CheckoutCouponCard from '../component/CheckoutCouponCard'
import { ms } from '../../../shared/constants/scale'
import CustomInput from '../../../shared/component/CustomInput'
import CustomButton from '../../../shared/component/CustomButton'
import { setSelectedCoupon } from '../cartSlice'
import { useAppDispatch } from '../../../redux/store'
import CouponSkeleton from '../../../shared/skeleton/CouponSkeleton'

const CheckoutCoupons = () => {

    const dispatch = useAppDispatch()
    const navigation = useNavigation()
    const isBuyNow = useRoute<any>().params?.isBuyNow ?? false

    const [coupons, setCoupons] = useState<any>([])
    const [searchText, setSearchText] = useState('')
    const [loading, setLoading] = useState(false)


    const getCoupons = useCallback(async () => {
        setLoading(true)
        const res = await getCheckoutCoupons(isBuyNow)
        setLoading(false)
        if (res?.success) {
            setCoupons(res?.data?.coupons || [])
        } else {
            showToast('error', res?.message)
        }

    }, [isBuyNow])

    useEffect(() => {
        getCoupons()
    }, [getCoupons])

    const applyCoupon = useCallback(async () => {
        const res = await applyCustomCoupon(isBuyNow, searchText.toUpperCase())
        console.log(res);

        if (res?.success) {
            dispatch(setSelectedCoupon(res?.data?.coupon))
            showToast('success', "Coupon Applied 🏷 !!!")
            Keyboard.dismiss()
            navigation.goBack()
        } else {
            showToast('error', res?.message)
        }
    }, [isBuyNow, searchText, navigation, dispatch])

    const renderItem = useCallback(({ item }: any) => {
        return (
            <CheckoutCouponCard data={item} />
        )
    }, [])

    const separator = useCallback(() => <View style={styles.separator} />, [])
    return (
        <View style={styles.container}>
            <Header heading='Available Coupons' />
            <View style={[styles.row, { padding: 15, backgroundColor: colors.white }]}>
                <CustomInput
                    value={searchText}
                    onChangeText={setSearchText}
                    placeholder='Search Coupons Code'
                    containerStyle={{ flex: 1 }}
                />
                <CustomButton
                    label='Apply'
                    containerStyle={styles.applyButton}
                    onPress={applyCoupon}
                />
            </View>
            {
                loading ?
                    <CouponSkeleton />
                    :
                    <FlatList
                        data={coupons}
                        keyExtractor={(item) => item?._id}
                        renderItem={renderItem}
                        contentContainerStyle={styles.listContainer}
                        keyboardShouldPersistTaps='handled'
                        ItemSeparatorComponent={separator}
                    />
            }

        </View>
    )
}

export default CheckoutCoupons

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgcolor
    },
    listContainer: {
        flexGrow: 1,
        paddingHorizontal: ms(15),
        paddingBottom: ms(30),
        paddingTop: ms(20)
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    applyButton: {
        width: '20%',
        height: 38,
        marginLeft: 10
    },
    separator: {
        marginTop: ms(15)
    }
})