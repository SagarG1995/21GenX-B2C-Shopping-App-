import { View, Text, StyleSheet } from 'react-native'
import React, { memo, useCallback, useEffect, useMemo, useState } from 'react'
import { fonts } from '../../../shared/constants/fonts'
import { nf } from '../../../shared/constants/scale'
import { colors } from '../../../shared/constants/colors'
import CustomDropdown from '../../../shared/component/CustomDropdown'
import { useAppDispatch, useAppSelector } from '../../../redux/store'
import CheckoutEmiTenureSelection from './CheckoutEmiTenureSelection'
import CheckoutEmiPriceBreakup from './CheckoutEmiPriceBreakup'
import { setSelectedEmiPlanData } from '../emiSlice'

const PlanSelectionCheckout = () => {

    const dispatch = useAppDispatch()
    const { checkoutEmiPlans } = useAppSelector(s => s?.emi)

    const [selectedBank, setSelectedBank] = useState<any>(null)
    const [selectedTenure, setSelectedTenure] = useState('')

    const banks = useMemo(() => {
        // if (checkoutEmiPlans?.length > 0) {
        //     setSelectedBank({ label: checkoutEmiPlans?.[0]?.bankName, value: checkoutEmiPlans?.[0]?.bankCode })
        //     setSelectedTenure(checkoutEmiPlans?.[0]?.plans?.[0]?.tenure)
        // }
        return checkoutEmiPlans?.map(i => {
            return {
                label: i?.bankName,
                value: i?.bankCode
            }
        })

    }, [checkoutEmiPlans])

    const onSelectionBank = useCallback((b: any) => {
        setSelectedBank(b)
    }, [])

    useEffect(() => {
        if (!checkoutEmiPlans?.length) return

        const firstBank = checkoutEmiPlans[0]

        setSelectedBank({
            label: firstBank?.bankName,
            value: firstBank?.bankCode
        })

        setSelectedTenure(
            firstBank?.plans?.[0]?.tenure || ''
        )
    }, [checkoutEmiPlans])


    useEffect(() => {
        if (!selectedBank) return
        dispatch(setSelectedEmiPlanData({
            bankname: selectedBank?.label,
            bankcode: selectedBank?.value,
            tenure: selectedTenure
        }))
    }, [checkoutEmiPlans, dispatch, selectedBank, selectedTenure])

    useEffect(() => {
        if (!selectedBank) return
        const firstTenure = checkoutEmiPlans?.filter(i => i?.bankCode === selectedBank?.value)?.[0]?.plans?.[0]?.tenure
        // console.log(firstTenure);

        setSelectedTenure(
            firstTenure
        )
    }, [checkoutEmiPlans, selectedBank])

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Select Bank</Text>
            <Text style={styles.subHeading}>Choose the bank that issued your credit card</Text>
            <CustomDropdown
                label=''
                selectedValue={selectedBank?.value}
                data={banks}
                search={false}
                placeholder={'Banks'}
                containerStyle={styles.mt_5}
                onSelect={(item) => onSelectionBank(item)}
            />
            <CheckoutEmiTenureSelection
                selectedBank={selectedBank?.value}
                onSelectedTenure={setSelectedTenure}
            />

            <CheckoutEmiPriceBreakup
                selectedBank={selectedBank?.value}
                selectedTenure={selectedTenure}
            />
        </View>
    )
}

export default memo(PlanSelectionCheckout)

const styles = StyleSheet.create({
    container: {
        marginTop: 20
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    mt_5: {
        marginTop: 5
    },
    mt_20: {
        marginTop: 20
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
    }
})