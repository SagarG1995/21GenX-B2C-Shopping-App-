import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import CustomButton from '../../../shared/component/CustomButton'
import CacheImage from '../../../shared/component/CacheImage'
import { icons } from '../../../shared/constants/icons'
import { useNavigation } from '@react-navigation/native'
import { useAppSelector } from '../../../redux/store'
import { isObjectEmpty } from '../../../shared/utils/validator'
import { showToast } from '../../../shared/utils/toastConfig'
import { onStartPayment } from '../walletApi'

interface FooterButtonsInterface {
    amount: number | string
    onPaymentProcessed?: (res: any) => void
}

const FooterButtons: FC<FooterButtonsInterface> = ({
    amount = 0,
    onPaymentProcessed
}) => {

    const navigation = useNavigation<any>()
    const { paymentMode } = useAppSelector(state => state.payment)
    const paymentModeMeta = paymentMode?.data

    const [loading, setLoading] = useState(false)



    const onPayment = async () => {

        if (!amount) {
            showToast('error', 'Please enter amount')
            return
        }
        if (isObjectEmpty(paymentModeMeta)) {
            navigation.navigate('paymentmethods')
            return
        }
        const param = {
            amount: amount
        }
        setLoading(true)
        const res = await onStartPayment(param)
        setLoading(false)

        if (res?.success) {
            onPaymentProcessed?.({ success: true })
        } else if (res?.success === false) {
            onPaymentProcessed?.({ success: false, reason: res?.message })
            showToast('error', res?.message)
        }
    }


    return (
        <View style={styles.container}>

            <View style={styles.row}>
                {
                    !isObjectEmpty(paymentModeMeta) ?
                        <TouchableOpacity style={[styles.flex1, { paddingRight: 5 }]} onPress={() => navigation.navigate('paymentmethods')}>
                            <View style={[styles.row, styles.flex1]} >
                                {
                                    (paymentModeMeta?.image ?? paymentModeMeta?.icon) &&
                                    <CacheImage uri={paymentModeMeta?.image ?? paymentModeMeta?.icon} style={styles.logo} resizeMode='contain' />
                                }
                                <Text style={[styles.text, { textTransform: "none" }]} numberOfLines={1}>PAY USING</Text>
                                <Image source={icons.arrowupfill} resizeMode='contain' style={styles.icon} />
                            </View>
                            <Text style={[styles.text]} numberOfLines={paymentMode?.mode === 'netbanking' ? 2 : 1} >
                                {
                                    paymentMode?.mode === 'vpa' ?
                                        paymentModeMeta?.upi
                                        :
                                        paymentModeMeta?.name
                                }
                            </Text>
                        </TouchableOpacity>
                        :
                        <View style={styles.flex1}>
                            <Text style={[styles.text,]}>Amount to Pay</Text>
                            <Text style={[styles.text, { fontFamily: fonts.bold, marginTop: 5 }]}>₹ {amount}</Text>
                        </View>
                }
                <CustomButton
                    disabled={Number(amount) < 100}
                    loading={loading}
                    label={paymentModeMeta ? 'Add Money: ₹' + amount : 'Proceed to Payment'}
                    labelStyle={styles.buttonLabel}
                    containerStyle={styles.button}
                    onPress={onPayment}

                />
            </View>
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