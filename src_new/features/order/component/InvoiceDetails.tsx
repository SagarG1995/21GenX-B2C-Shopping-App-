import { View, Text, StyleSheet } from 'react-native'
import React, { FC, memo } from 'react'
import { colors } from '../../../shared/constants/colors'
import { fonts } from '../../../shared/constants/fonts'
import { useAppSelector } from '../../../redux/store'
import { formatPrice } from '../../../shared/utils/formatPrice'

interface InvoiceDetails {

}

const InvoiceDetails: FC<InvoiceDetails> = ({

}) => {
    const { orderDetails } = useAppSelector(s => s?.order)
    const pricing = orderDetails?.pricing


    if (!orderDetails) {
        return null
    }

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Invoice Details</Text>
            <View style={styles.content}>
                <View style={[styles.rowBetween]}>
                    <Text style={[styles.label]}>Total MRP</Text>
                    <Text style={styles.value}>₹{formatPrice(pricing?.mrp)}</Text>
                </View>
                {
                    pricing?.discount_mrp !== undefined && pricing?.discount_mrp !== 0 &&
                    <View style={[styles.rowBetween, styles.mt_6]}>
                        <Text style={[styles.label]}>Discount MRP</Text>
                        <Text style={[styles.value, { color: colors.red2 }]}>₹{formatPrice(pricing?.discount_mrp)}</Text>
                    </View>
                }
                {
                    pricing?.coupon_discount !== undefined && pricing?.coupon_discount !== 0 &&
                    <View style={[styles.rowBetween, styles.mt_6]}>
                        <Text style={[styles.label]}>Coupon Discount</Text>
                        <Text style={[styles.value, { color: colors.red2 }]}>₹{formatPrice(pricing?.coupon_discount)}</Text>
                    </View>
                }
                {
                    pricing?.extra_discount !== undefined && pricing?.extra_discount !== 0 &&
                    <View style={[styles.rowBetween, styles.mt_6]}>
                        <Text style={[styles.label]}>Extra Discount:</Text>
                        <Text style={[styles.value, { color: colors.red2 }]}>-₹{formatPrice(pricing?.extra_discount)}</Text>
                    </View>
                }
                {/**/}
                {
                    pricing?.shipping_amount !== undefined && pricing?.shipping_amount !== 0 &&
                    <View style={[styles.rowBetween, styles.mt_6]}>
                        <Text style={[styles.label]}>Shipping Amount:</Text>
                        <Text style={[styles.value]}>₹{formatPrice(pricing?.shipping_amount)}</Text>
                    </View>
                }

                <View style={styles.divider} />

                <View style={[styles.rowBetween]}>
                    <Text style={[styles.label, { fontFamily: fonts.bold }, pricing?.payment_status === "due" && { color: colors.red1 }]}>
                        {
                            pricing?.payment_status === "due" ?
                                "Total Payable"
                                :
                                "Total Amount"
                        }
                    </Text>
                    <Text style={[styles.value, { color: pricing?.payment_status === "due" ? colors.red1 : colors.green2, fontFamily: fonts.semiBold }]}>
                        ₹
                        {
                            pricing?.payment_status === "due" ?
                                formatPrice(pricing?.due_amount)
                                :
                                formatPrice(pricing?.total_price)
                        }
                    </Text>
                </View>

                {
                    pricing?.used_genx_amount !== undefined && pricing?.used_genx_amount !== 0 &&
                    <>
                        <View style={[styles.rowBetween, styles.mt_10]}>
                            <Text style={[styles.label]}>Genx Wallet</Text>
                            <Text style={[styles.value, { color: colors.red2 }]}>-₹{formatPrice(pricing?.used_genx_amount) ?? 0}</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.rowBetween}>
                            <Text style={[styles.label, { fontFamily: fonts.bold }, pricing?.payment_status === "due" && { color: colors.red1 }]}>
                                {
                                    pricing?.payment_status === "due" ?
                                        "Total Payable"
                                        :
                                        "Total Paid"
                                }
                            </Text>
                            <Text style={[styles.value, { color: pricing?.payment_status === "due" ? colors.red1 : colors.green2, fontFamily: fonts.semiBold }]}>
                                ₹
                                {
                                    pricing?.payment_status === "due" ?
                                        formatPrice(pricing?.due_amount - pricing?.used_genx_amount)
                                        :
                                        formatPrice(pricing?.total_price - pricing?.used_genx_amount)
                                }
                            </Text>
                        </View>
                    </>
                }

            </View>
        </View>
    )
}

export default memo(InvoiceDetails)

const styles = StyleSheet.create({
    container: {
        paddingVertical: 15
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: 14,
        color: colors.black
    },
    content: {
        marginTop: 15
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    label: {
        fontFamily: fonts.regular,
        color: colors.black,
        fontSize: 12,
    },
    value: {
        fontFamily: fonts.semiBold,
        color: colors.black,
        fontSize: 12,
    },
    mt_6: {
        marginTop: 6
    },
    mt_10: {
        marginTop: 10
    },
    divider: {
        borderWidth: 1,
        borderStyle: 'dotted',
        borderColor: colors.grey1,
        marginVertical: 10
    }
})