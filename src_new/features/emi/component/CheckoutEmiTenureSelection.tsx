import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import React, { FC, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import { setSelectedEmiPlanData } from '../emiSlice'
import { formatPrice } from '../../../shared/utils/formatPrice'

interface CheckoutEmiTenureSelection {
    selectedBank?: string
    onSelectedTenure?: (t: string) => void
}

const CheckoutEmiTenureSelection: FC<CheckoutEmiTenureSelection> = ({
    selectedBank,
    onSelectedTenure
}) => {

    const scrollX = useRef(0)
    const scrollRef = useRef<ScrollView>(null)
    const dispatch = useAppDispatch()
    const { checkoutEmiPlans } = useAppSelector(s => s?.emi)

    const [selectedTenure, setSelectedTenure] = useState('')

    const tenures = useMemo(() => {
        if (selectedBank) {
            const t = checkoutEmiPlans?.filter(i => i?.bankCode === selectedBank)?.[0]?.plans || []
            return t
        }
        return []
    }, [selectedBank, checkoutEmiPlans])

    useEffect(() => {
        if (tenures) {
            setSelectedTenure(tenures?.[0]?.tenure)
        }
    }, [tenures])

    const onSelectingTenure = useCallback((t: string) => {
        setSelectedTenure(t)
        onSelectedTenure?.(t)
        dispatch(setSelectedEmiPlanData({
            tenure: t
        }))
    }, [onSelectedTenure, dispatch])

    const scrollToNext = useCallback(() => {
        const nextX = scrollX.current + 150

        scrollRef.current?.scrollTo({
            x: nextX,
            animated: true,
        })
    }, [])

    return (
        <View style={styles.container}>

            <View style={[styles.row, { justifyContent: 'space-between' }]}>
                <View>
                    <Text style={styles.heading}>Choose EMI tenure</Text>
                    <Text style={styles.subHeading}>Select a monthly payment plan</Text>
                </View>
                <TouchableOpacity onPress={scrollToNext} style={styles.arrowContainer}>
                    <Text style={[styles.arrow]}>➔</Text>
                    {/* <Image source={icons.arrowleft} style={styles.arrow} tintColor={colors.white} resizeMode='contain' /> */}
                </TouchableOpacity>
            </View>
            <ScrollView
                ref={scrollRef}
                horizontal
                scrollEventThrottle={16}
                onScroll={(event) => {
                    scrollX.current = event.nativeEvent.contentOffset.x
                }}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scroll}
                style={styles.mt_8}
            >
                {
                    tenures?.map((t: any) =>
                        <TouchableOpacity onPress={() => onSelectingTenure(t?.tenure)} style={[styles.tenure, t?.tenure === selectedTenure && styles.activeTenure]} key={t?.tenure}>
                            <View style={[styles.row]}>
                                <Text style={[styles.tenureLabel, t?.tenure === selectedTenure && styles.activeTenureLabel]}>{t?.tenure} Months</Text>
                                <View style={styles.interestRateView}>
                                    <Text style={styles.interestRate}>{t?.interestRate}% p.a.</Text>
                                </View>
                            </View>
                            <Text style={[styles.smallText, styles.mt_8]}>
                                <Text style={[styles.interest, t?.tenure === selectedTenure && styles.activeTenureLabel]}>₹{formatPrice(t?.monthlyAmount)}</Text> / month
                            </Text>
                        </TouchableOpacity>
                    )
                }
            </ScrollView>
        </View>
    )
}

export default memo(CheckoutEmiTenureSelection)

const styles = StyleSheet.create({
    container: {
        marginTop: 30
    },
    mt_8: {
        marginTop: 8
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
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
    scroll: {
        flexGrow: 1,
        paddingVertical: 3,
        gap: 10
    },
    arrowContainer: {
        paddingHorizontal: 9,
        paddingVertical: 8,
        backgroundColor: colors.grey8,
        borderRadius: 10,
    },
    arrow: {
        fontSize: nf(12),
        color: colors.grey7
    },
    tenure: {
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderRadius: 10,
        borderColor: colors.grey39,
        borderWidth: 1,
        backgroundColor: colors.grey41
    },
    tenureLabel: {
        fontFamily: fonts.semiBold,
        fontSize: nf(12),
        color: colors.black
    },
    activeTenure: {
        backgroundColor: colors.black
    },
    activeTenureLabel: {
        color: colors.white,
        fontFamily: fonts.bold
    },
    interest: {
        fontFamily: fonts.semiBold,
        fontSize: nf(14),
        color: colors.black
    },
    smallText: {
        fontFamily: fonts.semiBold,
        fontSize: nf(10),
        color: colors.grey2
    },
    interestRateView: {
        marginLeft: 10,
        paddingHorizontal: 10,
        paddingVertical: 2,
        backgroundColor: colors.grey36,
        borderRadius: 50
    },
    interestRate: {
        fontFamily: fonts.medium,
        fontSize: nf(9),
        color: colors.black,

    },
})