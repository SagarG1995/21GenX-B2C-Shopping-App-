import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { FC, memo, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import { formatPrice } from '../../../shared/utils/formatPrice'

interface ExpandableEmiPriceBreakupCard {
    data?: any
}

const ExpandableEmiPriceBreakupCard: FC<ExpandableEmiPriceBreakupCard> = ({
    data,
}) => {


    const [expanded, setExpanded] = useState(false)

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.pressable} onPress={() => setExpanded(!expanded)}>
                <View style={styles.row}>
                    <Image style={[styles.downarrow, expanded && styles.uparrow]} source={icons.arrowupfill} resizeMode='contain' />
                    <Text style={styles.pressableLabel}>
                        <Text style={styles.bold}>{data?.tenure} </Text>
                        EMIs
                        <Text style={styles.bold}> @ {data?.interestRate.toFixed(0)}%</Text> interest p.a.
                    </Text>
                </View>
                <Text style={[styles.pressableLabel, styles.bold]}> ₹{data?.monthlyAmount.toFixed(0)} / month</Text>
            </TouchableOpacity>
            {
                expanded &&
                <View style={styles.card}>
                    <View style={[styles.rowBtw]}>
                        <Text style={styles.label}>Price</Text>
                        <Text style={styles.label}>₹{formatPrice(data?.actualPrice.toFixed(2))}</Text>
                    </View>
                    <View style={[styles.rowBtw, styles.mt_5]}>
                        <Text style={styles.label}>Interest amount</Text>
                        <Text style={styles.label}>+ ₹{formatPrice(data?.interestPayable.toFixed(2))}</Text>
                    </View>
                    <View style={styles.separator} />
                    <View style={[styles.rowBtw]}>
                        <Text style={styles.label}>Total</Text>
                        <Text style={styles.label}>₹{formatPrice(data?.totalPayable.toFixed(2))}</Text>
                    </View>

                </View>
            }
        </View>
    )
}

export default memo(ExpandableEmiPriceBreakupCard)

const styles = StyleSheet.create({
    container: {

    },
    mt_5: {
        marginTop: 5
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    rowBtw: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    pressable: {
        paddingVertical: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    pressableLabel: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black
    },
    bold: {
        fontFamily: fonts.semiBold
    },
    downarrow: {
        width: 17,
        height: 17,
        transform: [{
            rotate: '180deg'
        }]
    },
    uparrow: {
        transform: [{
            rotate: '-360deg'
        }]
    },
    card: {
        padding: 10,
        borderRadius: 8,
        backgroundColor: colors.grey6
    },
    label: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black
    },
    separator: {
        height: 1,
        borderBottomColor: colors.grey1,
        borderBottomWidth: 1,
        marginVertical: 9
    }
})