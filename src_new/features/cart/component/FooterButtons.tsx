import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React, { FC, memo, useState } from 'react'
import { colors } from '../../../shared/constants/colors'
import CustomButton from '../../../shared/component/CustomButton'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { formatPrice } from '../../../shared/utils/formatPrice'
import { useNavigation } from '@react-navigation/native'
import CacheImage from '../../../shared/component/CacheImage'
import { icons } from '../../../shared/constants/icons'
import { showToast } from '../../../shared/utils/toastConfig'
import { getCartItems, getCartListCount, onCodOrder, startOnlinePayment } from '../cartApi'
import { isObjectEmpty } from '../../../shared/utils/validator'
import { useIsLoggedIn } from '../../auth/hooks/useIsLoggedIn'
import { setShowAuthModal } from '../../auth/authSlice'
import PaymentLoader from './PaymentLoader'
import OrderCancellationBottomSheet from './OrderCancellationBottomSheet'
import OrderPlacedBottomSheet from './OrderPlacedBottomSheet'

interface FooterButtonsInterface {
    isBuyNow?: boolean
    onPressPrice?: () => void
}

const FooterButtons: FC<FooterButtonsInterface> = ({
    isBuyNow = false,
    onPressPrice,
}) => {

    const dispatch = useAppDispatch()
    const isLoggedIn = useIsLoggedIn()
    const navigation = useNavigation<any>()
    const { cartMetaData, isWalletAdded, selectedCoupon, cartItems } = useAppSelector(state => state.cart)
    const { paymentMode } = useAppSelector(state => state.payment)
    const { defaultAddress } = useAppSelector(state => state.address)
    const paymentModeMeta = paymentMode?.data

    const [loading, setLoading] = useState(false)
    const [paymentLoading, setpaymentLoading] = useState(false)
    const [openOrderPlacedModal, setOpenOrderPlacedModal] = useState(false)
    const [openOrderCancellationModal, setOpenOrderCancellationModal] = useState(false)
    const [orderStatusData, setOrderStatusData] = useState<Record<string, any> | null>(null)

    const goToPaymentModeChange = () => {
        if (!isLoggedIn) {
            dispatch(setShowAuthModal(true))
            return
        }
        if (isObjectEmpty(defaultAddress)) {
            showToast('error', 'We need your delivery address')
            navigation.navigate('editaddress')
            return
        }
        if (isObjectEmpty(paymentModeMeta)) {
            navigation.navigate('paymentmethods', { showcod: cartMetaData?.grand_total < 5000 })
            return
        }
        if (paymentMode?.mode === 'cod' && cartMetaData?.grand_total >= 5000) {
            showToast('error', "COD not available over ₹5000")
            return
        }

        if (paymentMode?.mode === 'cod' && cartMetaData?.grand_total < 5000) {
            codPayment()
        } else {
            onlinePayment()
        }
    }

    const onlinePayment = async () => {
        const param = {
            'billing_address_id': defaultAddress?._id,
            'buy_now': isBuyNow,
            'select_wallet': isWalletAdded,
            'shipping_address_id': defaultAddress?._id,
            'coupon_id': selectedCoupon?._id ?? ''
        }
        setpaymentLoading(true)
        const res = await startOnlinePayment(param)
        setOrderStatusData(res)
        const isOrderPlaced = res?.order_verified === true && res?.payment_received === true
        if (isOrderPlaced) {
            setOpenOrderPlacedModal(true)
        } else {
            setOpenOrderCancellationModal(true)
        }
        setpaymentLoading(false)
        if (res?.success) {
            getCartListCount()
            getCartItems(isBuyNow)
            console.log('startOnlinePayment => ', res);
        }
    }

    const codPayment = async () => {
        if (cartMetaData?.grand_total >= 5000) {
            showToast('error', "Cannot Place Order Over 5000.")
            return
        }
        const param = {
            'billing_address_id': defaultAddress?._id,
            'buy_now': isBuyNow,
            'select_wallet': isWalletAdded,
            'payment_method': cartMetaData?.wallet?.paymentByWallet ? 'genx_wallet' : 'cash',
            'shipping_address_id': defaultAddress?._id,
            'coupon_id': selectedCoupon?._id ?? ''
        }
        setLoading(true)
        const res = await onCodOrder(param)
        setOrderStatusData(res)
        const isOrderPlaced = res?.order_verified === true && res?.payment_received === true
        if (isOrderPlaced) {
            setOpenOrderPlacedModal(true)
        } else {
            setOpenOrderCancellationModal(true)
        }
        setLoading(false)
        if (res?.success) {
            getCartListCount()
            getCartItems(isBuyNow)
        }
    }



    return (
        <View style={styles.container}>
            {
                (cartItems?.length > 0 && !isObjectEmpty(paymentModeMeta)) &&
                <View style={[styles.row, { marginBottom: 5 }]}>
                    <TouchableOpacity style={styles.flex1} onPress={onPressPrice}>
                        <Text style={[styles.text,]}>Amount to Pay</Text>
                        <Text style={[styles.text, { fontFamily: fonts.bold, marginTop: 5 }]}>₹ {formatPrice(cartMetaData?.grand_total)}</Text>
                    </TouchableOpacity>
                    <Text style={[[styles.text, { color: colors.green1 }]]} numberOfLines={1} adjustsFontSizeToFit>via {paymentMode?.mode}</Text>
                </View>
            }
            {
                cartItems.length > 0 &&
                <View style={styles.row}>
                    {
                        !isObjectEmpty(paymentModeMeta) ?
                            <View style={[styles.flex1, { paddingRight: 5 }]}>
                                <TouchableOpacity style={[styles.row, styles.flex1]} onPress={() => !isLoggedIn ? dispatch(setShowAuthModal(true)) : navigation.navigate('paymentmethods', { showcod: (cartMetaData?.grand_total < 5000) })}>
                                    {
                                        (paymentModeMeta?.image || paymentModeMeta?.icon) &&
                                        <CacheImage uri={paymentModeMeta?.image || paymentModeMeta?.icon} style={styles.logo} resizeMode='contain' />
                                    }
                                    <Text style={[styles.text]} numberOfLines={paymentMode?.mode === 'netbanking' ? 2 : 1} >
                                        {
                                            paymentMode?.mode === 'vpa' ?
                                                paymentModeMeta?.upi
                                                :
                                                paymentModeMeta?.name
                                        }
                                    </Text>
                                    <Image source={icons.arrowupfill} resizeMode='contain' style={styles.icon} />
                                </TouchableOpacity>
                            </View>
                            :
                            <View style={styles.flex1}>
                                <Text style={[styles.text,]}>Amount to Pay</Text>
                                <Text style={[styles.text, { fontFamily: fonts.bold, marginTop: 5 }]}>₹ {formatPrice(cartMetaData?.grand_total)}</Text>
                            </View>
                    }
                    <CustomButton
                        loading={loading}
                        disabled={loading}
                        label={
                            !isObjectEmpty(paymentModeMeta) ?
                                paymentMode?.mode === 'cod' ? "Place Your Order" : "Pay Now"
                                :
                                'Proceed to Pay'
                        }
                        labelStyle={styles.buttonLabel}
                        containerStyle={styles.button}
                        onPress={goToPaymentModeChange}
                    />
                </View>
            }
            {
                paymentLoading &&
                <PaymentLoader />
            }
            {
                openOrderPlacedModal &&
                <OrderPlacedBottomSheet
                    orderData={orderStatusData}
                    onClose={() => setOpenOrderPlacedModal(false)}
                />
            }
            {
                openOrderCancellationModal &&
                <OrderCancellationBottomSheet
                    orderData={orderStatusData}
                    onClose={() => setOpenOrderCancellationModal(false)}
                />
            }
        </View >
    )
}

export default memo(FooterButtons)

const styles = StyleSheet.create({
    container: {
        // flexDirection: 'row',
        // alignItems: 'center',
        backgroundColor: colors.white,
        paddingVertical: 10,
        paddingHorizontal: ms(15),
        borderTopColor: colors.blue8,
        borderTopWidth: 1
    },
    flex1: {
        flex: 1
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    text: {
        flexShrink: 1,
        fontFamily: fonts.medium,
        fontSize: nf(11),
        color: colors.black,
        textTransform: 'capitalize'
    },
    button: {
        height: 38,
        width: '60%'
    },
    buttonLabel: {
        fontSize: nf(10),
        fontFamily: fonts.semiBold,
        textTransform: 'uppercase'
    },
    logo: {
        width: 15,
        height: 15,
        marginRight: 4
    },
    icon: {
        width: 15,
        height: 15
    }
})