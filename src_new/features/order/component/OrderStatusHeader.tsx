import { View, Text, TouchableOpacity, Image, StyleSheet, StyleProp, ViewStyle } from 'react-native'
import React, { FC, memo, useEffect, useState } from 'react'
import { orderstatus } from '../variables'
import { colors } from '../../../shared/constants/colors'
import Clipboard from '@react-native-clipboard/clipboard'
import { fonts } from '../../../shared/constants/fonts'
import { icons } from '../../../shared/constants/icons'
import { useAppSelector } from '../../../redux/store'
import { useRoute } from '@react-navigation/native'
import { formatPrice } from '../../../shared/utils/formatPrice'
import { showToast } from '../../../shared/utils/toastConfig'

interface OrderStatusHeader {
    data?: Record<string, any>
    containerStyle?: StyleProp<ViewStyle>
}
const OrderStatusHeader: FC<OrderStatusHeader> = ({
    data,
    containerStyle
}) => {

    const screen = useRoute()?.name
    const { orderDetails } = useAppSelector(s => s?.order)
    const [orderStatus, setOrderStatus] = useState<any>(null)
    const [orderData, setOrderData] = useState<any>(null)

    useEffect(() => {
        if (screen === 'orderdetails') {
            setOrderData(orderDetails)
            const status = orderstatus.find((item) => item?.value === orderDetails?.order_status)
            setOrderStatus(status)
        } else {
            setOrderData(data)
            const status = orderstatus.find((item) => item?.value === data?.order_status)
            setOrderStatus(status)
        }

    }, [data, orderDetails, orderDetails?.order_status, screen])

    const onCopy = () => {
        Clipboard.setString(orderData?.user_order_id)
        showToast('success', "Order ID copied!")
    }

    return (
        <View style={[styles.container, containerStyle]}>
            <Image source={orderStatus?.icon} resizeMode='contain' style={{ width: 20, height: 20, alignSelf: 'flex-start' }} />
            <View style={{ flex: 1 }}>
                <View style={[styles.rowBetween]}>
                    <Text style={styles.status}> {orderStatus?.label ?? ""}</Text>
                    {
                        orderData?.payment_method &&
                        <View style={[styles.methodView, orderData?.payment_method === 'cash' && { backgroundColor: colors.red1, }]}>
                            <Text style={[styles.method]}>{orderData?.payment_method}</Text>
                        </View>
                    }
                </View>
                <View style={[styles.rowBetween, { marginTop: 8 }]}>
                    <TouchableOpacity style={[styles.row, { flex: 0.7, }]} onPress={onCopy}>
                        <Text style={[styles.label, { color: colors.grey23 }]} >
                            Order Id:
                        </Text>
                        <Text style={[styles.value]} adjustsFontSizeToFit numberOfLines={1} >  #{orderData?.user_order_id}</Text>
                        <Image source={icons.copy} tintColor={colors.black} style={{ width: 12, height: 12, marginHorizontal: 5, tintColor: colors.black }} />
                    </TouchableOpacity>
                    <Text style={[styles.label, { flex: 0.3, textAlign: 'right' }]}>
                        Price:
                        <Text style={styles.value}>  ₹{formatPrice(orderData?.total_price ?? orderData?.total_amount)}</Text>
                    </Text>
                </View>
            </View>
        </View>
    )
}

export default memo(OrderStatusHeader)

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: 'center',
        paddingBottom: 20,
        borderBottomColor: colors.grey24,
        borderBottomWidth: 1
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    rowBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    status: {
        fontFamily: fonts.bold,
        color: colors.black,
        fontSize: 13,
        textTransform: 'capitalize'
    },
    methodView: {
        paddingHorizontal: 10,
        paddingVertical: 2,
        backgroundColor: colors.green2,
        borderRadius: 8,
        justifyContent: 'center'
    },
    method: {
        fontFamily: fonts.bold,
        color: colors.white,
        fontSize: 10,
        textTransform: 'uppercase'
    },
    label: {
        fontFamily: fonts.bold,
        color: colors.black,
        fontSize: 11,
    },
    value: {
        flexShrink: 1,
        fontFamily: fonts.regular,
        color: colors.black,
        fontSize: 11,
    },
})