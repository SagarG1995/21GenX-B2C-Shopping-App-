import { View, Text, StyleSheet } from 'react-native'
import React, { FC, memo, useEffect, useMemo } from 'react'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { formatPrice } from '../../../shared/utils/formatPrice'
import { setSelectedEmiPlanData } from '../emiSlice'

interface CheckoutEmiPriceBreakup {
    selectedBank?: string
    selectedTenure: string
}

const CheckoutEmiPriceBreakup: FC<CheckoutEmiPriceBreakup> = ({
    selectedBank,
    selectedTenure
}) => {

    const dispatch = useAppDispatch()
    const { checkoutEmiPlans } = useAppSelector(s => s?.emi)

    const bankName = useMemo(() => {
        if (selectedBank) {
            const b = checkoutEmiPlans?.filter(i => i?.bankCode === selectedBank)?.[0]?.bankName || ''
            return b
        }
        return ''
    }, [checkoutEmiPlans, selectedBank])

    const tenureDetails = useMemo(() => {
        if (selectedBank) {
            const p: Array<any> = checkoutEmiPlans?.filter(i => i?.bankCode === selectedBank)?.[0]?.plans || []
            const details = p?.filter(f => f?.tenure === selectedTenure)?.[0]
            return details
        }
        return ''
    }, [checkoutEmiPlans, selectedBank, selectedTenure])

    useEffect(() => {
        if (tenureDetails) {
            dispatch(setSelectedEmiPlanData({
                monthly: tenureDetails?.monthlyAmount,
                interestrate: tenureDetails?.interestRate,
                interestpayable: tenureDetails?.interestPayable,
                totalpayable: tenureDetails?.totalPayable
            }))
        }
    }, [tenureDetails, dispatch])

    // console.log(selectedBank, selectedTenure);

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Monthly Breakdown</Text>
            <Text style={styles.subHeading}>Your Detailed Ledger Breakdown</Text>
            {/* <View style={styles.emiRow}>
                <Text style={styles.emi}>₹{tenureDetails?.monthlyAmount}</Text>
                <Text style={styles.text}> / month</Text>
            </View> */}
            {/* <Text style={[styles.text, styles.bank]}>For {selectedTenure} monthly installments via {bankName}</Text> */}
            <View style={[styles.priceRow, styles.mt_20]}>
                <Text style={styles.label}>Principal Amount</Text>
                <Text style={[styles.label, styles.amount]}>₹{formatPrice(tenureDetails?.actualPrice)}</Text>
            </View>
            <View style={[styles.priceRow, styles.mt_8]}>
                <Text style={styles.label}>Interest ( {tenureDetails?.interestRate} % p.a. )</Text>
                <Text style={[styles.label, styles.amount]}>+ ₹{formatPrice(tenureDetails?.interestPayable)}</Text>
            </View>
            <View style={[styles.totalCard]}>
                <View style={[{ flex: 1 }]}>
                    <Text style={styles.totalLabel}>Total Net Payable</Text>
                    <Text style={styles.totalSubLabel}>Principal + Interest</Text>
                </View>
                <Text style={styles.grandTotal}>₹{formatPrice(tenureDetails?.totalPayable)}</Text>
            </View>
        </View>
    )
}

export default memo(CheckoutEmiPriceBreakup)

const styles = StyleSheet.create({
    container: {
        marginTop: 30
    },
    mt_5: {
        marginTop: 5
    },
    mt_8: {
        marginTop: 8
    },
    mt_20: {
        marginTop: 20
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    heading: {
        fontFamily: fonts.bold,
        fontSize: nf(13),
        color: colors.black
    },
    subHeading: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.grey7,
        marginTop: 4
    },
    emiRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginTop: 10
    },
    emi: {
        fontFamily: fonts.semiBold,
        fontSize: nf(16),
        color: colors.black
    },
    text: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.black
    },
    bank: {
        fontFamily: fonts.medium,
        color: colors.grey7,
        marginTop: 5
    },
    label: {
        fontFamily: fonts.medium,
        fontSize: nf(13),
        color: colors.grey7
    },
    amount: {
        fontFamily: fonts.semiBold,
        color: colors.black
    },
    totalCard: {
        backgroundColor: colors.grey41,
        padding: 10,
        marginTop: 15,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center'
    },
    totalLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.black
    },
    totalSubLabel: {
        fontFamily: fonts.regular,
        fontSize: nf(11),
        color: colors.black,
        marginTop: 5
    },
    grandTotal: {
        fontFamily: fonts.bold,
        fontSize: nf(16),
        color: colors.black
    }

})