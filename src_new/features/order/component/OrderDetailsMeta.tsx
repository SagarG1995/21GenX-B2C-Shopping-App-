import { View, Text, StyleSheet } from 'react-native'
import React, { FC, memo, useCallback } from 'react'
import moment from 'moment'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { useAppSelector } from '../../../redux/store'

interface OrderDetailsMeta {
    containerStyle?: any
}

const OrderDetailsMeta: FC<OrderDetailsMeta> = ({
    containerStyle
}) => {

    const { orderDetails } = useAppSelector(s => s?.order)

    const renderOrderStatusDate = useCallback(() => {

        const status = orderDetails?.order_status
        return (
            <View style={[styles.rowBetween, { marginTop: 5 }]}>
                <Text style={[styles.label]}>
                    {
                        status === 'cancelled' && orderDetails?.order_cancel_date ? 'Cancelled: ' : ''
                    }
                    {
                        ['order_placed', 'processing', 'out_for_delivery', 'shipped'].includes(status) ? 'Estimated Delivery:' : ''
                    }
                    {
                        status === 'delivered' && orderDetails?.order_cancel_date ? 'Delivered: ' : ''
                    }
                    {
                        status === 'return_picked_up' && orderDetails?.pick_up_date ? 'Estimated Pickup: ' : ''
                    }
                    {
                        status === 'return_request' && orderDetails?.order_return_request_date ? 'Return Request: ' : ''
                    }
                    {
                        status === 'returned' && orderDetails?.order_return_date ? 'Returned: ' : ''
                    }
                </Text>
                <Text style={styles.value}>
                    {
                        status === 'cancelled' && orderDetails?.order_cancel_date ? moment(orderDetails?.order_cancel_date).format('DD MMM yyyy') : ''
                    }
                    {
                        ['order_placed', 'processing', 'out_for_delivery', 'shipped'].includes(status) ? moment(orderDetails?.expected_delivery_from).format('DD MMM yyyy') : ''
                    }
                    {
                        status === 'delivered' && orderDetails?.delivery_date ? moment(orderDetails?.delivery_date).format('DD MMM yyyy') : ''
                    }
                    {
                        status === 'return_picked_up' && orderDetails?.pick_up_date ? moment(orderDetails?.pick_up_date).format('DD MMM yyyy') : ''
                    }
                    {
                        status === 'return_request' && orderDetails?.order_return_request_date ? moment(orderDetails?.order_return_request_date).format('DD MMM yyyy') : ''
                    }
                    {
                        status === 'returned' && orderDetails?.order_return_date ? moment(orderDetails?.order_return_date).format('DD MMM yyyy') : ''
                    }
                </Text>
            </View>
        )
    }, [orderDetails])


    if (!orderDetails) {
        return null
    }

    return (
        <View style={[styles.container, containerStyle]}>
            <Text style={styles.heading}>Order Details</Text>

            <View style={[styles.rowBetween, { marginTop: 10 }]}>
                <Text style={[styles.label]}>Order Date:</Text>
                <Text style={styles.value}>{moment(orderDetails?.order_date).format('DD MMM YYYY')}</Text>
            </View>
            {
                renderOrderStatusDate()
            }
            {/* <View style={[styles.rowBetween, { marginTop: 9 }]}>
                <Text style={[styles.label]}>Tracking ID:</Text>
                <Text style={styles.value}>TRK452647852</Text>
            </View> */}
            {
                (orderDetails?.payment_method !== 'cod' && orderDetails?.payment_method !== 'cash') &&
                <View style={[styles.rowBetween, { marginTop: 5 }]}>
                    <Text style={[styles.label]}>Payment id:</Text>
                    <Text style={styles.value}>
                        {
                            orderDetails?.payment_id
                        }
                    </Text>
                </View>
            }
            <View style={[{ marginTop: 9 }]}>
                <Text style={[styles.label, { flex: 0.4 }]}>Delivery Address:</Text>
                <View>
                    <Text style={[styles.value, { marginTop: 3 }]}>
                        {
                            orderDetails?.user_address?.house_address &&
                            orderDetails?.user_address?.house_address + ', '
                        }
                        {
                            orderDetails?.user_address?.area_address &&
                            orderDetails?.user_address?.area_address + ', '
                        }
                        {
                            orderDetails?.user_address?.landmark &&
                            orderDetails?.user_address?.landmark + ', '
                        }

                        {
                            orderDetails?.user_address?.city &&
                            orderDetails?.user_address?.city + ', '
                        }
                        {
                            orderDetails?.user_address?.state &&
                            orderDetails?.user_address?.state + ', '
                        }
                        {
                            orderDetails?.user_address?.pincode &&
                            orderDetails?.user_address?.pincode
                        }
                    </Text>
                </View>
            </View>
            <View style={[styles.rowBetween, { marginTop: 5 }]}>
                <Text style={[styles.label, { flex: 0.4 }]}>Contact Person:</Text>
                <Text style={styles.value}>
                    {
                        orderDetails?.user_address?.name
                    }
                </Text>
            </View>

            {
                orderDetails?.shipping_date &&
                <View style={[styles.rowBetween, { marginTop: 5 }]}>
                    <Text style={[styles.label]}>Shipped on:</Text>
                    <Text style={styles.value}>{moment(orderDetails?.shipping_date).format('DD MMM yyyy')}</Text>
                </View>
            }
            {
                orderDetails?.out_for_delivery_date &&
                <View style={[styles.rowBetween, { marginTop: 5 }]}>
                    <Text style={[styles.label]}>Out for delivery:</Text>
                    <Text style={styles.value}>
                        {
                            moment(orderDetails?.out_for_delivery_date).format('DD MMM yyyy') ?? "----"
                        }
                    </Text>
                </View>
            }

        </View>
    )
}

export default memo(OrderDetailsMeta)


const styles = StyleSheet.create({
    container: {
        marginTop: 20,
        paddingVertical: 15,
        borderBottomColor: colors.grey1,
        borderBottomWidth: 0.5,
    },
    heading: {
        fontFamily: fonts.bold,
        color: colors.black,
        fontSize: 14
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    label: {
        fontFamily: fonts.semiBold,
        color: colors.black,
        fontSize: 12,
    },
    value: {
        fontFamily: fonts.regular,
        color: colors.black,
        fontSize: 12,
        lineHeight: 20
    },
    toggleBtn: {
        marginTop: 20,
        alignItems: 'center',
        paddingBottom: 20,
        borderBottomColor: colors.grey24,
        borderBottomWidth: 1,
    },
    divider: {
        width: '100%',
        height: 10,
    }
})