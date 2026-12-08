import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import React, { FC, memo, useCallback, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { ms, nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { useAppSelector } from '../../../redux/store'
import OrderProductCard from './OrderProductCard'
import { BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { pickupdates } from '../variables'
import { SCREEN_WIDTH } from '../../../shared/constants/dimensions'

interface ItemSelectionStep {
    onSelectPickupDate?: (date: Date) => void
}

const ItemSelectionStep: FC<ItemSelectionStep> = ({
    onSelectPickupDate
}) => {

    const { orderDetails } = useAppSelector(s => s?.order)

    const [selectedDate, setSelectedDate] = useState("")

    const onSelectDate = useCallback((data: any) => {
        const date = new Date(data?.dateformat)
        setSelectedDate(data?.textformat)
        onSelectPickupDate?.(date)
    }, [onSelectPickupDate])


    return (
        <View style={styles.container}>
            <Text style={[styles.heading, { marginBottom: 25 }]}>Choose Items To Return</Text>

            <ScrollView
                style={styles.itemsList}
                nestedScrollEnabled
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ gap: 15 }}
            >
                {
                    (orderDetails?.orders ?? [])?.map((item: any) =>
                        <OrderProductCard
                            data={item}
                            showCheckbox
                            key={item?.id}
                        />
                    )
                }
            </ScrollView>

            <Text style={[styles.heading, { marginTop: 35, marginBottom: 15 }]}>Choose Pickup Date</Text>
            <BottomSheetScrollView horizontal contentContainerStyle={{ gap: 15, flexGrow: 1, }} showsHorizontalScrollIndicator={false}>
                {
                    pickupdates.map((item: any) =>
                        <TouchableOpacity style={[styles.pickButton, selectedDate === item?.textformat && styles.activeDate]} key={item?.textformat} onPress={() => onSelectDate(item)}>
                            <Text style={[styles.pickButtonLabel, selectedDate === item?.textformat && { color: colors.white }]}>{item?.textformat}</Text>
                        </TouchableOpacity>
                    )
                }
            </BottomSheetScrollView>
        </View>
    )
}

export default memo(ItemSelectionStep)

const styles = StyleSheet.create({
    container: {
        paddingVertical: 15
    },
    heading: {
        fontFamily: fonts.semiBold,
        fontSize: nf(14),
        color: colors.grey2,
        marginTop: 15,
    },
    separator: {
        marginTop: 15
    },
    itemsList: {
        maxHeight: ms(300),
    },
    pickButton: {
        borderColor: colors.grey22,
        borderWidth: 1,
        backgroundColor: colors.bgcolor,
        height: 32,
        width: SCREEN_WIDTH / 3.5,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
    },
    pickButtonLabel: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.black
    },
    activeDate: {
        backgroundColor: colors.black,
    }
})