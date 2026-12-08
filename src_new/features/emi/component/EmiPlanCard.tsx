import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { icons } from '../../../shared/constants/icons'
import { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import ExpandableEmiPriceBreakupCard from './ExpandableEmiPriceBreakupCard'

interface EmiPlanCard {
    plans?: any
}

const EmiPlanCard: FC<EmiPlanCard> = ({
    plans
}) => {



    const [expanded, setExpanded] = useState(false)
    const lastPlanPrice = plans?.plans[plans?.plans?.length - 1]?.monthlyAmount ?? 0

    const renderItem = useCallback(({ item }: any) => {
        return (
            <ExpandableEmiPriceBreakupCard
                data={item}
            />
        )
    }, [])

    return (
        <View style={styles.container}>
            <TouchableOpacity style={[styles.row, { paddingVertical: 10 }]} onPress={() => setExpanded(!expanded)}>
                <View style={[styles.flex1]}>
                    <Text style={styles.bank}>{plans?.bankName}</Text>
                    <Text style={styles.emiRate}>from ₹{lastPlanPrice}/month</Text>
                </View>
                <Image style={[styles.downarrow, expanded && styles.uparrow]} source={icons.arrowupfill} resizeMode='contain' />
            </TouchableOpacity>
            {
                expanded &&
                <BottomSheetFlatList
                    data={plans?.plans}
                    keyExtractor={(i: any) => i?.tenure}
                    renderItem={renderItem}
                />
            }
        </View>
    )
}

export default memo(EmiPlanCard)

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 15
    },
    flex1: {
        flex: 1
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    bank: {
        fontFamily: fonts.semiBold,
        fontSize: nf(13),
        color: colors.black
    },
    emiRate: {
        fontFamily: fonts.regular,
        fontSize: nf(11),
        color: colors.grey4,
        marginTop: 4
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
    label1: {
        fontFamily: fonts.medium,
        fontSize: nf(12),
        color: colors.grey20
    },
    label2: {
        fontFamily: fonts.regular,
        fontSize: nf(12),
        color: colors.black
    },
    bold: {
        fontFamily: fonts.semiBold
    }
})